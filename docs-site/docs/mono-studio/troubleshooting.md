---
title: Troubleshooting & FAQ
sidebar_label: Troubleshooting & FAQ
---

Solutions to common issues encountered while using Mono Studio or developing extensions.

## Language Server (LSP) Issues

### LSP stays "Starting" or never shows diagnostics

1. Verify you opened a **workspace folder**, not just a standalone temporary file—some servers (like JDT LS for Java or Intelephense for PHP) need a root URI to index project files.
2. Open **Output** in the bottom panel and pick the matching LSP channel (`LSP: php`, `LSP: java`, `LSP: python`).
3. Ensure the extension's `<lang>.enabled` or `lsp.<lang>.enabled` setting is `true`.

### "Permission denied" or "inaccessible" when launching `java`, `php`, or `node` on Android

Android app-private binaries cannot be executed directly if compiled against desktop ELF paths without the linker wrapper:

- Prefer running tools through **Termis (`proot` Alpine)** or the **Code Runner** / **LSP extensions**, which automatically invoke the bundled linker wrapper (`elf` / `$MSCODE_LINKER`).
- For Java, check [Java Extension Troubleshooting](/docs/mono-studio/extensions/java#troubleshooting).

### Web Worker LSP vs Terminal LSP

Built-in Web Worker LSP extensions (**TypeScript/JS**, **HTML/CSS**, **JSON**, **SQL**, **Dart**) run out-of-the-box offline even on Web Preview. You only need Terminal mode if you explicitly switch `*.server.mode` / `*.server.backend` to Linux CLI tools.

---

## Extension Loading & Activation Issues

### My extension loads but commands say "Command not found"

- Confirm every command referenced in `contributes.commands` is registered inside `activate()` using `mscode.commands.registerCommand('your.cmd', handler)`.
- Make sure `"activates"` in `manifest.json` includes either `"onCommand:your.cmd"`, the target language ID (`"onLanguage:php"`), or `"*"` if startup activation is genuinely required.
- Note: Mono Studio uses `"activates"` in `manifest.json` — **do not** use `"activationEvents"`.

### My File Icon Theme or Color Theme does not appear in the picker

1. Verify `manifest.json` has `"contributes": { "iconThemes": [...] }` or `"contributes": { "themes": [...] }`.
2. Ensure relative paths inside `manifest.json` (`"./icons/file-icons.json"`) point to real files inside the `.msxt` archive (run `npx @monostudio/msce validate`).
3. In JSON icon themes, check that every icon key referenced in `fileExtensions` / `fileNames` / `languageIds` exists inside `"iconDefinitions"`.
4. See the full [File Icon Theme Tutorial](/docs/build/file-icon-theme) for every rule and troubleshooting step.

---

## Frequently Asked Questions

### Can VS Code themes and snippets work in Mono Studio?

Yes. VS Code Color Themes (TextMate `tokenColors` + `colors`) and standard snippet JSON files (`prefix`, `body`, `description`) work inside Mono Studio extensions, alongside Mono Studio's `--ms-*` UI color variables for workbench chrome.

### Where can I get community help or report bugs?

- **Telegram**: [https://t.me/monostudio_in](https://t.me/monostudio_in)
- **GitHub Issues**: [https://github.com/monostudio-in/mscode/issues](https://github.com/monostudio-in/mscode/issues)
