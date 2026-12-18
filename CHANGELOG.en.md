[简体中文](CHANGELOG.md)　·　**English**

# dsh-uiux-reference · Changelog

The [web app](https://sara-chen111.github.io/dsh-uiux-reference/) and DeepSeek Harness plugin share one collection and version history.

## v0.4.0 · 2026-12-18

### Added

- `docs/index.html` supports English and Chinese. On first use it follows the browser locale. The switch in the upper right stores a manual choice in `ux-atlas-1-lang`. Use `?lang=zh` or `?lang=en` to choose a language for one visit.
- All 300 entries now have English prompts and interaction hints across ten categories, 61 use cases and three collections. Search names, tags and prompts in either language. Copied text, confirmation messages and clipboard help follow the selected language.
- The READMEs, changelogs and verification notes link to their translations at the top. Light and dark screenshots are available in both languages. The release includes a standalone HTML file identical to the web app.

### Changed

- `src/client.js` listens for language changes from the embedded atlas. The More entry, pin, pinned label and panel title update together. Existing reference IDs, favorites, reduced motion and pin preferences carry over. Search and filters stay in place when switching languages.
- `client.js` still contains the full `docs/index.html`. When building `srcdoc` inside DSH, the plugin omits the browser tab icon to comply with the host content security policy. Dark styles apply only to the interface around the previews.
- Updated `locale/` and `package.json` with bilingual descriptions and package contents. Updated `src/site-reference.css` to keep longer labels and the language switch apart on small screens.

### Verification

- All 15 automated tests passed. Chrome checked the copied text for all 600 language and reference combinations. Other checks covered desktop and touch interactions, existing favorites, light and dark themes, blocked storage and manual copying.
- Tested the production bundle in a simulated host, then installed it from GitHub in an isolated DSH Web 0.3.0-rc.4 profile. Confirmed both languages, themes, pinning and persistence after reload. Updated the screenshots and clarified the CLI command with `--profile web`. Manual testing in the desktop app applies to v0.3.0. See the [verification notes](docs/VERIFICATION.en.md).

## v0.3.0 · 2026-12-18

### Added

- The first public DeepSeek Harness edition. The atlas opens from the first row of **More** (`sidebar.panellist.actions`, order `-10`). `layout.selectPanel('dsh-uiux-reference')` opens the keyed `main` slot. By default the plugin leaves the main sidebar list unchanged.
- The pin button calls `onPinnedChange(id, true)`, registers `sidebar.panellist` with ID `dsh-uiux-reference` and order `25`, and saves `dsh-uiux-reference:pinned` in local storage. The new entry sits between Works and Memory Palace. The native pin removes it and returns it to More. Once DSH takes over the row, the plugin hides its own copy to prevent duplicates.
- `docs/index.html` matches the original v0.2.0 single file byte for byte (`7f7f7309…d3e0`). The build embeds it in `client.js` for display in an `iframe` using `srcdoc`.
- `src/dark.css` uses `html[data-dsh-dark]` to style navigation, search, filters, card frames, tags, buttons, dialogs and notifications. The SVG, canvas and inline artwork keep their colors. The theme changes in place without reloading the iframe.
- GitHub Pages serves `docs/` from `main` for readers without DSH.
- Added `locale/zh.json`, `locale/en.json`, a blue three-petal `icon.svg` and `engines.dsh` set to `^0.3.0-rc.4`.
- `build.mjs` checks and embeds the three resources. Tests cover the manifest, embedded files, module loading, slots, both initial themes, interface colors, navigation, theme changes, pinning, persistence and the icon.
- GitHub Actions uses Node 22 to build the client, check `git diff --exit-code -- client.js` and run the tests.

### Design choices

- The default entry lives in More. This version retains the original page and V0.2.0 footer. Only the surrounding interface changes in dark mode. The new origin starts with its own favorites. The public repository is `Sara-Chen111/dsh-uiux-reference`, licensed under MIT.
- The client uses the DSH runtime without importing any `@deepseek-ai/*` client packages. The custom row matches the host menu and uses host colors, radii and sidebar sizes alongside the atlas brand color.
- Plugin details fall back to the README because the manifest omits `meta.detail`.

### Improvements

- On macOS, `html[data-platform='darwin'] .uxr-atlas` uses `padding-top: var(--dsh-frame-top-clearance, 0px)` to keep window controls clear of the 78px header and align with the host's 48px caption area.
- The iframe background uses `var(--dsw-alias-bg-base)` to prevent a white flash in dark mode.
- The client injects `theme` and always calls `useTheme` to follow the React Hooks rules.
- Clarified the README's verification scope and the host variables used for styling.

### Verification

- All 11 tests passed. Installing in DSH Desktop 0.3.0-rc.4 returned `application: applied` and `warnings: []`. `cordis_inspect` showed active entries for `dsh-uiux-reference-more` under `sidebar.panellist.actions` and `dsh-uiux-reference` under `main`.
- Reapplying with `set_plugin enabled:true` returned `application: applied`. The unpinned default left `sidebar.panellist` unchanged.
- Headless Chrome produced the light and dark screenshots. Automated control of the running window timed out with `APP_ACCESS_TIMED_OUT` and the Web GUI returned HTTP 401. On 2026-12-18, Sara verified opening the atlas, changing themes and pinning and unpinning in the running DSH window. See the [verification notes](docs/VERIFICATION.en.md).
