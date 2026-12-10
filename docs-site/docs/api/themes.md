---
title: mscode.themes
sidebar_label: themes
---

The [`themes`](./typedoc/mscode/namespaces/themes/index.md) namespace exposes three sub-namespaces for programmatic registration, inspection, switching, and icon resolution:

- `themes.color` — Workbench UI colors (`MSCodeUIColors`) + Mono Editor syntax `tokenColors`
- `themes.icon` — File & Folder Icon Themes (`IconThemeDefinition`)
- `themes.productIcon` — Workbench UI glyph icon packs (`ProductIconThemeDefinition`)

## `themes.color`

| Member | Description |
| :--- | :--- |
| `register(def)` | Registers a [`ThemeDefinition`](./typedoc/mscode/index.md#themedefinition) (`id`, `name`, `type`, `uiColors`, `tokenColors`, `editorColors?`). |
| `registerFromJson(json)` | Registers from a theme JSON string or parsed object. |
| `getActiveThemeId()` / `setTheme(id)` / `getAll()` | Read, switch, or list installed color themes. |
| `onDidChangeColorTheme(cb)` | Fires when the active color theme changes. |

## `themes.icon`

| Member | Description |
| :--- | :--- |
| `register(def)` | Registers an [`IconThemeDefinition`](./typedoc/mscode/index.md#iconthemedefinition) (`id`, `name`, `themeMap`). |
| `registerFromJson(json)` | Registers from raw VS Code-compatible file icon JSON. |
| `getActiveThemeId()` / `setTheme(id)` / `getAll()` | Read, switch, or list installed file icon themes. |
| `getFileIcon(fileName, isDirectory, isOpen?)` | Resolves a [`ResolvedIcon`](./typedoc/mscode/index.md#resolvedicon) (`{ type: 'font' \| 'image' \| 'svg' \| 'class', ... }`) for custom trees/tabs. |
| `getLanguageIcon(langId)` | Resolves an icon for a language ID. |
| `onDidChangeIconTheme(cb)` | Fires when the active file icon theme changes. |

## `themes.productIcon`

| Member | Description |
| :--- | :--- |
| `register(def)` / `registerFromJson(json)` | Registers a custom app/product icon theme (`fonts`, `iconDefinitions`). |
| `getActiveThemeId()` / `setTheme(id)` / `getAll()` | Inspect or apply product icon packs. |
| `getIcon(name)` | Resolves an IDE UI glyph by name. |
| `onDidChangeProductIconTheme(cb)` | Fires when the active product icon theme changes. |

## Authoring Guides

- [Color Theme Guide](/docs/build/color-theme)
- [File Icon Theme Guide (SVG/PNG & TTF/WOFF)](/docs/build/file-icon-theme)
- [Product Icon Theme Guide](/docs/build/product-icon-theme)
- [TypeDoc: `themes` namespace](./typedoc/mscode/namespaces/themes/index.md)
