# 个性化插件

DeepSeekHarness插件：在设置里提供个性化页面，把人设、长期记忆、称呼强加载进模型。

## 使用

打开设置→个性化。三张卡片：

- 对你的称呼：直接点输入框输入，回车或点到别处即保存，Esc撤回。
- 人设设定、长期记忆：点卡片里的文字区或右侧编辑按钮，弹出编辑框，取消或保存。

保存后从下一条回复开始生效，对本配置的每个会话与子代理都适用。

## 注入方式

两条通道同时加载：

- 通道一：系统提示词指令（order40），每轮重建，空值不注入。
- 通道二：必需运行时上下文提醒（order30），带当前称呼与人设摘要，运行时上下文被抑制或压缩后仍会恢复。

长期记忆按行或句拆成条目。每次请求用当前用户消息做中英文关键词与双字匹配，选出相关条目，最多10条、1200字符；未选条目只报数量，避免占满上下文。匹配不到时按原顺序取前几条，记忆较少时补足到3条。

## 存储

值写入本配置的用户设置（cordis.patch.yml里的personalization行），重启与升级保留。停用插件会撤掉注入文本，已保存的值不丢。

## 安装

插件管理→添加插件，输入以下任一形式：

- 仓库内压缩包（免下载直链）：
  `https://raw.githubusercontent.com/LiBanXianG/dsh-personalization/main/release/dsh-personalization-1.0.0.tgz`
  打不开时换成任一镜像：`https://gh-proxy.com/https://raw.githubusercontent.com/...`、`https://cdn.jsdelivr.net/gh/LiBanXianG/dsh-personalization@main/release/dsh-personalization-1.0.0.tgz`、`https://ghfast.top/https://raw.githubusercontent.com/...`
- 本地压缩包绝对路径：`D:\某个目录\dsh-personalization-1.0.0.tgz`
- 本地目录绝对路径：`D:\某个目录\dsh-personalization`
- GitHub仓库：`https://github.com/LiBanXianG/dsh-personalization`

目录安装走link:，需要先在目录里执行一次pnpm install（.npmrc已指定hoisted布局）生成node_modules；压缩包安装按package.json声明的依赖正常解析，无需额外操作。本机网络访问GitHub异常时，仓库导入会失败，优先用压缩包直链。

## 打包

```
tar -czf dsh-personalization-1.0.0.tgz package
```

压缩包内必须是`package/`目录，里面直接是package.json等文件。不要把`.git`、`node_modules`、`.npmrc`、`pnpm-lock.yaml`打进去，它们已列入package.json的files白名单之外。

## 文件

|文件|作用|
|---|---|
|index.js|Host半侧：volatile配置、双通道注入、记忆检索|
|client.js|浏览器半侧：设置页面与导航图标|
|cordis.patch.yml|bundle补丁，插入personalization行|
|locale/*.json|插件管理页标题、描述、详情文档|
|icon.svg|插件图标|
|docs/|详情图片与文档|
