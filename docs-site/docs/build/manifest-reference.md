---
title: Manifest Reference (manifest.json)
sidebar_label: Manifest Reference
---

Every Mono Studio extension has a `manifest.json` (or `manifest.jsonc`) file at its root describing its identity, optional runtime entrypoint, activation rules, and static `contributes` entries.

## Interactive Manifest Validator

Test and validate a sample `manifest.json` below:

<ManifestPlayground />

## Top-Level Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique extension identifier (letters, numbers, dots, underscores, hyphens; never `..`). Example: `"acme.my-ext"`. |
| `name` | `string` | Yes | Display name shown in Extensions & Store (supports `%nls.key%` localization). |
| `version` | `string` | Yes | Semver version string such as `"1.0.0"`. |
| `description` | `string` | Recommended | Short summary shown in the Extensions view and Marketplace. |
| `main` | `string` | Code only | Path to compiled CommonJS output bundle (for example `"./out/extension.js"`). Omit for pure theme/icon/snippet/language packs. |
| `source` | `string` | Dev only | TypeScript/React entry compiled by `msce build` (for example `"./src/extension.ts"`). Stripped by `msce package` inside `.msxt`. |
| `activates` | `string[]` | Code only | Lazy activation rules (`"*"`, `"onLanguage:php"`, `"onCommand:my.cmd"`, `"onView:panel-id"`). Note: Mono Studio uses `"activates"`, not `"activationEvents"`. |
| `permissions` | `string[]` | Optional | Runtime capabilities requested by the extension (`"ui.customModal"`, `"terminal.exec"`, `"debug"`, `"processes.spawn"`, `"processes.listAll"`). |
| `files` | `string[]` | Optional | Extra files or directories to pack into `.msxt` archives alongside compiled outputs and contributions. |
| `icon` | `string` | Optional | Relative path to PNG/WebP/JPG extension icon (SVG icons are rejected by the Marketplace). |
| `l10n` | `string` | Optional | Relative path to runtime `l10n/` localization folder (`bundle.l10n*.json`). |
| `contributes` | `object` | Optional | Declarative UI, language, setting, theme, icon, snippet, and localization entries. |

## All `contributes` Sections

| Key | Purpose | Guide |
| --- | --- | --- |
| `commands` | Registers `{ id, title, category? }` in Command Palette | [Keybindings & Menus](/docs/build/keybindings-and-menus) |
| `keybindings` | Binds `{ key, command, when? }` shortcuts | [Keybindings & Menus](/docs/build/keybindings-and-menus) |
| `menus` | Declares menu items per slot path or points to a menu JSON file | [Menus Reference](/docs/build/menus-reference) |
| `configuration` | Registers typed extension settings under Settings UI | [Settings & Storage](/docs/build/settings-and-storage) |
| `activityBar` | Adds Activity Bar buttons rendered immediately on boot | [Sidebar & Views](/docs/build/sidebar-and-views) |
| `themes` | Contributes Color Theme JSON files | [Color Theme Guide](/docs/build/color-theme) |
| `iconThemes` | Contributes File Icon Theme JSON files | [File Icon Theme Guide](/docs/build/file-icon-theme) |
| `productIconThemes` | Contributes Product (App) Icon Theme JSON files | [Product Icon Theme Guide](/docs/build/product-icon-theme) |
| `snippets` | Contributes `{ language, path }` code snippets | [Snippets Guide](/docs/build/snippets) |
| `languages` | Contributes language IDs, file extensions, aliases & configs | [Language Support](/docs/build/language-support) |
| `grammars` | Contributes TextMate `.tmLanguage.json` syntax grammars | [Language Support](/docs/build/language-support) |
| `debuggers` | Contributes DAP debugger adapters, launch attributes & snippets | [Debug API Overview](/docs/api/debug/overview) |
| `breakpoints` | Enables gutter breakpoints for specified language IDs | [Breakpoints Guide](/docs/api/debug/breakpoints) |
| `localizations` | Contributes IDE UI translation packs | [Localization Guide](/docs/build/localization) |
