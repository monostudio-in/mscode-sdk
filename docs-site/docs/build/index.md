---
title: Build Extensions for Mono Studio
sidebar_label: Overview & Sandbox
---

Mono Studio extensions run in an isolated browser/WebView sandbox inside **Mono Studio**, powered by a typed `@mscode/api` SDK and bundled with **`@monostudio/msce`**.

No prior extension-building experience is required—you can build a **File Icon Theme** or **Color Theme** with just **two JSON files**, or write full TypeScript extensions with custom sidebar React views, LSP clients, formatters, and preview browser integrations.

## What Can Extensions Do?

- **Custom File & Product Icon Themes** — Give every file extension, filename, and folder custom SVG/PNG or TTF/WOFF icons ([Tutorial](/docs/build/file-icon-theme)).
- **Custom Color Themes** — Customize Mono Studio's UI CSS tokens (`--ms-*`) and Mono Editor TextMate syntax highlighting ([Tutorial](/docs/build/color-theme)).
- **Commands, Keybindings & Menus** — Add Command Palette actions, shortcuts, editor toolbar buttons, and Explorer/Editor context menu items ([Tutorial](/docs/build/keybindings-and-menus)).
- **Custom Sidebar Panels & UI** — Build native-feeling React views using `@mscode/ui` ([Tutorial](/docs/build/sidebar-and-views)).
- **Mono Browser Previews** — Open local servers or live web apps directly inside IDE tabs (`mscode.window.browser`) ([Tutorial](/docs/build/previewer-and-browser)).
- **Languages, LSP & Formatters** — Hook Web Worker or Termis stdio language servers (`mscode.lsp`) and formatters (`mscode.languages`) ([LSP Tutorial](/docs/build/lsp-extension), [Formatter Tutorial](/docs/build/formatter-extension)).
- **Tasks & Dual Terminals** — Execute Android native or Alpine `proot` tools safely via `mscode.tasks` and `mscode.terminalSwitch` ([Tutorial](/docs/build/tasks-and-terminal)).

## The Sandbox Model

Extensions run inside the Mono Studio workbench JS environment with strict safety guarantees:

- Node.js built-ins (`fs`, `node:fs`, `child_process`, `net`, `tls`, `dgram`, `cluster`, `worker_threads`) are **not** available. Always use `@mscode/api` (`mscode.fs`, `mscode.tasks`, `mscode.terminalSwitch`, `mscode.workspace`, `mscode.window`).
- Externalized host globals provided at runtime by Mono Studio include `@mscode/api`, `@mscode/ui`, `mscode`, `react`, `react-dom`, `react/jsx-runtime`, and `lucide-react`.
- `msce validate` checks your project before bundling and warns if a forbidden Node built-in is imported.

<Callout type="tip" title="Try Interactive Validation">
Not sure what `manifest.json` looks like? Start right away with [Your First Extension](/docs/build/hello-world) or test manifests interactively in the [Manifest Reference](/docs/build/manifest-reference).
</Callout>
