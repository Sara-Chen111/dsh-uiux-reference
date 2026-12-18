[简体中文](README.md)　·　**English**

# UX/UI Reference Atlas

Know how an interaction should feel but can't name it? Try **300 interactive examples**. Move, drag or scroll in the preview on the left. When you find an effect you like, copy the prompt on the right into your AI coding tool.

[Open in English](https://sara-chen111.github.io/dsh-uiux-reference/?lang=en)　·　[打开中文网页版](https://sara-chen111.github.io/dsh-uiux-reference/?lang=zh)　·　[Download the offline HTML](https://github.com/Sara-Chen111/dsh-uiux-reference/releases/latest/download/dsh-uiux-reference.html)

[![CI](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml/badge.svg)](https://github.com/Sara-Chen111/dsh-uiux-reference/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.4.0-3052ec.svg)](CHANGELOG.en.md)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![English light theme with a fiber optic bloom and tilt card on the left and use cases and prompts on the right](docs/screenshots/atlas-light-en.png)

## Try it

1. Choose **Pointer & screen** and type `Tilt` in the search box. This narrows 46 examples down to **3D Tilt Card**.
2. Move from the center of the card toward a corner. Watch the angle, highlight and title change. Use the expand button on the preview to see the details and the curved arrow to reset it.
3. Select the bookmark by the name to add the card to **Favorites**. Choose **Copy prompt**. The prompt describes the trigger, an 8° tilt limit, the 300ms return motion and how the card works on a phone.
4. Select **中文** in the upper right. The search, filters and favorites stay in place. Copy again to get the prompt in Chinese.

Press `/` to focus search. Search for names, use cases and prompts in either language. Filter by use case to find a portfolio cover, navigation bar or form. Choose **Surprise me** for a random example from the current results or **New** for the latest 150 additions.

## Explore the collection

| Category | Examples | Category | Examples |
| --- | ---: | --- | ---: |
| Pointer & screen | 46 | Transitions | 24 |
| Microinteractions | 28 | Type in motion | 24 |
| Drag & gestures | 28 | Light & materials | 26 |
| Menus & overlays | 24 | UI layouts & styles | 44 |
| Scroll stories | 22 | Forms & feedback | 34 |

The ten categories share 61 use case tags. You can also browse three collections, **Motion essentials**, **Autoplay & input** and **Interface details**. Pause an animated preview or use **Reduce motion** in the sidebar to limit nonessential animation.

## Choose how to use it

- **Web**　[Open the atlas](https://sara-chen111.github.io/dsh-uiux-reference/) in a browser. You can use it without DeepSeek Harness.
- **Offline**　Download `dsh-uiux-reference.html` from the release and open it with JavaScript enabled. The file contains all examples, graphics and both languages. It needs no external fonts, images or scripts.
- **DeepSeek Harness plugin**　Browse the atlas in the main panel while the sidebar and conversation list stay within reach. The interface follows the DSH theme. The artwork keeps its colors, and changing the theme preserves the scroll position and any open dialog.

### Install the plugin

The plugin requires DeepSeek Harness `^0.3.0-rc.4`. You'll need an internet connection to install from GitHub. Go to **Plugins → Add plugin** in DSH and paste this ID.

```text
github:Sara-Chen111/dsh-uiux-reference
```

**DSH Web CLI**　If you use the `web` profile, run this command and restart that profile with `dsh web`. Place `--profile web` before `add`. The [DSH CLI guide](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md#plugin-management) explains how profiles work. For the desktop app, use **Plugins → Add plugin** above.

```bash
dsh plugin --profile web add github:Sara-Chen111/dsh-uiux-reference
```

**Local installation**　Clone the repository and enter its local directory in **Add plugin**, or point the `install_bundle` action in `plugin_manager` to that directory.

```bash
git clone https://github.com/Sara-Chen111/dsh-uiux-reference.git
cd dsh-uiux-reference
```

In the sidebar, open **More → UX/UI Reference Atlas**. Use the pin on the right to keep it in the sidebar. Hover over the pinned entry to unpin it. Choose a conversation to return to chat. To disable or uninstall the plugin, select `dsh-uiux-reference` on the Plugins page.

<details>
<summary>See the dark theme in DSH</summary>

![Dark theme in English with the original preview colors](docs/screenshots/atlas-dark-en.png)

</details>

## Language and local data

On first use, the atlas opens in Chinese for Chinese browser locales and in English for other locales. The **中文 / English** switch in the upper right remembers your choice. Links with `?lang=zh` or `?lang=en` specify the language for that visit. Preview instructions, button labels, feedback and copied prompts follow the selected language. The vertical Chinese typography example keeps its original Chinese glyphs.

- Favorites, reduced motion and language use `ux-atlas-1-fav`, `ux-atlas-1-quiet` and `ux-atlas-1-lang`. Upgrades on the same origin keep the existing reference IDs and favorites key.
- Data stays on the device. The website, plugin and local file have separate storage and do not sync across devices. Clearing browser data, moving the file or blocking storage can affect saved preferences. If the clipboard is unavailable, the atlas shows text you can copy manually.
- The pin preference uses `dsh-uiux-reference:pinned` and starts off. After unpinning, open **More** once to let the plugin record the current DSH state. Reloading DSH may take you back to a conversation.

## Development and verification

`docs/index.html` is the single file for both the web and offline editions. `build.mjs` embeds it, `src/dark.css` and `src/plugin.css` into the `src/client.js` template to produce the committed `client.js`. The plugin renders the atlas using `iframe.srcdoc` and the React runtime provided by DSH. GitHub Pages serves `/docs` from `main`.

```bash
node build.mjs
node --test test/*.test.mjs
```

The 15 automated tests for v0.4.0 cover entry points, pinning, themes, content and documentation. We installed v0.4.0 from GitHub in an isolated DSH Web profile and tested both languages, pinning, theme changes, favorites and copying. The separate desktop window check applies to v0.3.0. See the [verification notes](docs/VERIFICATION.en.md) and [changelog](CHANGELOG.en.md).

## License

[MIT](LICENSE) © 2026 Sara Chen
