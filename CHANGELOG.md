# dsh-uiux-reference · 技术变更日志

本仓库把 [UX｜UI 素材参考集](https://sara-chen111.github.io/dsh-uiux-reference/) 做成 DeepSeek Harness 插件，并同步发布在线网页版。主产品（UX｜UI 素材参考集）的版本线继续沿用 v0.2.0；本次为 v0.3.0，同一版本也记录在主产品的双轨日志中。

## v0.3.0 · 2026-12-18

### 新增

- DeepSeek Harness 插件 `dsh-uiux-reference`：在左侧栏「更多」菜单首行新增「UX｜UI 素材参考集」入口（`sidebar.panellist.actions`，order -10），点击后经 `layout.selectPanel('dsh-uiux-reference')` 在 `main` keyed slot 中整页打开原站。默认不注册 `sidebar.panellist`，入口不占侧栏主列表。
- **固定到左侧栏**：菜单行右侧加图钉按钮（「固定到左侧栏」）。点击后 `onPinnedChange(id, true)` + 动态注册 `sidebar.panellist`（id `dsh-uiux-reference`，order 25，位于「作品」与「Memory Palace」之间），并把偏好记入 localStorage（`dsh-uiux-reference:pinned`）；已固定的侧栏行可用 DSH 原生图钉取消固定，取消后条目由 DSH 自身渲染回「更多」菜单。自绘「更多」行在检测到原生行已接管（条目已注册）后隐藏，避免重复。
- 原站 `UX｜UI素材参考集.html` 以 `docs/index.html` 原样进入仓库（SHA-256 `7f7f7309…d3e0`，与 v0.2.0 源文件逐字节相同），并在构建时原样内嵌进 `client.js`，通过 iframe `srcdoc` 在 DSH 主区渲染。
- 深色适配 `src/dark.css`：仅在 `html[data-dsh-dark]` 下生效，只覆盖页面框架（导航、搜索、筛选、卡片外壳、标签、按钮、弹窗、Toast 等）；示例预览的 SVG / Canvas / 内联配色保持原样。主题切换通过 `data-dsh-dark` 属性就地生效，不重载 iframe。
- GitHub Pages 在线版：`docs/` 从 `main` 分支发布，非 DSH 用户可直接访问原站。
- 插件元数据：`locale/zh.json`、`locale/en.json`、`icon.svg`（原站蓝色三瓣花）、`engines.dsh: ^0.3.0-rc.4`。
- 构建与契约测试：`build.mjs` 内嵌三份资源并校验结构；`test/build.test.mjs` 覆盖 manifest、内嵌一致性、模块加载、slot 注册、深浅初始渲染、深色只碰 chrome、入口点击与 theme 切换、图钉固定与本地记忆、已固定条目的启动注册、图标。
- CI（GitHub Actions，Node 22）：构建 → `git diff --exit-code -- client.js` → 测试。

### 变更与取舍

- 入口放「更多」菜单而非侧栏主列表（用户拍板）；不改原站内容、不改页脚 V0.2.0；浅色保持原样，深色做框架层适配；不迁移原站本地收藏（新入口从零开始）；插件公开 MIT；仓库 `Sara-Chen111/dsh-uiux-reference`。
- 不 import 任何 `@deepseek-ai/*` 客户端包；样式仅使用 `--dsw-alias-*` / `--dsw-radius-*` 等 Host token，菜单行按 Host 的 Menu 行样式手写。
- 不使用 `meta.detail`（省略单图详情文档，详情页回退到 README）。

### 体验优化

- macOS 顶带避让：`html[data-platform='darwin'] .uxr-atlas { padding-top: var(--dsh-frame-top-clearance, 0px) }`，避免窗口控制条压到原站 78px 的 header（对齐 Host 入口页的 48px caption 区）。
- iframe 底色改用 `var(--dsw-alias-bg-base)`，避免深色下首帧闪白。
- `inject` 增加 `theme`，`useTheme` 改为无条件调用（遵循 hooks 规则）。
- README 修正两处措辞：验证范围与「只用 --dsw-alias-* token」的说法（另用了 Host 的 radius / 侧栏尺寸变量与品牌色）。

### 验证

- `node --test test/*.test.mjs` 11 项全部通过（见 `docs/VERIFICATION.md`）。
- 本机 DSH Desktop 0.3.0-rc.4 安装成功：`application: applied`、`warnings: []`；`cordis_inspect` 确认 `sidebar.panellist.actions` 中 `dsh-uiux-reference-more` active、`main` 中 `dsh-uiux-reference` active。
- 改码后按官方指引 `set_plugin enabled:true` 重新应用（`application: applied`）；默认状态下 `sidebar.panellist` 无本插件条目。
- 浅色 / 深色截图由 Chrome headless 渲染真实页面得到（`docs/screenshots/`）。
- 验证边界：自动验证受环境限制（Computer Use 授权超时 `APP_ACCESS_TIMED_OUT`、Web GUI 401），未能在自动化里点击 DSH 窗口；**2026-12-18 Sara 已在真实 DSH 窗口人工验收通过**（入口打开、深浅切换、固定/取消固定，反馈无问题）。详见 `docs/VERIFICATION.md`。
