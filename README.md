**简体中文**　·　[English](README.en.md)

# UX｜UI 素材参考集

在做网页时，知道想要的感觉，却叫不出动效的名字？试试这 **300 个可以动手操作的设计示例**。在左侧预览里移动光标、拖动或滚动，找到合适的效果后，复制右侧的提示词交给 AI 编程工具。

[打开中文网页版](https://sara-chen111.github.io/dsh-uiux-reference/?lang=zh)　·　[English web app](https://sara-chen111.github.io/dsh-uiux-reference/?lang=en)　·　[下载离线 HTML](https://github.com/Sara-Chen111/dsh-uiux-reference/releases/latest/download/dsh-uiux-reference.html)

[![CI](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml/badge.svg)](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml)
[![版本](https://img.shields.io/badge/version-0.4.0-3052ec.svg)](CHANGELOG.md)
[![MIT 许可](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![中文浅色界面，左侧为可操作的光纤花球和倾斜卡片，右侧为场景标签与中文提示词](docs/screenshots/atlas-light.png)

## 先试一次

1. 打开「鼠标与屏幕」，在搜索框输入 `Tilt`。从 46 个示例中找到「3D 倾斜卡片」。
2. 将光标从卡片中央移向四角，观察角度、高光和标题如何变化。用右上角的放大按钮查看细节，用回转箭头重置。
3. 点名称旁的书签，把示例加入「我的收藏」。按「复制 Prompt」可直接复制说明，里面写明了触发方式、最大 8° 的倾角、300ms 回正时间和手机上的操作。
4. 在页面右上角选 **English**，搜索词、筛选和收藏都会保留。再次复制即可得到英文提示词。

按 `/` 聚焦搜索框。中英文名称、使用场景和提示词都能检索。用「使用场景」找作品封面、导航栏或表单，用「随便看看」从当前结果随机挑一条。点击「本次新增」可只看最近扩充的 150 条。

## 素材范围

| 板块 | 示例数 | 板块 | 示例数 |
| --- | ---: | --- | ---: |
| 鼠标与屏幕 | 46 | 场景转场 | 24 |
| 按钮与微交互 | 28 | 文字动效 | 24 |
| 拖拽与手势 | 28 | 光影与材质 | 26 |
| 导航与浮层 | 24 | UI 布局与风格 | 44 |
| 滚动叙事 | 22 | 输入与状态反馈 | 34 |

10 个板块共用 61 个使用场景标签。另有「常用动效」「自动播放与交互」「界面细节」三个专题。动态示例可暂停，侧栏「减少动效」可减少非必要动画。

## 选择使用方式

- **网页**　直接打开[参考集](https://sara-chen111.github.io/dsh-uiux-reference/)，无需安装 DeepSeek Harness。
- **离线文件**　下载发行版里的 `dsh-uiux-reference.html`，用浏览器打开并允许 JavaScript。页面包含全部示例、图形和两种语言，无需外部字体、图片或脚本。
- **DeepSeek Harness 插件**　在主面板里浏览，侧栏和会话列表仍然可用。切换深浅主题时，页面框架跟随 DSH，预览里的作品配色、滚动位置和打开的弹窗保持不变。

### 安装插件

需要 DeepSeek Harness，兼容范围为 `^0.3.0-rc.4`。从 GitHub 安装需要联网。在 DSH 的「插件 → 添加插件」中粘贴以下标识。

```text
github:Sara-Chen111/dsh-uiux-reference
```

**DSH Web 命令行**　使用 `web` 配置时，运行下面的命令，再用 `dsh web` 重启该配置。`--profile web` 需放在 `add` 前，详见 [DSH 命令行说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md#plugin-management)。桌面客户端请用上方「插件 → 添加插件」。

```bash
dsh plugin --profile web add github:Sara-Chen111/dsh-uiux-reference
```

**本地安装**　克隆后在「添加插件」里填入本地仓库路径，也可以用 `plugin_manager` 的 `install_bundle` 指向该目录。

```bash
git clone https://github.com/Sara-Chen111/dsh-uiux-reference.git
cd dsh-uiux-reference
```

打开左侧「更多 → UX｜UI 素材参考集」。点入口右侧的图钉可以固定到左侧栏，悬停在已固定的入口上可取消固定。点任意会话即可回到对话。若要停用或卸载，在插件页面选择 `dsh-uiux-reference`。

<details>
<summary>查看 DSH 深色界面</summary>

![中文深色界面，页面框架使用深色，示例仍保留原配色](docs/screenshots/atlas-dark.png)

</details>

## 语言与本地数据

首次打开时跟随浏览器语言，中文浏览器使用中文，其他语言使用英文。右上角的 **中文 / English** 会记住手动选择。带 `?lang=zh` 或 `?lang=en` 的链接可指定本次打开的语言。预览中的操作提示、复制按钮、反馈和复制的提示词都跟随当前语言。专门演示中文竖排的作品保留了中文字形。

- 收藏、减少动效和语言分别使用 `ux-atlas-1-fav`、`ux-atlas-1-quiet`、`ux-atlas-1-lang`。从早期版本在同一来源升级时，原有素材 ID 和收藏键保持不变。
- 数据保存在本地。网页版、插件和本地文件的存储彼此独立，无法跨设备同步。清理浏览器数据、移动本地文件或禁用存储都可能影响保留。剪贴板受限时，页面会提供可手动复制的文字。
- 固定偏好使用 `dsh-uiux-reference:pinned`，默认为不固定。取消固定后，重新打开一次「更多」可让插件记住 DSH 的最新状态。DSH 重载后可能回到会话页。

## 开发与验证

`docs/index.html` 是网页版与离线版的单文件入口。`build.mjs` 将它、`src/dark.css` 和 `src/plugin.css` 嵌入 `src/client.js` 模板，生成提交到仓库的 `client.js`。插件通过 `iframe.srcdoc` 打开内嵌页面，运行时使用宿主提供的 React。GitHub Pages 从 `main` 的 `/docs` 发布。

```bash
node build.mjs
node --test test/*.test.mjs
```

v0.4.0 的 15 项自动化测试涵盖插件入口、固定、主题、素材与文档。已在隔离的 DSH Web 配置中从 GitHub 安装 v0.4.0，实测中英文、固定、主题、收藏与复制。桌面客户端的人工验收记录对应 v0.3.0。详见[验证记录](docs/VERIFICATION.md)和[更新日志](CHANGELOG.md)。

## 许可

[MIT](LICENSE) © 2026 Sara Chen
