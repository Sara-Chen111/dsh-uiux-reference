**简体中文**　·　[English](VERIFICATION.en.md)

# 验证记录 · dsh-uiux-reference

## v0.4.0 · 2026-12-18

从仓库根目录运行以下命令。它们会重新生成 `client.js` 并执行 15 项测试。

```bash
node build.mjs
node --test test/*.test.mjs
```

| 范围 | 已验证的行为 |
| --- | --- |
| 构建与内容 | 15 项测试通过。`client.js` 完整嵌入 `docs/index.html`。300 条记录的 ID 唯一，中英文名称、操作说明和提示词齐全，61 个使用场景均有译名。保留 10 个分类和 150 条「本次新增」。 |
| 界面与检索 | 在 Chrome 中分别用 `zh-HK`、`en-US`、`fr-FR` 首次打开，依次显示中文、英文、英文。切换后刷新可恢复选择。`?lang=zh` 和 `?lang=en` 可直接指定语言。中英文关键词都能找到对应的示例。 |
| 复制与收藏 | 分别检查 300 条中文和 300 条英文的复制内容与成功反馈。在剪贴板写入接口捕获文本，避免覆盖设备剪贴板。禁用存储和剪贴板后，仍能浏览、临时切换语言、手动复制。已有的收藏、减少动效与固定偏好在同一来源保持有效。 |
| 布局 | 两种语言分别检查 26 种宽度，从 320 到 1920 CSS 像素。另在 390 像素的模拟触屏中执行筛选、收藏、切换语言和复制。 |
| 嵌入与主题 | 使用构建后的 `client.js`、React 18 和模拟 DSH 插槽渲染实际 `iframe.srcdoc`，重复使用旧版宿主的内容安全策略。更换语言时菜单、固定项和面板标题同步更新。切换深浅主题保留当前筛选、对话框和页面实例。 |
| 文档 | 两份 README、两份更新日志及两份验证记录互链。浅色和深色截图取自在 DSH Web 实际运行的 GitHub 安装版本，视口为 1536 × 965 CSS 像素。 |

### DSH Web 0.3.0-rc.4 实装

在独立的用户目录和全新 `web` 配置中验证了[命令行安装](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md#plugin-management)。桌面客户端另有独立的插件管理页。

```bash
dsh plugin --profile web add github:Sara-Chen111/dsh-uiux-reference
dsh web
```

- 从 GitHub 安装得到 `dsh-uiux-reference@0.4.0`。安装后的 `client.js` 与发行版逐字节一致。另一个独立配置也验证了本地目录安装。两种方式均已在生效配置中找到本插件。
- 在仅监听本机的 DSH Web 中，用 Chrome 打开「更多」。`en-US`、`zh-CN` 两种语言与深浅主题的四种组合均已实测。每次从 46 条里找到「3D 倾斜卡片」，收藏、复制、固定入口、切换语言、再次复制、取消固定并重开「更多」。
- 刷新后确认语言、收藏和取消固定的状态得以保留。展开示例后切换系统深浅主题，当前弹窗、搜索和收藏仍保留。

### 复查一条示例

1. 在同一浏览器打开[网页版](https://sara-chen111.github.io/dsh-uiux-reference/)，或在 DSH 中进入「更多 → UX｜UI 素材参考集」。
2. 选择「鼠标与屏幕」，搜索 `Tilt`，用「作品封面」筛选。应只剩「3D 倾斜卡片」。
3. 收藏并复制，确认提示词写明最大 8°、300ms 回正和手机拖动。切到 English，再次复制。应看到英文提示词，原搜索、筛选和收藏保持不变。
4. 刷新后再次打开 Favorites，检查语言和已保存的卡片。插件中还可展开卡片、切换主题，再测试固定和取消固定。

上述结果覆盖实际运行的 DSH Web 与模拟宿主。未在独立的 Electron 桌面客户端中重装或点验 v0.4.0。未检验全部第三方主题与系统剪贴板策略。

## v0.3.0 · 2026-12-18

- 11 项测试通过，覆盖打包、模块加载、面板、菜单、图钉、主题与图标。原版 `client.js` 为 497,223 字节，内嵌 459,065 字节的 v0.2.0 页面。Chrome 验证了深浅主题，以及宿主策略下的内联脚本和本地存储。
- 在 macOS 的 DSH Desktop `0.3.0-rc.4` 上，`plugin_manager install_bundle` 返回 `application: applied`、`enabled: true`、`warnings: []`。随后 `set_plugin` 重新应用成功。
- `cordis_inspect` 显示 `sidebar.panellist.actions` 的 `dsh-uiux-reference-more`（顺序 `-10`）和 `main` 的 `dsh-uiux-reference` 均已激活。初始状态没有主侧栏入口。固定后注册 `sidebar.panellist`（顺序 `25`）。
- 自动控制窗口时出现 `APP_ACCESS_TIMED_OUT`，Web GUI 返回 HTTP 401。Sara 随后在真实窗口人工确认入口、深浅主题和固定／取消固定均可用。这项人工结论仅适用于 v0.3.0。

[返回使用说明](../README.md)　·　[查看更新日志](../CHANGELOG.md)
