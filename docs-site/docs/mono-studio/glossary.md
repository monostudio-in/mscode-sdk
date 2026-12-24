---
title: Glossary
sidebar_label: Glossary
---

Key terms used across Mono Studio, its runtime workbench, and the Extension SDK.

| Term | Meaning |
| --- | --- |
| **Mono Editor** | Mono Studio's custom canvas-rendered code editor engine (`@monostudio/editor`) supporting large files, touch gestures, diagnostics underlines, inline completions, folding, sticky headers, and diff views. |
| **Termis** | Mono Studio's integrated PTY terminal engine supporting Android native execution and Alpine Linux (`proot`) sessions. |
| **Mono Browser** | Built-in IDE browser view controlled by `mscode.window.browser` for previewing HTML, PHP, and local dev servers inside tabs or side-by-side splits. |
| **MSCE** | Mono Studio Code Extensions CLI (`@monostudio/msce`) used to initialize, validate, bundle, package (`.msxt`), and publish extensions. |
| **`.msxt`** | Portable zipped extension archive produced by `msce package` containing `manifest.json`, bundled JS (`out/`), themes, icons, and localization files. |
| **`manifest.json`** | Extension descriptor file defining metadata (`id`, `name`, `version`), activation rules (`activates`), entrypoint (`main`), and static contributions (`contributes`). |
| **`activates`** | Manifest array controlling when an extension's `activate()` function runs (for example `"*"`, `"onLanguage:php"`, `"onCommand:my.cmd"`). Mono Studio's equivalent of VS Code's `activationEvents`. |
| **Context Key (`when`)** | Boolean/string state key evaluated against the workbench (for example `editorTextFocus`, `activeTabLangId == 'python'`) to show or hide menus and enable keybindings. |
| **Disposable** | Object exposing a `dispose()` method pushed onto `context.subscriptions` so Mono Studio cleans up commands, listeners, and views when an extension deactivates. |
| **Web Worker LSP** | Language server compiled to JavaScript running directly inside a browser/WebView Worker thread without requiring Alpine Linux binaries. |
| **`proot` / Alpine** | Userspace Linux environment inside Mono Studio on Android used to run CLI compilers (`gcc`, `g++`, `javac`, `python3`, `php`), package managers, and stdio language servers. |
| **L10n / NLS** | Localization mechanisms: `manifest.nls.<lang>.json` (`%key%` tokens in `manifest.json`), `mscode.l10n.t()` in runtime code, and `contributes.localizations` language packs. |
