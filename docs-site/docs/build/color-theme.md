---
title: Create a Color Theme Extension
sidebar_label: Color Theme
---

Color themes style **both** the Mono Studio workbench (background, activity bar, sidebar, tabs, borders, status bar) and **Mono Editor syntax highlighting** (`tokenColors`). You do **not** need any JavaScript or TypeScript code.

<Steps>
<Step title="Scaffold with MSCE">

```bash
npx @monostudio/msce
```

Select **Color Theme Extension** (`color-theme`). Notice a pure theme project omits `"main"`, `"source"`, and `"activates"` from `manifest.json`.

</Step>
<Step title="Register your theme in manifest.json">

Point `contributes.themes` to one or more JSON theme files:

```json
{
  "id": "acme.midnight-theme",
  "name": "Acme Midnight Theme",
  "version": "1.0.0",
  "description": "Balanced dark color theme for Mono Studio",
  "contributes": {
    "themes": [
      {
        "id": "acme-midnight",
        "label": "Acme Midnight",
        "uiTheme": "vs-dark",
        "path": "./themes/midnight.json"
      }
    ]
  }
}
```

Use `"uiTheme": "vs"` for light themes, `"vs-dark"` for dark themes, or `"hc-black"` for high contrast.

</Step>
<Step title="Define UI colors and TextMate tokenColors">

Create `themes/midnight.json`. Partial `uiColors` are allowed—any omitted token falls back gracefully to defaults:

```json
{
  "id": "acme-midnight",
  "name": "Acme Midnight",
  "type": "dark",
  "uiColors": {
    "ms-bg-main": "#0d1117",
    "ms-bg-side": "#090c10",
    "ms-bg-activity": "rgba(13, 17, 23, 0.55)",
    "ms-bg-surface": "#161b22",
    "ms-tab-active-bg": "#0d1117",
    "ms-tab-inactive-bg": "#090c10",
    "ms-tab-active-border-top": "2px solid #58a6ff",
    "ms-text-main": "#e6edf3",
    "ms-text-side": "#c9d1d9",
    "ms-text-faded": "#8b949e",
    "ms-accent": "#58a6ff",
    "ms-border-light": "#30363d",
    "ms-border-dark": "#21262d"
  },
  "tokenColors": [
    {
      "scope": ["comment", "punctuation.definition.comment"],
      "settings": { "foreground": "#8b949e", "fontStyle": "italic" }
    },
    {
      "scope": ["keyword", "storage.type", "storage.modifier"],
      "settings": { "foreground": "#ff7b72" }
    },
    {
      "scope": ["string", "constant.other.symbol"],
      "settings": { "foreground": "#a5d6ff" }
    },
    {
      "scope": ["entity.name.function", "support.function"],
      "settings": { "foreground": "#d2a8ff" }
    },
    {
      "scope": ["variable", "entity.name.type"],
      "settings": { "foreground": "#ffa657" }
    }
  ]
}
```

</Step>
<Step title="Validate and test live">

```bash
npx @monostudio/msce validate
npx @monostudio/msce package
```

Install the generated `.msxt` via **Extensions → Install from MSXT...**, then press `Ctrl+Shift+P` and run **`Preferences: Color Theme`** → select **Acme Midnight**.

</Step>
</Steps>

## All `--ms-*` UI Color Variables

| Token | Controls |
| --- | --- |
| `ms-bg-main`, `ms-bg-side`, `ms-bg-surface` | Editor pane, Sidebar panel, and elevated controls/chips |
| `ms-bg-activity`, `ms-activity-hover` | Activity Bar surface background (supports `rgba(...)` / `#hex`) and hover state |
| `ms-sidebar-section-header-bg` | Sidebar collapsible section headers |
| `ms-tab-active-bg`, `ms-tab-inactive-bg`, `ms-tab-active-border-top` | Active/inactive editor tabs and optional active top border shorthand |
| `ms-text-main`, `ms-text-side`, `ms-text-activity`, `ms-text-faded`, `ms-text-bright` | Primary, sidebar, activity bar, muted, and high-contrast text |
| `ms-border-light`, `ms-border-dark`, `ms-menu-border`, `ms-separator` | Pane dividers, context menu borders, and separators |
| `ms-topbar-border-bottom`, `ms-breadcrumb-border-bottom` | Optional bottom borders on top bar and breadcrumb bar |
| `ms-accent`, `ms-icon-hover-bg`, `ms-menu-hover-bg`, `ms-shadow` | Primary accent, hover highlights, and menu shadows |
| `ms-settings-*`, `ms-input-*`, `ms-code-bg`, `ms-code-fg` | Settings screen typography, text inputs, and inline code chips |
| `ms-statusbar-bar-bg`, `ms-statusbar-bar-fg`, `ms-statusbar-item-hover-bg` | In-app bottom Status Bar colors |
| `ms-statusbar-error-fg`, `ms-statusbar-warning-fg`, `ms-statusbar-lsp-brace-fg` | Error counter, warning counter, and `{TS}` LSP brace highlight |
| `ms-statusbar-bg`, `ms-statusbar-text`, `ms-product-icon-fg` | Android system bar match & default monochrome product icon color |

For programmatical registration (rare), see [Themes API](/docs/api/themes).
