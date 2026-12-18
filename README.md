# dsh-uiux-reference · UX｜UI 素材参考集

> 把 300 条 Web 交互与视觉参考搬进 DeepSeek Harness：左侧「更多」一键打开，还能固定到左侧栏；原站原样、深色跟随 DSH。非 DSH 用户也可以直接看在线网页版。

[![CI](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml/badge.svg)](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![DeepSeek Harness plugin](https://img.shields.io/badge/DeepSeek%20Harness-plugin-4d6bfe.svg)](https://github.com/Sara-Chen111/dsh-uiux-reference)
[![Version](https://img.shields.io/badge/version-0.3.0-informational.svg)](CHANGELOG.md)

**在线浏览（不需要安装 DSH）**：<https://sara-chen111.github.io/dsh-uiux-reference/>

| 浅色 · 原站原样 | 深色 · 跟随 DSH |
| --- | --- |
| ![浅色主题下的 UX｜UI 素材参考集](docs/screenshots/atlas-light.png) | ![深色主题下的 UX｜UI 素材参考集](docs/screenshots/atlas-dark.png) |

## 这是什么

[UX｜UI 素材参考集](https://sara-chen111.github.io/dsh-uiux-reference/) 原先是一份单文件 HTML：300 条 Web 交互与视觉示例，每条都带中文 Prompt。本仓库做两件事：

1. **DeepSeek Harness 插件**：安装后，左侧栏「更多」菜单最上面多一行 **「UX｜UI 素材参考集」**。点开，它就在 DSH 的主区整页打开（和「作品」「Memory Palace」那样占主区，左侧栏和当前会话都在）。也可以点这一行右侧的图钉 **固定到左侧栏**：固定后侧栏会在「作品」与「Memory Palace」之间多一个入口，悬停该行点图钉即可取消固定、回到「更多」菜单。原站内容与浅色 UI / UX 完全不变；DSH 切到深色时，页面框架跟着变深，示例画面保持原作。
2. **在线网页版**：同一份原站文件原样发布在 GitHub Pages —— <https://sara-chen111.github.io/dsh-uiux-reference/>。不装 DSH 也能直接看。

## 功能

**插件**

- 入口默认在左侧栏「更多」菜单的首位：`UX｜UI 素材参考集`（图标用原站自己的蓝色三瓣花），不占侧栏主列表。
- **固定到左侧栏**：菜单行右侧有图钉按钮「固定到左侧栏」。点它后，侧栏在「作品」与「Memory Palace」之间出现同名入口（DSH 原生的侧栏面板样式）；悬停该行点图钉可取消固定，入口回到「更多」菜单。是否固定记在浏览器 localStorage（`dsh-uiux-reference:pinned`），刷新后保持，默认不固定。
- 在 DSH 主区整页展示原站：左侧栏、会话列表保留；点「新会话」或任意会话即可回到对话。
- 深色跟随 DSH：在 DSH 设置里切换深 / 浅色，参考集不重载 —— 滚动位置、筛选、已打开的预览弹窗都保留。
- 浅色与直接打开原站完全一致；深色只重绘页面框架（导航、搜索、筛选、卡片外壳、标签、按钮、弹窗、Toast），不碰任何示例预览。

**原站能力（原样保留）**

- 300 条交互示例、10 个板块、61 个使用场景标签；「本次新增」筛出 150 条。
- 搜索（按 `/` 聚焦）、按分类 / 使用场景筛选、「随便看看」。
- 每条有中英文名、操作提示、参数说明与中文 Prompt；支持放大预览、重置、收藏、复制 Prompt。
- 「我的收藏」与「减少动效」开关；自动播放示例只在可视区内渲染，可暂停。
- 单文件、无外部字体 / 图片 / CDN / 第三方脚本，完全离线可用。

## 在线版

- 地址：<https://sara-chen111.github.io/dsh-uiux-reference/>
- 内容：`docs/index.html`，与原站文件逐字节相同；GitHub Pages 从 `main` 分支的 `/docs` 发布。
- 与插件版的区别：没有 DSH 深色适配（保持原站浅色），也没有 DSH 的外壳与入口。

## 安装

需要 DeepSeek Harness（本插件在 **0.3.0-rc.4** 的 macOS Desktop 上验证）以及可访问 GitHub 的网络。

**方式一 · 从 GitHub 安装**

在 DSH 的插件页（「插件」→ 添加插件 / Add plugin）填入：

```
github:Sara-Chen111/dsh-uiux-reference
```

或者命令行：

```bash
dsh plugin add github:Sara-Chen111/dsh-uiux-reference
```

**方式二 · 克隆后本地安装**

```bash
git clone https://github.com/Sara-Chen111/dsh-uiux-reference.git
cd dsh-uiux-reference
```

然后让 DSH 从本地目录安装这个 bundle（插件页的本地安装，或通过 `plugin_manager` 的 `install_bundle` 指向该目录）。

安装成功后无需重启；左侧栏「更多」会多出「UX｜UI 素材参考集」。卸载：在插件页禁用或移除 `dsh-uiux-reference`。

## 使用

1. 打开 DSH，点左下角的 **更多**。
2. 点菜单最上面的 **UX｜UI 素材参考集**（只打开）；或点它右边的图钉 **固定到左侧栏** —— 以后直接点侧栏入口打开。
3. 参考集在主区打开：搜索、筛选、收藏、放大预览、复制 Prompt 都和原站一样。
4. 想回对话：点左侧「新会话」，或点任意一个会话。
5. 想换深浅：到 DSH 的外观 / 主题设置里切换；参考集会跟着变，不用刷新。
6. 想取消固定：把鼠标移到侧栏那行，点右侧的图钉；它会从侧栏消失并回到「更多」菜单。

## 数据与边界

- **原站内容没有改动**：`docs/index.html` 是 v0.2.0 源文件的副本（SHA-256 `7f7f73091e9522931db26c4621756e600c80941e8a991913f1100b52c0b9d3e0`，与源文件一致）。插件版内嵌的也是它，唯一的添加是一段只在深色下生效的 `<style>`（约 4.8 KB，只覆盖页面框架）。
- **收藏 / 减少动效只存在当前浏览器的 localStorage**（键 `ux-atlas-1-fav`、`ux-atlas-1-quiet`），不跨设备、不联网、没有账号。清浏览器数据会丢失。
- **固定入口的偏好**也存在 localStorage（键 `dsh-uiux-reference:pinned`），不跨设备。默认不固定。若在侧栏点了取消固定后没有重新打开过「更多」就直接刷新，固定状态可能按旧值恢复 —— DSH 自己的 pin 状态只在内存里，本插件只能在自己的「更多」菜单渲染时把它写回本地。
- **插件里的收藏从零开始**：这是新的入口，不迁移原站本地打开时的收藏（已确认的取舍）。在线网页版和插件版不同源，两处的本地数据互不相通。
- **深色是「原样为主 · 跟随 DSH」**：浅色一点不变；深色下页面框架变成深色，但所有示例的演示画面（SVG / Canvas / 内联配色）保持原样 —— 那是作品内容本身。
- **页面用 iframe + `srcdoc` 内嵌**：不加载任何网络地址；原站的内联脚本在 DSH 的 CSP 下可运行（已用 Chrome 实测同一 CSP）。
- **重载后** DSH 会回到当前会话（主区 active panel 不持久化），「更多」里的入口仍在。
- **原站更新后**：替换 `docs/index.html` → `node build.mjs` → 提交 `client.js`；CI 会检查构建是否同步。

## 开发

```bash
node build.mjs                 # 重新生成 client.js（内嵌 docs/index.html + src/*.css）
node --test test/*.test.mjs    # 11 项构建 / 契约测试
```

- 无 npm 依赖：运行时唯一的外部模块是 DSH 提供的 `react`；不 import 任何 `@deepseek-ai/*` 客户端包。样式使用 Host 的 CSS 变量（`--dsw-alias-*`、`--dsw-radius-*`、侧栏的 `--dsh-menu-row-height`、`--dsh-frame-top-clearance`）；品牌蓝 `#3052ec` / 深色 `#8ea6ff` 是原站 logo 的颜色。
- `src/client.js` 是模板（三个 `__UXR_*__` 占位符）；`client.js` 是提交进仓库的构建产物。
- `build.mjs` 会校验 `docs/index.html` 中 `<html lang="zh-Hans">` 与 `</head>` 各恰好出现一次，避免内嵌破坏结构。

```
dsh-uiux-reference/
├─ client.js                 # 构建产物：__ModuleLoader__ 客户端 bundle
├─ src/
│  ├─ client.js              # 客户端源码（模板）
│  ├─ dark.css               # 深色适配（仅 chrome）
│  └─ plugin.css             # 「更多」菜单行 & iframe 容器
├─ docs/
│  ├─ index.html             # 原站文件（GitHub Pages 入口，逐字节原样）
│  ├─ screenshots/           # 浅色 / 深色截图
│  └─ VERIFICATION.md        # 验证记录与边界
├─ locale/{zh,en}.json       # 插件名称与描述
├─ test/build.test.mjs       # 契约测试
├─ build.mjs · icon.svg · index.js · cordis.patch.yml · package.json
├─ LICENSE · README.md · CHANGELOG.md
└─ .github/workflows/ci.yml
```

## 验证

- `node --test test/*.test.mjs`：11 项通过（manifest、内嵌一致性、模块加载、slot 注册、入口点击、固定到左侧栏 + 本地记忆、已固定条目的启动注册、深浅初始渲染、iframe 主题切换、深色只碰 chrome、图标）。
- 已在本机 DSH **0.3.0-rc.4** 安装：`plugin_manager install_bundle` → `application: applied`，`warnings: []`；`cordis_inspect` 显示 `sidebar.panellist.actions` 里有 `dsh-uiux-reference-more`（order -10），`main` 里有 `dsh-uiux-reference` 且 active。
- 截图由 Chrome headless 渲染真实页面得到：浅色直接打开 `docs/index.html`；深色在同一页面注入 `src/dark.css` 并加 `data-dsh-dark`。
- **未完成的验证**：本轮对 DeepSeek Harness 窗口的 Computer Use 授权请求超时（`APP_ACCESS_TIMED_OUT`），故没能实机点击「更多 → UX｜UI 素材参考集」「固定到左侧栏」并截下 DSH 内的画面；Web GUI 也需要登录凭证而无法从新客户端打开。改码后用 `set_plugin` 重新应用（`applied`），按 DSH 文档改动的 `client.js` 会经 Client HMR 到已开页面，但这一环没法实机确认；刷新页面后一定加载新 bundle。详细记录与建议的验收步骤见 [`docs/VERIFICATION.md`](docs/VERIFICATION.md)。

## English summary

`dsh-uiux-reference` is a DeepSeek Harness plugin that adds one row — **UX｜UI 素材参考集** — to the sidebar's **More** menu (with a pin button to keep it in the left sidebar) and opens the original 300-entry UX/UI reference atlas full-page in the main panel. The original single-file site is embedded verbatim (iframe `srcdoc`); the only additions are a chrome-only dark stylesheet that follows the DSH theme and a menu row. The untouched original is also published at <https://sara-chen111.github.io/dsh-uiux-reference/>. MIT licensed. Built for DSH 0.3.0-rc.4; see `docs/VERIFICATION.md` for what was and wasn't exercised.

## License

MIT © 2026 Sara Chen — see [LICENSE](LICENSE).
