# 验证记录 · dsh-uiux-reference v0.3.0

日期：2026-12-18。环境：macOS；DeepSeek Harness Desktop **0.3.0-rc.4**（`cordis_inspect` → host `Runtime.getVersion`）；profile `desktop`；Web GUI `http://127.0.0.1:58005`。

## 已完成的验证

### 1. 构建

`node build.mjs`：

```
built client.js: 497223 bytes (atlas 459065, dark 4849, plugin 3397)
```

`docs/index.html` 的 SHA-256 与主产品源文件一致（`7f7f73091e9522931db26c4621756e600c80941e8a991913f1100b52c0b9d3e0`）；`client.js` 中原样嵌入该 HTML 字符串（测试逐字比较）。

### 2. 单元 / 契约测试

`node --test test/*.test.mjs` → 11 项全部通过：

1. manifest 声明 DSH web bundle、host row、engines.dsh
2. `client.js` 是构建产物，逐字内嵌原站 HTML
3. `__ModuleLoader__` 加载模块，返回 `inject` + `apply`
4. `apply` 只注册一个「更多」菜单行（`dsh-uiux-reference-more`，order -10）和一个 `main` 页（key `dsh-uiux-reference`），**默认不注册** `sidebar.panellist`
5. 菜单行点击：先 `onDismiss()`，再 `layout.selectPanel('dsh-uiux-reference')`
6. 菜单行的图钉按钮：`onPinnedChange(id, true)` → `pinToSidebar()` → `onDismiss()`；动态注册 `sidebar.panellist`（id `dsh-uiux-reference`，order 25），把固定状态写进 localStorage；已注册就隐藏自绘行（交给 DSH 原生行），并按 DSH 的 pinned 值回写本地偏好
7. 上次已固定过（localStorage = 1）时，apply 在 `sidebar.panellist` 声明回调里自动注册侧栏入口
8. `main` 页把原站包进 iframe，初始主题来自 `useTheme`（深色时 `<html … data-dsh-dark>`）
9. iframe 主题切换就地改属性 + `colorScheme`，不重建 srcDoc
10. 深色 CSS 只覆盖 chrome，不出现 `.scene`
11. icon.svg 是 64×64、三瓣花

### 3. 安装到本机 DSH

`plugin_manager` → `install_bundle` → `target: /Volumes/TSD302/003-dsh/dsh-uiux-reference`：

```
application: applied
enabled: true
bundle: dsh-uiux-reference@0.3.0
warnings: []
```

安装无需重启（`applied` 表示已生效）。

补齐「固定到左侧栏」、修 UI/UX 评审建议后重新构建（`client.js` 497223 B），并按 DSH 文档对已装的好插件调用 `set_plugin target:"include:uiux-reference" enabled:true` 触发 profile 重组：

```
application: applied, enabled: true, changed: false, warnings: []
```

### 4. 运行时注册状态（cordis_inspect）

- client `Slots.listSubTree { root: "sidebar.panellist.actions" }` 的 occupants 中：
  - `dsh-uiux-reference-more` — order `-10` — `active: true`
  - `entry-customization` — 无 order（默认 0）
  → 入口在「更多」菜单最前，且未出现在 `sidebar.panellist` 中。
- client `Slots.listSubTree { root: "main" }` 的 occupants 中：`dsh-uiux-reference` — `active: true`（同级：`conversation`、`plugins`、`dsh-palace`、`schedules` 等）。
- 默认状态（未固定）：`sidebar.panellist` 里没有 `dsh-uiux-reference`。只有用户点图钉（或本地记住已固定）时，插件才动态注册这个条目（order 25）。
- host `Runtime.getVersion` → `0.3.0-rc.4`。

### 5. CSP / iframe 可行性（Chrome headless 实测）

- DSH Web 页响应头的 CSP：`default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'`。
- 用本地服务返回同样的 CSP 并嵌入 `<iframe srcdoc="…<script>…">`：内联脚本运行成功；srcdoc 继承父文档源，localStorage 可读写。

### 6. 截图

- `docs/screenshots/atlas-light.png` — Chrome headless 打开 `docs/index.html`（1440×1000）。
- `docs/screenshots/atlas-dark.png` — 同一页面 + `src/dark.css` + `html[data-dsh-dark]`（1440×1000）。
- 两张均已目视核对：浅色与 v0.2.0 原站一致；深色 chrome 正常、示例画面保持原作。

### 7. 「固定到左侧栏」的实现与自检

- 机制：DSH 的侧栏用 `sidebar.panellist`（list slot，组件即图标，ownerProps `{size, active}`）和 sidebar 自己的 `panelPins` 决定“哪些面板在侧栏、哪些在更多菜单”。默认 `unpinned=[]` → 注册即固定；侧栏行的悬停图钉可取消固定，之后条目会被 DSH 自己的 `entry-customization` 渲染进「更多」（行内带原生「固定到左侧栏」图钉）。
- 本插件的做法：默认不注册 `sidebar.panellist`（入口只在「更多」）；自绘菜单行右侧加图钉按钮（title/aria-label「固定到左侧栏」）。点击后调用 `onPinnedChange(id, true)` + 动态 `ctx.slots.register({name:'sidebar.panellist', id:'dsh-uiux-reference', order:25, label:'UX｜UI 素材参考集'}, SidebarEntryIcon)` + `onDismiss()`；用 localStorage `dsh-uiux-reference:pinned` 记住。已在 `ctx.slots.inject('sidebar.panellist', …)` 声明回调里处理“注册已固定条目”；自绘行检测到条目已由 DSH 原生渲染时返回 `null`，避免重复。
- 自检：单元测试模拟了开菜单→点图钉→注册→localStorage→隐藏自绘行的链路；另用本地静态页（`src/plugin.css` + 同样的行 markup）在 Chrome headless 截图，确认图钉在行右侧不压字（内部自查，非运行中 DSH 截图）。`cordis_inspect` 确认重载后 `sidebar.panellist.actions` 里的 `dsh-uiux-reference-more`（order -10）仍 active、`main` 里 `dsh-uiux-reference` active。
- 同期修的评审建议：macOS 顶带避让（`html[data-platform='darwin'] .uxr-atlas { padding-top: var(--dsh-frame-top-clearance, 0px) }`，对应 AppFrame 的 48px caption 区）；iframe 底色从 `#f8f9fb` 改成 `var(--dsw-alias-bg-base)`（防深色首帧闪白）；`inject` 加 `theme`，`useTheme` 无条件调用；README 验证/token 措辞修正。

## 验证边界与人工验收

**人工验收（2026-12-18）**：Sara 在真实 DeepSeek Harness 窗口里实际验过「更多 → UX｜UI 素材参考集」整页打开、深浅切换与「固定到左侧栏 / 取消固定」，反馈「没什么问题」。

以下是自动验证阶段受限的记录（当时没能由自动化实机点击 DSH 窗口），保留作为背景：

1. 调 `cua.getCapabilities()`：`accessibility: false`、`screenRecording: false`、`systemInput: false`、`appLevelAccessibility: true`、`sessionLocked: false`（即只能走 app 级 API，可用但需用户批准）。
2. `cua.getApp('com.deepseek.dsh')` 触发「访问 DeepSeek Harness」授权请求，120 秒后超时；重试返回 `APP_ACCESS_TIMED_OUT ... The request was not granted. Do not retry ...`。按规则不再重试，也不再尝试其它方式绕过。
3. 尝试另开浏览器访问 `http://127.0.0.1:58005`：HTTP 401「Connect to this Host」。该 Web GUI 的 launch token 只存在内存（`PROCESS_LAUNCH_TOKENS` WeakMap），Desktop 走会话凭证，均无法获取。未再继续找 token / cookie。

当时以下项目**只有代码 / 插槽注册层面的证据**（现已由上面的 2026-12-18 人工验收补上）：

- 从「更多」菜单点击 → 关闭菜单 → `layout.selectPanel('dsh-uiux-reference')` → Host 渲染 `AtlasPage` → iframe 显示原站 → 切换深浅 → 回对话。这条链路尚未在真实 DSH 窗口里走过一次。
- 「更多」行右侧图钉 → 侧栏出现「UX｜UI 素材参考集」→ 悬停取消固定 → 回到「更多」；以及刷新后固定状态恢复 —— 同样只在单元测试/代码层验证，未在真实窗口点击。

当时的建议验收步骤（约 1 分钟，供复查）：

1. 打开 DSH → 左下角「更多」→ 应看到首行「UX｜UI 素材参考集」。
2. 点击行主体 → 主区应整页显示参考集；点一张卡片的放大、收藏、搜索、筛选。
3. 回到「更多」点行右侧图钉 → 侧栏应在「作品」与「Memory Palace」之间出现入口；悬停该行应看到取消固定的图钉；取消后入口回到「更多」。
4. 在 DSH 设置里切到深色 → 页面框架应变深，当前滚动/筛选不丢；切回浅色恢复原样。
5. 点左侧「新会话」或任意会话 → 回到对话。

其它未验证项：真实 DSH 窗口内的 390px 窄屏表现、DSH 插件详情页在本机的中英文文案显示、多个主题预设（非 light/dark）的表现、桌面 App 的 `localStorage` 持久化（Web 端 Chrome 已确认可写）、`set_plugin` 后 Client HMR 是否把新 bundle 送达已打开的页面（文档说会；刷新一定生效）。
