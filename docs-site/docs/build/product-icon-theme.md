---
title: Create a Product (App) Icon Theme
sidebar_label: Product Icon Theme
---

A **Product Icon Theme** replaces Mono Studio's workbench UI icons—the Activity Bar icons, folder chevrons, Git icons, settings gear, terminal icon, and toolbar actions.

Like File Icon Themes, you do **not** need a single line of JavaScript—Mono Studio supports **SVG/PNG packs** (with automatic monochrome CSS tinting or full-color mode) as well as **TTF/WOFF2 glyph fonts**.

<Steps>
<Step title="Scaffold or create the layout">

Run `npx @monostudio/msce` and select **Product Icon Theme Extension** (`product-icon-theme`), or create:

```text
my-product-icons/
├── manifest.json
├── themes/
│   └── product-icons.json
└── icons/
    ├── files.svg
    ├── search.svg
    ├── source-control.svg
    ├── extensions.svg
    └── settings-gear.svg
```

</Step>
<Step title="Declare contributes.productIconThemes in manifest.json">

```json
{
  "id": "acme.sharp-ui-icons",
  "name": "Acme Sharp Product Icons",
  "version": "1.0.0",
  "description": "Custom workbench UI icons for Mono Studio",
  "contributes": {
    "productIconThemes": [
      {
        "id": "acme-sharp-ui",
        "label": "Acme Sharp UI Icons",
        "path": "./themes/product-icons.json"
      }
    ]
  }
}
```

</Step>
<Step title="Map semantic UI icon IDs in product-icons.json">

By default, `.svg` icons use **monochrome mask tinting** so they adapt automatically to every user Color Theme (`--ms-product-icon-fg`, accent hover states, etc.). Set `"monochrome": false` or `"colored": true` on an entry if your SVGs have intentional multi-color gradients:

```json
{
  "monochrome": true,
  "iconDefinitions": {
    "files": { "iconPath": "../icons/files.svg" },
    "search": { "iconPath": "../icons/search.svg" },
    "source-control": { "iconPath": "../icons/source-control.svg" },
    "extensions": { "iconPath": "../icons/extensions.svg" },
    "settings-gear": { "iconPath": "../icons/settings-gear.svg" },
    "terminal": "../icons/terminal.svg"
  },
  "light": {
    "settings-gear": { "iconPath": "../icons/settings-light.svg" }
  }
}
```

Notice these helpful shortcuts verified by Mono Studio's `ProductIconRegistry`:

- **String shorthand**: `"terminal": "../icons/terminal.svg"` (or an inline `<svg>...</svg>` string) works directly inside `iconDefinitions`.
- **`light` / `dark` overrides**: Overrides inside `"light": {}` or `"dark": {}` merge automatically when the active Color Theme changes.
- **Safe fallback**: Any icon ID you omit automatically falls back to Mono Studio's built-in Codicons—you don't have to redraw hundreds of icons on day one!

</Step>
<Step title="Package & activate">

```bash
npx @monostudio/msce validate
npx @monostudio/msce package
```

Install the `.msxt` archive and select your theme under **`Preferences: Product Icon Theme`**.

</Step>
</Steps>

## Common Semantic Product Icon IDs

| Icon ID | Workbench Location | Alias Fallbacks Supported |
| --- | --- | --- |
| `files` | Explorer Activity Bar icon | — |
| `search` | Search Activity Bar icon | — |
| `source-control` | Git Source Control icon | `git-branch` |
| `extensions` | Extensions Activity Bar icon | — |
| `settings-gear` | Settings action icon | `settings`, `gear` |
| `terminal` | Termis terminal icon | `terminal-linux` |
| `ellipsis` | Overflow (`...`) menu icon | `more`, `more-vertical` |
| `add`, `discard` | Create action & Undo/Discard action | `plus`, `undo` |
