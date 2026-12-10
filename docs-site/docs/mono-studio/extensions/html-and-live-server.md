---
title: HTML, CSS & Live Server
sidebar_label: HTML & Live Server
---

Complete HTML5, CSS, SCSS, and Less language support (`html-mscode`) paired with local development server preview (`liveserver-mscode`) powered by **Mono Browser**.

## HTML & CSS (`language-support.html` v2.0.2)

Activates automatically for `html`, `css`, `scss`, and `less`:

- **Completions & Path Intelligence**: HTML tags/attributes, CSS properties/values, SCSS `$variables`/`@mixin`/`@include`, Less `@variables`, and workspace paths (`src=""`, `href=""`, `url()`).
- **HTML ↔ CSS Selector Linking**: Suggests CSS classes and IDs defined in linked stylesheets directly inside HTML attributes and vice versa.
- **Emmet**: Expand abbreviations via `Tab` or **`Emmet: Expand Abbreviation`** (`editor.emmet.action.expandAbbreviation`).
- **Diagnostics & Quick Fixes**: Live HTML/CSS/SCSS/Less validation plus embedded `<style>` and `style=""` checks.

### HTML & CSS Commands

| Title | Command ID |
| --- | --- |
| HTML & CSS: Language Server Controls | `html.lspActions` |
| HTML & CSS: Start / Stop / Restart Server | `html.startLanguageServer`, `html.stopLanguageServer`, `html.restartLanguageServer` |
| CSS: Restart Language Server | `css.restartLanguageServer` |
| HTML & CSS: Switch Server Mode (Web Worker / Terminal) | `html.selectServerMode` |
| Emmet: Expand Abbreviation | `editor.emmet.action.expandAbbreviation` |

### Selected HTML & CSS Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `html.server.mode` | `"web-worker"` | Run offline in Web Worker or switch to terminal LSP |
| `lsp.html.enabled` / `lsp.css.enabled` / `lsp.scss.enabled` / `lsp.less.enabled` | `true` | Enable LSP per web language |
| `html.autoClosingTags` | `true` | Auto-close HTML tags |
| `html.linkedEditing` | `true` | Sync opening and closing HTML tag edits |
| `html.emmet.enabled` | `true` | Enable Emmet expansion |
| `css.lint.unknownProperties` | `"warning"` | Severity for unknown CSS properties |

---

## Live Server (`mono-live-server` v1.0.2)

Launch a local development server with auto-reload preview right inside **Mono Browser** (`mscode.window.browser`).

### Commands

| Title | Command ID |
| --- | --- |
| Live Server: Preview | `live-server.preview` |
| Live Server: Start | `live-server.start` |
| Live Server: Stop | `live-server.stop` |

### Important Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `mono-live-server.port` | `number` | `3000` | Server port |
| `mono-live-server.host` | `string` | `"127.0.0.1"` | Bound host interface |
| `mono-live-server.root` | `string` | `""` | Document root subdirectory |
| `mono-live-server.spaFallback` | `boolean` | `false` | Fallback unknown paths to `index.html` for SPAs |
| `mono-live-server.autoRefresh` | `boolean` | `true` | Reload preview when watched files change |
| `mono-live-server.previewTarget` | `select` | `"internal-tab"` | Open preview inside Mono Studio tab/split |
| `mono-live-server.defaultDevice` | `select` | `"desktop"` | Initial responsive viewport preset |
| `mono-live-server.defaultZoom` | `number` | `100` | Preview zoom percentage |
| `mono-live-server.consoleForwarding` | `boolean` | `true` | Forward page console logs to Output |
