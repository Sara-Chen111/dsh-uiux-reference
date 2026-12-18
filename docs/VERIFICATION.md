# 验证记录 · dsh-uiux-reference v0.3.0

日期：2026-12-18。环境：macOS；DeepSeek Harness Desktop **0.3.0-rc.4**（`cordis_inspect` → host `Runtime.getVersion`）；profile `desktop`；Web GUI `http://127.0.0.1:58005`。

## 已完成的验证

### 1. 构建

`node build.mjs`：

```
built client.js: 490146 bytes (atlas 459065, dark 4849, plugin 1842)
```

`docs/index.html` 的 SHA-256 与主产品源文件一致（`7f7f73091e9522931db26c4621756e600c80941e8a991913f1100b52c0b9d3e0`）；`client.js` 中原样嵌入该 HTML 字符串（测试逐字比较）。

### 2. 单元 / 契约测试

`node --test test/*.test.mjs` → 9 项全部通过：

1. manifest 声明 DSH web bundle、host row、engines.dsh
2. `client.js` 是构建产物，逐字内嵌原站 HTML
3. `__ModuleLoader__` 加载模块，返回 `inject` + `apply`
4. `apply` 只注册一个「更多」菜单行（`dsh-uiux-reference-more`，order -10）和一个 `main` 页（key `dsh-uiux-reference`），**不注册** `sidebar.panellist`
5. 菜单行点击：先 `onDismiss()`，再 `layout.selectPanel('dsh-uiux-reference')`
6. `main` 页把原站包进 iframe，初始主题来自 `useTheme`（深色时 `<html … data-dsh-dark>`）
7. iframe 主题切换就地改属性 + `colorScheme`，不重建 srcDoc
8. 深色 CSS 只覆盖 chrome，不出现 `.scene`
9. icon.svg 是 64×64、三瓣花

### 3. 安装到本机 DSH

`plugin_manager` → `install_bundle` → `target: /Volumes/TSD302/003-dsh/dsh-uiux-reference`：

```
application: applied
enabled: true
bundle: dsh-uiux-reference@0.3.0
warnings: []
```

安装无需重启（`applied` 表示已生效）。

### 4. 运行时注册状态（cordis_inspect）

- client `Slots.listSubTree { root: "sidebar.panellist.actions" }` 的 occupants 中：
  - `dsh-uiux-reference-more` — order `-10` — `active: true`
  - `entry-customization` — 无 order（默认 0）
  → 入口在「更多」菜单最前，且未出现在 `sidebar.panellist` 中。
- client `Slots.listSubTree { root: "main" }` 的 occupants 中：`dsh-uiux-reference` — `active: true`（同级：`conversation`、`plugins`、`dsh-palace`、`schedules` 等）。
- host `Runtime.getVersion` → `0.3.0-rc.4`。

### 5. CSP / iframe 可行性（Chrome headless 实测）

- DSH Web 页响应头的 CSP：`default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'`。
- 用本地服务返回同样的 CSP 并嵌入 `<iframe srcdoc="…<script>…">`：内联脚本运行成功；srcdoc 继承父文档源，localStorage 可读写。

### 6. 截图

- `docs/screenshots/atlas-light.png` — Chrome headless 打开 `docs/index.html`（1440×1000）。
- `docs/screenshots/atlas-dark.png` — 同一页面 + `src/dark.css` + `html[data-dsh-dark]`（1440×1000）。
- 两张均已目视核对：浅色与 v0.2.0 原站一致；深色 chrome 正常、示例画面保持原作。

## 未完成的验证（验证边界）

**没能实机在 DSH 窗口里点击入口。** 过程：

1. 调 `cua.getCapabilities()`：`accessibility: false`、`screenRecording: false`、`systemInput: false`、`appLevelAccessibility: true`、`sessionLocked: false`（即只能走 app 级 API，可用但需用户批准）。
2. `cua.getApp('com.deepseek.dsh')` 触发「访问 DeepSeek Harness」授权请求，120 秒后超时；重试返回 `APP_ACCESS_TIMED_OUT ... The request was not granted. Do not retry ...`。按规则不再重试，也不再尝试其它方式绕过。
3. 尝试另开浏览器访问 `http://127.0.0.1:58005`：HTTP 401「Connect to this Host」。该 Web GUI 的 launch token 只存在内存（`PROCESS_LAUNCH_TOKENS` WeakMap），Desktop 走会话凭证，均无法获取。未再继续找 token / cookie。

因此以下项目**只有代码 / 插槽注册层面的证据**：

- 从「更多」菜单点击 → 关闭菜单 → `layout.selectPanel('dsh-uiux-reference')` → Host 渲染 `AtlasPage` → iframe 显示原站 → 切换深浅 → 回对话。这条链路尚未在真实 DSH 窗口里走过一次。

建议的验收（约 1 分钟）：

1. 打开 DSH → 左下角「更多」→ 应看到首行「UX｜UI 素材参考集」。
2. 点击 → 主区应整页显示参考集；点一张卡片的放大、收藏、搜索、筛选。
3. 在 DSH 设置里切到深色 → 页面框架应变深，当前滚动/筛选不丢；切回浅色恢复原样。
4. 点左侧「新会话」或任意会话 → 回到对话。

其它未验证项：真实 DSH 窗口内的 390px 窄屏表现、DSH 插件详情页在本机的中英文文案显示、多个主题预设（非 light/dark）的表现、桌面 App 的 `localStorage` 持久化（Web 端 Chrome 已确认可写）。
