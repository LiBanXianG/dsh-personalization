import z from '@deepseek-ai/schemastery'

function schemaObject(shape) {
  const target = z.object(shape)
  const ok = typeof target === 'function' && typeof target.toJSON === 'function' && typeof target.meta === 'object'
  return ok ? target : z
}

export const name = 'personalization'

export const inject = ['systemPrompt']

export const Config = schemaObject({
  persona: z.string().default('').volatile(),
  memory: z.string().default('').volatile(),
  addressing: z.string().default('').volatile(),
})

const SECTION_ORDER = 40
const CONTEXT_ORDER = 30
const MAX_PERSONA_CHARS = 2000
const REMINDER_PERSONA_CHARS = 400
const MAX_MEMORY_ENTRIES = 10
const MAX_MEMORY_CHARS = 1200
const MIN_FILLED_ENTRIES = 3
const MAX_ENTRY_CHARS = 300
const MAX_ADDRESS_CHARS = 80
const MAX_QUERY_CHARS = 4000
const MAX_TRACKED_AGENTS = 128

function clip(value, limit) {
  return value.length <= limit ? value : value.slice(0, limit - 1) + '…'
}

function normalize(value) {
  return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''
}

function addressOf(value) {
  const line = normalize(value).split('\n')[0].replace(/^["'“”‘’\s]+|["'“”‘’\s]+$/g, '')
  return clip(line, MAX_ADDRESS_CHARS)
}

function parseEntries(memory) {
  const normalized = normalize(memory)
  if (normalized === '') return []
  let lines = normalized
    .split('\n')
    .map(line => line.replace(/^\s*(?:[-*•·]+|\d+[.)、])\s*/, '').trim())
    .filter(line => line !== '')
  if (lines.length === 1 && lines[0].length > 80) {
    lines = lines[0].split(/(?<=[。！？!?；;])\s*/).map(line => line.trim()).filter(line => line !== '')
  }
  const seen = new Set()
  const entries = []
  for (const line of lines) {
    if (seen.has(line)) continue
    seen.add(line)
    entries.push(clip(line, MAX_ENTRY_CHARS))
  }
  return entries
}

function tokensOf(input) {
  const result = new Set()
  const text = input.toLowerCase()
  for (const word of text.match(/[a-z0-9][a-z0-9_+-]*/g) ?? []) {
    if (word.length > 1) result.add(word)
  }
  for (const run of text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]+/g) ?? []) {
    if (run.length === 1) {
      result.add(run)
      continue
    }
    for (let index = 0; index + 1 < run.length; index += 1) result.add(run.slice(index, index + 2))
  }
  return result
}

function selectEntries(entries, query) {
  const queryTokens = tokensOf(query)
  const scored = entries.map((entry, order) => {
    let score = 0
    for (const token of tokensOf(entry)) {
      if (queryTokens.has(token)) score += token.length
    }
    return { entry, order, score }
  })
  const matched = scored.filter(item => item.score > 0).sort((left, right) => right.score - left.score || left.order - right.order)
  const unmatched = scored.filter(item => item.score === 0)
  const pool = matched.length > 0 ? matched : unmatched
  if (matched.length > 0 && matched.length < MIN_FILLED_ENTRIES && entries.length <= 8) {
    for (const item of unmatched) {
      if (pool.length >= MIN_FILLED_ENTRIES) break
      pool.push(item)
    }
  }
  const chosen = []
  let used = 0
  for (const item of pool) {
    if (chosen.length >= MAX_MEMORY_ENTRIES) break
    if (used + item.entry.length > MAX_MEMORY_CHARS) continue
    chosen.push(item)
    used += item.entry.length
  }
  chosen.sort((left, right) => left.order - right.order)
  return { entries: chosen.map(item => item.entry), total: entries.length, selected: chosen.filter(item => item.score > 0).length }
}

function renderMemory(entries, query) {
  if (entries.length === 0) return ''
  const { entries: chosen, total, selected } = selectEntries(entries, query)
  const header = chosen.length === total
    ? 'Long-term memory:'
    : `Long-term memory entries relevant to this message (${chosen.length} of ${total}, ${selected} matched):`
  const lines = [header]
  for (const entry of chosen) lines.push('- ' + entry)
  const omitted = total - chosen.length
  if (omitted > 0) lines.push(`${omitted} more ${omitted === 1 ? 'entry was' : 'entries were'} not selected for this message.`)
  return lines.join('\n')
}

function renderDirective(persona, address, hasMemory) {
  if (persona === '' && address === '' && !hasMemory) return ''
  const lines = ['## Personalization', 'The user set the following. Keep it in effect in every reply.']
  if (address !== '') lines.push(`Call the user "${address}" whenever you address them directly. Keep exactly this wording.`)
  if (persona !== '') lines.push('Persona:', clip(persona, MAX_PERSONA_CHARS))
  if (hasMemory) lines.push('Long-term memory entries relevant to the current message are included in the runtime context. Treat them as known facts and standing preferences.')
  return lines.join('\n')
}

function renderReminder(persona, address, entries, query) {
  const parts = []
  if (persona !== '' || address !== '') {
    const lines = ['Personalization reminder for this reply.']
    if (address !== '') lines.push(`Address the user as "${address}".`)
    if (persona !== '') lines.push(`Persona: ${clip(persona, REMINDER_PERSONA_CHARS)}`)
    parts.push(lines.join('\n'))
  }
  const memory = renderMemory(entries, query)
  if (memory !== '') parts.push(memory)
  return parts.join('\n\n')
}

function queryOf(messages) {
  const texts = []
  for (const message of messages) {
    const content = message === null || message === undefined ? undefined : message.content
    if (content === null || content === undefined || typeof content[Symbol.iterator] !== 'function') continue
    for (const block of content) {
      if (block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string') texts.push(block.text)
    }
  }
  return clip(texts.join('\n').trim(), MAX_QUERY_CHARS)
}

export function apply(ctx, config) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })

  const queries = new Map()
  let memoryCache = { source: '', entries: [] }

  const entriesOf = (memory) => {
    const source = normalize(memory)
    if (source !== memoryCache.source) memoryCache = { source, entries: parseEntries(source) }
    return memoryCache.entries
  }

  ctx.on('agent/pre-step', async (payload, next) => {
    const decision = await next()
    if (decision.kind !== 'enter') return decision
    const query = queryOf(decision.messages)
    if (query === '') return decision
    const key = String(payload.agent.id)
    queries.delete(key)
    queries.set(key, query)
    if (queries.size > MAX_TRACKED_AGENTS) queries.delete(queries.keys().next().value)
    return decision
  })

  ctx.on('agent/disposed', ({ agent }) => {
    queries.delete(String(agent.id))
  })

  ctx.effect(() => ctx.systemPrompt.section({
    name: 'personalization:directive',
    order: SECTION_ORDER,
    interpolate: false,
    text: () => renderDirective(
      normalize(config.persona.get()),
      addressOf(config.addressing.get()),
      entriesOf(config.memory.get()).length > 0,
    ),
  }), 'personalization: directive section')

  ctx.effect(() => ctx.systemPrompt.context({
    name: 'personalization:reminder',
    order: CONTEXT_ORDER,
    required: true,
    interpolate: false,
    text: (context) => {
      const agent = context === null || context === undefined ? undefined : context.agent
      const query = agent === undefined || agent === null ? '' : queries.get(String(agent.id)) ?? ''
      return renderReminder(
        normalize(config.persona.get()),
        addressOf(config.addressing.get()),
        entriesOf(config.memory.get()),
        query,
      )
    },
  }), 'personalization: reminder context')
}
