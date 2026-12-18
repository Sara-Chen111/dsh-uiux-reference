# dsh-uiux-reference · 技术变更日志

本仓库把 [UX｜UI 素材参考集](https://sara-chen111.github.io/dsh-uiux-reference/) 做成 DeepSeek Harness 插件，并同步发布在线网页版。主产品（UX｜UI 素材参考集）的版本线继续沿用 v0.2.0；本次为 v0.3.0，同一版本也记录在主产品的双轨日志中。

## v0.3.0 · 2026-12-18

### 新增

- DeepSeek Harness 插件 `dsh-uiux-reference`：在左侧栏「更多」菜单首行新增「UX｜UI 素材参考集」入口（`sidebar.panellist.actions`，order -10），点击后经 `layout.selectPanel('dsh-uiux-reference')` 在 `main` keyed slot 中整页打开原站。不注册 `sidebar.panellist`，入口不占侧栏主列表。
- 原站 `UX｜UI素材参考集.html` 以 `docs/index.html` 原样进入仓库（SHA-256 `7f7f7309…d3e0`，与 v0.2.0 源文件逐字节相同），并在构建时原样内嵌进 `client.js`，通过 iframe `srcdoc` 在 DSH 主区渲染。
- 深色适配 `src/dark.css`：仅在 `html[data-dsh-dark]` 下生效，只覆盖页面框架（导航、搜索、筛选、卡片外壳、标签、按钮、弹窗、Toast 等）；示例预览的 SVG / Canvas / 内联配色保持原样。主题切换通过 `data-dsh-dark` 属性就地生效，不重载 iframe。
- GitHub Pages 在线版：`docs/` 从 `main` 分支发布，非 DSH 用户可直接访问原站。
- 插件元数据：`locale/zh.json`、`locale/en.json`、`icon.svg`（原站蓝色三瓣花）、`engines.dsh: ^0.3.0-rc.4`。
- 构建与契约测试：`build.mjs` 内嵌三份资源并校验结构；`test/build.test.mjs` 覆盖 manifest、内嵌一致性、模块加载、slot 注册、深浅初始渲染、深色只碰 chrome、入口点击与 theme 切换、图标。
- CI（GitHub Actions，Node 22）：构建 → `git diff --exit-code -- client.js` → 测试。

### 变更与取舍

- 入口放「更多」菜单而非侧栏主列表（用户拍板）；不改原站内容、不改页脚 V0.2.0；浅色保持原样，深色做框架层适配；不迁移原站本地收藏（新入口从零开始）；插件公开 MIT；仓库 `Sara-Chen111/dsh-uiux-reference`。
- 不 import 任何 `@deepseek-ai/*` 客户端包；样式仅使用 `--dsw-alias-*` / `--dsw-radius-*` 等 Host token，菜单行按 Host 的 Menu 行样式手写。
- 不使用 `meta.detail`（省略单图详情文档，详情页回退到 README）。

### 验证

- `node --test test/*.test.mjs` 全部通过（见 `docs/VERIFICATION.md`）。
- 本机 DSH Desktop 0.3.0-rc.4 安装成功：`application: applied`、`warnings: []`；`cordis_inspect` 确认 `sidebar.panellist.actions` 中 `dsh-uiux-reference-more` active、`main` 中 `dsh-uiux-reference` active。
- 浅色 / 深色截图由 Chrome headless 渲染真实页面得到（`docs/screenshots/`）。
- 验证边界：对 DeepSeek Harness 窗口的 Computer Use 授权请求超时（`APP_ACCESS_TIMED_OUT`），未能实机点击入口并截下 DSH 内画面；详见 `docs/VERIFICATION.md`。
