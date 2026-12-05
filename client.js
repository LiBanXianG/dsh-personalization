window.__ModuleLoader__.load({
  id: 'dsh-personalization',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const ROW_ID = 'personalization'
    const NS = 'personalization'

    const EN = {
      nav: 'Personalization',
      title: 'Personalization',
      intro: 'These settings shape every reply: who the assistant is, what it should keep in mind, and how it addresses you.',
      appliesNote: 'Saved values reach the model from the next reply on, in every session and subagent of this profile.',
      personaTitle: 'Persona',
      personaDesc: 'Sets the assistant identity, personality, and expression style. Applies to every reply.',
      memoryTitle: 'Long-term memory',
      memoryDesc: 'Notes kept across sessions. Entries matching the current message are selected and included. You maintain this text; the assistant never writes to it.',
      addressingTitle: 'What the assistant calls you',
      addressingDesc: 'The name or title the assistant uses when it addresses you.',
      personaPlaceholder: 'No persona yet. Select Edit to add one.',
      memoryPlaceholder: 'No memory notes yet. Select Edit to add some.',
      addressingPlaceholder: 'Nothing yet. Click to add.',
      editorPlaceholder: 'Nothing here yet. Start typing.',
      edit: 'Edit',
      save: 'Save',
      saving: 'Saving…',
      cancel: 'Cancel',
      close: 'Close editor',
      loading: 'Loading personalization settings…',
      unavailable: 'Personalization settings are not available in this deployment.',
      readOnly: 'This deployment keeps its settings document read-only.',
      saved: 'Saved. The change reaches the model from the next reply on.',
      dismissed: 'Draft discarded.',
      saveFailed: 'The change was not saved. Your draft is kept; try again.',
      charactersEntered: 'characters entered',
    }

    const ZH = {
      nav: '个性化',
      title: '个性化',
      intro: '这些设置影响每一条回复：助手是谁、需要记住什么，以及它怎么称呼你。',
      appliesNote: '保存后从下一条回复开始生效，对本配置的所有会话与子代理都适用。',
      personaTitle: '人设设定',
      personaDesc: '设定助手的身份、性格与表达风格，对所有回复生效。',
      memoryTitle: '长期记忆',
      memoryDesc: '跨会话保存的备注，按当前消息检索相关条目后带入。内容由你手动维护，助手不会自动写入。',
      addressingTitle: '对你的称呼',
      addressingDesc: '助手在称呼你时使用的名字或称谓。',
      personaPlaceholder: '暂无人设/人格描述，点击编辑添加',
      memoryPlaceholder: '暂无记忆记录，点击编辑添加',
      addressingPlaceholder: '暂无内容，点击编辑添加',
      editorPlaceholder: '当前内容为空，点击开始输入',
      edit: '编辑',
      save: '保存',
      saving: '保存中…',
      cancel: '取消',
      close: '关闭编辑器',
      loading: '正在加载个性化设置…',
      unavailable: '当前部署没有可用的个性化设置。',
      readOnly: '当前部署的设置文档为只读。',
      saved: '已保存。从下一条回复开始生效。',
      dismissed: '已放弃修改。',
      saveFailed: '保存失败，草稿已保留，请重试。',
      charactersEntered: '字',
    }

    const CSS = `
.dshpz-page{box-sizing:border-box;display:flex;flex-direction:column;gap:12px;width:100%;max-width:720px;font-family:inherit;color:var(--dsw-alias-label-primary)}
.dshpz-title{margin:0;font-size:16px;line-height:24px;font-weight:500;color:var(--dsw-alias-label-primary)}
.dshpz-intro{margin:0;font-size:14px;line-height:22px;color:var(--dsw-alias-label-secondary)}
.dshpz-note{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dshpz-success{color:var(--dsw-alias-state-success-primary)}
.dshpz-error{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}
.dshpz-cards{display:flex;flex-direction:column;gap:12px;margin-top:4px}
.dshpz-card{box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;border:0.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-xl,20px);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1))}
.dshpz-head{display:flex;align-items:flex-start;gap:12px}
.dshpz-headtext{display:flex;flex-direction:column;gap:4px;flex:1 1 auto;min-width:0}
.dshpz-cardtitle{margin:0;font-size:14px;line-height:22px;font-weight:500;color:var(--dsw-alias-label-primary)}
.dshpz-carddesc{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dshpz-box{box-sizing:border-box;padding:10px 12px;border:0.5px solid var(--dsw-alias-border-l4,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-module-platform,var(--dsw-alias-bg-base));font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto}
.dshpz-box-multiline{min-height:120px;max-height:300px}
.dshpz-box-single{min-height:40px;display:flex;align-items:center}
.dshpz-box[data-editable='true']{cursor:text}
.dshpz-box[data-editable='true']:hover{border-color:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2))}
.dshpz-box[data-editable='true']:focus-visible{outline:none;border-color:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary));box-shadow:0 0 0 2px var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dshpz-empty{color:var(--dsw-alias-label-secondary)}
.dshpz-input,.dshpz-textarea{box-sizing:border-box;width:100%;border:0.5px solid var(--dsw-alias-border-l4,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:22px}
.dshpz-input{height:40px;padding:0 12px}
.dshpz-textarea{min-height:120px;max-height:360px;padding:8px 12px;resize:vertical}
.dshpz-input:focus-visible,.dshpz-textarea:focus-visible{outline:none;border-color:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dshpz-input[aria-invalid='true'],.dshpz-textarea[aria-invalid='true']{border-color:var(--dsw-alias-state-error-primary)}
.dshpz-foot{display:flex;align-items:center;gap:8px}
.dshpz-counter{margin-right:auto;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dshpz-button{display:inline-flex;align-items:center;justify-content:center;height:28px;padding:0 10px;border-radius:var(--dsw-radius-sm,8px);font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer}
.dshpz-button:disabled{opacity:0.6;cursor:default}
.dshpz-button:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dshpz-secondary{border:0.5px solid var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));background:transparent;color:var(--dsw-alias-label-primary)}
.dshpz-primary{border:none;background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary));color:var(--dsw-alias-label-primary-foreground,#ffffff)}
@media (hover:hover){.dshpz-secondary:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.dshpz-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary))}}
.dshpz-overlay{position:fixed;inset:0;z-index:1200;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--dsw-alias-bg-mask-1,rgba(0,0,0,0.24));backdrop-filter:var(--dsw-mask-blur,none)}
.dshpz-dialog{box-sizing:border-box;display:flex;flex-direction:column;gap:16px;width:min(648px,100%);max-height:calc(100vh - 96px);padding:24px;border-radius:var(--dsw-radius-panel,28px);background:var(--dsw-alias-bg-layer-2);box-shadow:var(--dsw-elevation-prominent,0 12px 48px rgba(0,0,0,0.24))}
.dshpz-dialoghead{display:flex;align-items:center;gap:12px}
.dshpz-dialogtitle{margin:0;flex:1 1 auto;min-width:0;font-size:16px;line-height:24px;font-weight:500;color:var(--dsw-alias-label-primary)}
.dshpz-close{display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;padding:0;border:none;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer}
.dshpz-close:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dshpz-dialogtext{box-sizing:border-box;width:100%;min-height:320px;max-height:calc(100vh - 280px);padding:16px;border:0.5px solid var(--dsw-alias-border-l4,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:22px;resize:none}
.dshpz-dialogtext:focus-visible{outline:none;border-color:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dshpz-dialogfoot{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.dshpz-dialogfoot .dshpz-button{height:36px;padding:0 18px;border-radius:var(--dsw-radius-md,12px);font-size:14px;line-height:22px}
@media (hover:hover){.dshpz-close:hover{background:var(--dsw-alias-interactive-bg-hover)}}
`

    const PERSONA = { field: 'persona', title: 'personaTitle', desc: 'personaDesc', placeholder: 'personaPlaceholder', multiline: true }
    const MEMORY = { field: 'memory', title: 'memoryTitle', desc: 'memoryDesc', placeholder: 'memoryPlaceholder', multiline: true }
    const ADDRESSING = { field: 'addressing', title: 'addressingTitle', desc: 'addressingDesc', placeholder: 'addressingPlaceholder', multiline: false }

    function useFormSnapshot(form) {
      const [snapshot, setSnapshot] = React.useState(() => form.getSnapshot())
      React.useEffect(() => {
        const update = () => { setSnapshot(form.getSnapshot()) }
        update()
        return form.subscribe(update)
      }, [form])
      return snapshot
    }

    function useMountedRef() {
      const alive = React.useRef(true)
      React.useEffect(() => {
        alive.current = true
        return () => { alive.current = false }
      }, [])
      return alive
    }

    function storedValue(snapshot, field) {
      const value = snapshot.value
      return value !== null && typeof value === 'object' && typeof value[field] === 'string' ? value[field] : ''
    }

    function isComposing(event) {
      const native = event.nativeEvent
      return (native !== null && native !== undefined && native.isComposing === true) || event.keyCode === 229
    }

    function InlineCard(props) {
      const { form, snapshot, t, definition, onSaved } = props
      const { field } = definition
      const stored = storedValue(snapshot, field)
      const [draft, setDraft] = React.useState(stored)
      const [pending, setPending] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const alive = useMountedRef()
      const reverting = React.useRef(false)
      const editable = snapshot.status === 'ready' && snapshot.writable === true
      const errorId = 'dshpz-' + field + '-error'

      React.useEffect(() => {
        setDraft(stored)
      }, [stored])

      const commit = async () => {
        if (reverting.current || !editable || pending) return
        if (draft === stored) return
        setPending(true)
        setFailed(false)
        let accepted = false
        try {
          accepted = await form.set(field, draft)
        } catch (_error) {
          accepted = false
        }
        if (!alive.current) return
        setPending(false)
        if (accepted) {
          if (onSaved !== undefined) onSaved()
        } else {
          setFailed(true)
        }
      }

      const onKeyDown = (event) => {
        if (isComposing(event)) return
        if (event.key === 'Enter') {
          event.preventDefault()
          event.currentTarget.blur()
          return
        }
        if (event.key === 'Escape') {
          event.preventDefault()
          reverting.current = true
          setDraft(stored)
          setFailed(false)
          event.currentTarget.blur()
          reverting.current = false
        }
      }

      return h('section', { className: 'dshpz-card', 'data-field': field },
        h('div', { className: 'dshpz-head' },
          h('div', { className: 'dshpz-headtext' },
            h('h3', { className: 'dshpz-cardtitle' }, t(definition.title)),
            h('p', { className: 'dshpz-carddesc' }, t(definition.desc))
          )
        ),
        h('input', {
          className: 'dshpz-input',
          type: 'text',
          value: draft,
          placeholder: t(definition.placeholder),
          'aria-label': t(definition.title),
          'aria-invalid': failed ? 'true' : undefined,
          'aria-describedby': failed ? errorId : undefined,
          disabled: !editable || pending,
          spellCheck: false,
          onChange: (event) => { setDraft(event.target.value) },
          onBlur: () => { void commit() },
          onKeyDown,
        }),
        failed ? h('p', { className: 'dshpz-error', id: errorId, role: 'alert' }, t('saveFailed')) : null
      )
    }

    function ReadCard(props) {
      const { snapshot, t, definition, onOpen } = props
      const { field, multiline } = definition
      const stored = storedValue(snapshot, field)
      const shown = stored.trim() === ''
      const editable = snapshot.status === 'ready' && snapshot.writable === true
      const label = t(definition.title)

      const open = () => {
        if (!editable) return
        onOpen(field)
      }

      const onKeyDown = (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        open()
      }

      return h('section', { className: 'dshpz-card', 'data-field': field },
        h('div', { className: 'dshpz-head' },
          h('div', { className: 'dshpz-headtext' },
            h('h3', { className: 'dshpz-cardtitle' }, label),
            h('p', { className: 'dshpz-carddesc' }, t(definition.desc))
          ),
          h('button', {
            type: 'button',
            className: 'dshpz-button dshpz-secondary',
            disabled: !editable,
            onClick: open,
          }, t('edit'))
        ),
        h('div', {
          className: 'dshpz-box ' + (multiline ? 'dshpz-box-multiline' : 'dshpz-box-single'),
          id: 'dshpz-box-' + field,
          role: editable ? 'button' : undefined,
          tabIndex: editable ? 0 : undefined,
          'data-editable': editable ? 'true' : 'false',
          'aria-label': editable ? label : undefined,
          onClick: open,
          onKeyDown,
        }, shown
          ? h('span', { className: 'dshpz-empty' }, t(definition.placeholder))
          : stored)
      )
    }

    function EditorModal(props) {
      const { form, t, definition, onClose, onSaved, onDismissed } = props
      const { field } = definition
      const alive = useMountedRef()
      const stored = storedValue(form.getSnapshot(), field)
      const [draft, setDraft] = React.useState(stored)
      const [pending, setPending] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const input = React.useRef(null)
      const saved = React.useRef(false)
      const titleId = 'dshpz-dialog-title'
      const errorId = 'dshpz-dialog-error'

      React.useEffect(() => {
        const node = input.current
        if (node === null || typeof node.focus !== 'function') return
        node.focus()
        if (typeof node.setSelectionRange === 'function') node.setSelectionRange(node.value.length, node.value.length)
      }, [])

      const dismiss = () => {
        if (pending) return
        if (saved.current) {
          onClose()
          return
        }
        if (draft !== stored && onDismissed !== undefined) onDismissed()
        onClose()
      }

      const save = async () => {
        if (pending) return
        setPending(true)
        setFailed(false)
        let accepted = false
        try {
          accepted = await form.set(field, draft)
        } catch (_error) {
          accepted = false
        }
        if (!alive.current) return
        setPending(false)
        if (accepted) {
          saved.current = true
          if (onSaved !== undefined) onSaved()
          onClose()
        } else {
          setFailed(true)
        }
      }

      const onKeyDown = (event) => {
        if (isComposing(event)) return
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          dismiss()
          return
        }
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void save()
        }
      }

      return h('div', {
        className: 'dshpz-overlay',
        onKeyDown,
        onClick: (event) => { if (event.target === event.currentTarget) dismiss() },
      },
      h('div', {
        className: 'dshpz-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': titleId,
      },
      h('div', { className: 'dshpz-dialoghead' },
        h('h3', { className: 'dshpz-dialogtitle', id: titleId }, t(definition.title)),
        h('button', {
          type: 'button', className: 'dshpz-close', 'aria-label': t('close'), onClick: dismiss,
        }, h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
          h('path', {
            d: 'M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4',
            stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round',
          })))
      ),
      h('textarea', {
        className: 'dshpz-dialogtext',
        ref: input,
        value: draft,
        placeholder: t('editorPlaceholder'),
        'aria-label': t(definition.title),
        'aria-invalid': failed ? 'true' : undefined,
        'aria-describedby': failed ? errorId : undefined,
        spellCheck: false,
        onChange: (event) => { setDraft(event.target.value) },
      }),
      failed ? h('p', { className: 'dshpz-error', id: errorId, role: 'alert' }, t('saveFailed')) : null,
      h('div', { className: 'dshpz-dialogfoot' },
        h('button', {
          type: 'button', className: 'dshpz-button dshpz-secondary', disabled: pending, onClick: dismiss,
        }, t('cancel')),
        h('button', {
          type: 'button', className: 'dshpz-button dshpz-primary', disabled: pending, onClick: () => { void save() },
        }, pending ? t('saving') : t('save'))
      ))
      )
    }

    function PersonalizationPage(props) {
      const { form, t } = props
      const snapshot = useFormSnapshot(form)
      const ready = snapshot.status === 'ready'
      const [saved, setSaved] = React.useState(false)
      const [dismissed, setDismissed] = React.useState(false)
      const [openField, setOpenField] = React.useState(null)

      const text = (key) => {
        const translated = t(key)
        return translated === key && EN[key] !== undefined ? EN[key] : translated
      }

      const markSaved = () => {
        setDismissed(false)
        setSaved(true)
      }
      const markDismissed = () => {
        setSaved(false)
        setDismissed(true)
      }

      const closeEditor = () => {
        const field = openField
        setOpenField(null)
        if (field === null) return
        window.setTimeout(() => {
          const node = document.getElementById('dshpz-box-' + field)
          if (node !== null) node.focus()
        }, 0)
      }

      const state = ready
        ? snapshot.writable === true
          ? null
          : h('p', { className: 'dshpz-note' }, text('readOnly'))
        : h('p', { className: 'dshpz-note', role: 'status' },
          text(snapshot.status === 'unavailable' ? 'unavailable' : 'loading'))
      const confirmation = saved
        ? h('p', { className: 'dshpz-note dshpz-success', role: 'status' }, text('saved'))
        : dismissed
          ? h('p', { className: 'dshpz-note', role: 'status' }, text('dismissed'))
          : null

      const openDefinition = openField === 'persona'
        ? PERSONA
        : openField === 'memory'
          ? MEMORY
          : null

      return h('div', { className: 'dshpz-page' },
        h('style', null, CSS),
        h('h2', { className: 'dshpz-title' }, text('title')),
        h('p', { className: 'dshpz-intro' }, text('intro')),
        h('p', { className: 'dshpz-note' }, text('appliesNote')),
        state,
        confirmation,
        ready
          ? h('div', { className: 'dshpz-cards' },
            h(ReadCard, {
              key: 'persona',
              definition: PERSONA,
              snapshot,
              t: text,
              onOpen: (field) => { setSaved(false); setDismissed(false); setOpenField(field) },
            }),
            h(ReadCard, {
              key: 'memory',
              definition: MEMORY,
              snapshot,
              t: text,
              onOpen: (field) => { setSaved(false); setDismissed(false); setOpenField(field) },
            }),
            h(InlineCard, {
              key: 'addressing',
              definition: ADDRESSING,
              form,
              snapshot,
              t: text,
              onSaved: markSaved,
            })
          )
          : null,
        ready && openDefinition !== null
          ? h(EditorModal, {
            definition: openDefinition,
            form,
            t: text,
            onClose: closeEditor,
            onSaved: markSaved,
            onDismissed: markDismissed,
          })
          : null
      )
    }

    function PersonalizationIcon(props) {
      const size = typeof props.size === 'number' ? props.size : 16
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        'aria-hidden': 'true', focusable: 'false',
      },
      h('circle', { cx: 5.4, cy: 5.2, r: 2.3, stroke: 'currentColor', strokeWidth: 1.2 }),
      h('path', {
        d: 'M1.7 13.4c0-2.05 1.66-3.5 3.7-3.5s3.7 1.45 3.7 3.5',
        stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round',
      }),
      h('path', {
        d: 'M11.6 1.9l.72 2.02 2.02.72-2.02.72-.72 2.02-.72-2.02-2.02-.72 2.02-.72z',
        fill: 'currentColor',
      }))
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        for (const [locale, dictionary] of [['en', EN], ['zh', ZH]]) {
          ctx.effect(() => ctx.locale.register(NS, locale, dictionary), `personalization: ${locale} copy`)
        }

        const form = ctx.configForms.get(ROW_ID)
        const fallbackT = ctx.locale.bind(NS)

        const Page = (props) => h(PersonalizationPage, {
          form,
          t: props !== null && typeof props === 'object' && typeof props.t === 'function' ? props.t : fallbackT,
        })

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: ROW_ID,
          order: 25,
          label: () => fallbackT('nav'),
          locale: NS,
        }, Page))

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: ROW_ID,
        }, PersonalizationIcon))
      },
    }
  },
})
