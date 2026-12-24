---
title: Release Notes
sidebar_label: Release Notes
---

Mono Studio (MS Code) **v3.0.0** is our **first full public release** — bringing together everything built over the past two years into a single stable mobile IDE.

## MS Code v3.0.0 — First Release

### Mono Editor (`@monostudio/editor`)
- Canvas-rendered code editor tuned for smooth scrolling and responsiveness on Android touchscreens.
- Syntax highlighting, bracket pair colorization, sticky scroll headers, code folding, and virtual text.
- Inline completions, diagnostics underlines, quick fixes, hover docs, code lens, inlay hints, and go-to-definition.
- Side-by-side and inline **Diff Editor**, plus a hybrid **Markdown Block Editor** and interactive **Search Editor**.

### Language Servers (LSP) & Debugging (DAP)
- Built-in support for Web Worker and stdio Language Servers across web and backend languages.
- Full **Debug Adapter Protocol (DAP)** support with breakpoints, launch configurations, watch/call stack panels, and debug console.

### Dual Terminal System (Termis)
- Run commands on either **Android Native** binaries or an **Alpine Linux `proot`** environment via `terminalSwitch`.
- Dockable bottom, right, or tab **Termis** panel with **Terminal**, **Output**, and **Problems** views.
- Persistent output channel logs across panel toggles and task switches.
- Safe command permission prompts and guided terminal mode onboarding.

### Source Control (Git SCM)
- Native and **Virtual Git** repository support for mobile storage and large workspaces.
- Staging, unstaging, discarding, committing, amend, branches, tags, remotes, stashes, and interactive **Commit Graph**.
- Built-in **Merge Conflict Editor** and diff previews.
- **Git Author Identity** manager with Global vs. Local repository scope (`Change Git Identity`).
- Loading indicators on long-running Git actions and confirmation dialogs for bulk staging.

### Extensions Marketplace & `@mscode/api` SDK
- Search, browse, install, update, disable, and uninstall extensions with instant skeleton previews and progressive loading.
- Direct **Install In App** deep links from the web store (`mscode://extension?...`).
- Live install/uninstall progress animations directly inside the action buttons.
- Complete **26-module `@mscode/api` SDK** including `window`, `workspace`, `commands`, `keybindings`, `languages`, `lsp`, `debug`, `tasks`, `terminalSwitch`, `termis`, `processes`, `system`, `search`, `git`, `fs`, `themes`, `ui`, `menus`, `authentication`, `secrets`, `env`, `l10n`, `mediaPlayer`, `analytics`, `extensions`, and `app`.
- Official extension ecosystem covering PHP, Python, Java, Prettier, HTML/CSS + Live Server, TypeScript/JavaScript, JSON, Dart, C/C++, SQL, LAMP Stack, and Code Runner.

### Browser, Media & Workbench UX
- Built-in **Mono Browser** tabs for Live Server, PHP server, and LAMP previews inside the editor or split view.
- Built-in media player with playback controls and visualizer support.
- Multi-group split tabs, customizable **Color Themes**, **File Icon Themes**, and **Product Icon Themes**.
- Full localization (`l10n`) across workbench strings and extension bundles.
- Command Palette, Quick Pick, customizable keybindings, Starter Templates, Safe Mode recovery, **About** modal, live **Release Notes**, and **Third-Party Notices**.

### Community & Links
- Website: [monostudio-code.vercel.app](https://monostudio-code.vercel.app)
- Telegram: [t.me/monostudio_in](https://t.me/monostudio_in)
- GitHub: [github.com/monostudio-in](https://github.com/monostudio-in)
