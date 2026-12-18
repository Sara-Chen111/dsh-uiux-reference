[简体中文](VERIFICATION.md)　·　**English**

# Verification notes · dsh-uiux-reference

## v0.4.0 · 2026-12-18

Run these commands from the repository root to rebuild `client.js` and run the 15 tests.

```bash
node build.mjs
node --test test/*.test.mjs
```

| Area | Verified behavior |
| --- | --- |
| Build and content | All 15 tests passed. `client.js` embeds the complete `docs/index.html`. The 300 entries have unique IDs, with names, interaction hints and prompts in both languages. All 61 use cases have translations. The ten categories and 150 entries marked New remain available. |
| Interface and search | First visits in Chrome with `zh-HK`, `en-US` and `fr-FR` opened in Chinese, English and English respectively. A manual selection survived a refresh. `?lang=zh` and `?lang=en` opened the requested language. Terms in either language found the matching example. |
| Copy and favorites | Checked the text and confirmation for all 300 Chinese and 300 English prompts. The test intercepted clipboard writes to preserve the device clipboard. With storage and clipboard access blocked, browsing, temporary language changes and manual copying still worked. Existing favorites, reduced motion and pin preferences remained available on the same origin. |
| Layout | Checked each language at 26 widths from 320 to 1920 CSS pixels. Also tested filters, saving, language switching and copying on a simulated 390-pixel touch screen. |
| Plugin and theme | Rendered the built `client.js` using React 18 and simulated DSH slots, including a run with the content security policy recorded for the previous host version. The real `iframe.srcdoc` updated the menu, pinned label and panel title on language changes. Theme changes preserved filters, the open dialog and the document instance. |
| Documentation | Both READMEs, changelogs and verification notes link to their translations. The light and dark screenshots show the running DSH Web app with the plugin installed from GitHub at a viewport of 1536 × 965 CSS pixels. |

### Installation in DSH Web 0.3.0-rc.4

Tested the [CLI installation](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md#plugin-management) with a separate home directory and a fresh `web` profile. The desktop app has its own plugin management page.

```bash
dsh plugin --profile web add github:Sara-Chen111/dsh-uiux-reference
dsh web
```

- The GitHub installation resolved to `dsh-uiux-reference@0.4.0`. The installed `client.js` matched the release build byte for byte. A second profile also accepted a local checkout. Both listed the plugin in the active configuration.
- On a loopback-only DSH Web server, Chrome opened the atlas from **More** under `en-US` and `zh-CN` in light and dark mode. Each run filtered 46 examples to **3D Tilt Card**, saved it, copied the prompt, pinned the entry, switched languages, copied again, unpinned and reopened **More**.
- Reload checks confirmed the selected language, saved card and unpinned state. Changing the system color scheme with the preview expanded preserved the dialog, search and favorite.

### Recheck one example

1. Open the [web app](https://sara-chen111.github.io/dsh-uiux-reference/) in the same browser, or choose **More → UX/UI Reference Atlas** in DSH.
2. Choose **Pointer & screen**, search for `Tilt` and filter by **Project cover**. Only **3D Tilt Card** should remain.
3. Save and copy the card. Check for the 8° tilt limit, 300ms reset and drag gesture on phones. Switch to 中文 and copy again. The prompt should now be in Chinese, with the same search, filters and saved card.
4. Reload and open Favorites to check the saved card and language. In the plugin, also expand the preview, change the theme and test pinning and unpinning.

These checks cover a running DSH Web profile and a simulated host. The separate Electron desktop app was not reinstalled or retested for v0.4.0. Third-party themes and system clipboard policies may vary.

## v0.3.0 · 2026-12-18

- All 11 tests passed, covering packaging, module loading, panels, menus, pinning, themes and the icon. The original 497,223-byte `client.js` included the 459,065-byte v0.2.0 page. Chrome checks covered both themes, inline scripts and local storage under the host policy.
- In DSH Desktop `0.3.0-rc.4` on macOS, `plugin_manager install_bundle` returned `application: applied`, `enabled: true` and `warnings: []`. Reapplying via `set_plugin` succeeded.
- `cordis_inspect` confirmed active registrations for `dsh-uiux-reference-more` under `sidebar.panellist.actions` (order `-10`) and `dsh-uiux-reference` under `main`. The sidebar started without a permanent row. Pinning registered `sidebar.panellist` at order `25`.
- Automated window access timed out with `APP_ACCESS_TIMED_OUT` and the Web GUI returned HTTP 401. Sara subsequently verified opening the atlas, changing themes and pinning and unpinning in the running application. That manual check applies to v0.3.0 only.

[Back to the README](../README.en.md)　·　[View the changelog](../CHANGELOG.en.md)
