---
title: Release Notes
sidebar_label: Release Notes
---

Summary of shipped capabilities in the Mono Studio platform and Extension SDK.

## Mono Studio & SDK v2 Highlights

- **Mono Editor Engine (`@mono/editor`)**: Replaced legacy editor assumptions with our canvas-rendered Mono Editor engineered for smooth scrolling on Android touchscreens, large codebases, sticky headers, diagnostics underlines, inline completions, code lens, inlay hints, and diff view.
- **Full Extension API Parity (`@mscode/api`)**: Typed definitions covering all **21** runtime namespaces in `mscode`, including newly unified `keybindings`, `window.browser` (Mono Browser), `terminalSwitch`, `lsp`, `l10n`, and expanded `--ms-*` UI theme color keys.
- **Multi-Browser & Server Workflows**:
  - `mscode.window.browser` enables Live Server, PHP built-in server, and LAMP Apache/Adminer previews directly inside IDE tabs or side-by-side splits.
  - `mscode.terminalSwitch` routes commands cleanly between Android native binaries and Alpine `proot` Linux shells.
- **Official `monostudio-in` Extension Ecosystem**: 13 maintained official extensions spanning PHP, Python, Java, Prettier, HTML/CSS + Live Server, TypeScript/JS, JSON, Dart, C/C++, SQL, LAMP Stack, and Code Runner.
- **Documentation & Beginner Onboarding**: Split documentation into dedicated guides for **Mono Studio Users**, **Extension Builders** (step-by-step File Icon Theme, Color Theme, LSP, Formatter, Tasks, and Localization tutorials), and the **Extension API Reference**.
