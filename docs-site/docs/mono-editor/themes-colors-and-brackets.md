---
title: Themes, Colors & Rainbow Brackets
description: 20 built-in themes, MonoThemeService, VS Code color conversion, widget/picker palettes, 5-level rainbow brackets, and inline color decorators.
---

# Themes, Colors & Rainbow Brackets

Mono Editor unifies canvas editor colors, syntax token palettes, floating widget surfaces, symbol-kind icon colors, rainbow bracket pairs, and inline CSS/RGB/HSL color swatches under one reactive theme system.

---

## Theme Registry (`MonoThemeService` & `monoThemeService`)

The singleton [`monoThemeService`](./typedoc/index/variables/monoThemeService.md) (instance of [`MonoThemeService`](./typedoc/index/classes/MonoThemeService.md)) mirrors `monaco.editor.defineTheme` / `setTheme`.

### 20 Built-in Themes

Call [`registerBuiltinThemes`](./typedoc/index/functions/registerBuiltinThemes.md) once (called automatically when creating editors) to load all 20 themes listed in [`BUILTIN_THEME_IDS`](./typedoc/index/variables/BUILTIN_THEME_IDS.md):

- Exported ID constants: [`MSCODE_DARK_ID`](./typedoc/index/variables/MSCODE_DARK_ID.md) (`'mscode-dark'`), [`MSCODE_LIGHT_ID`](./typedoc/index/variables/MSCODE_LIGHT_ID.md) (`'mscode-light'`), [`MSCODE_AMOLED_ID`](./typedoc/index/variables/MSCODE_AMOLED_ID.md) (`'mscode-amoled'`), [`SOLARIZED_DARK_ID`](./typedoc/index/variables/SOLARIZED_DARK_ID.md) (`'solarized-dark'`), [`SOLARIZED_LIGHT_ID`](./typedoc/index/variables/SOLARIZED_LIGHT_ID.md) (`'solarized-light'`), [`HC_BLACK_ID`](./typedoc/index/variables/HC_BLACK_ID.md) (`'hc-black'`).
- Additional built-in IDs in `BUILTIN_THEME_IDS`: `'one-dark-pro'`, `'dracula'`, `'github-dark'`, `'github-light'`, `'monokai-pro'`, `'nord'`, `'tokyo-night'`, `'catppuccin-mocha'`, `'catppuccin-latte'`, `'gruvbox-dark'`, `'ayu-dark'`, `'night-owl'`, `'rose-pine'`, `'material-ocean'`.

### `MonoThemeService` API

| Method | Signature | Description |
| :--- | :--- | :--- |
| `defineTheme` | `(id, data: MonoStandaloneThemeData, meta?) => void` | Register or override a theme |
| `defineFromVSCodeTheme` | `(id, def) => void` | Import a raw VS Code theme JSON object (`editorColors` + `tokenColors` with TextMate scopes) |
| `setTheme` | `(id: string) => void` | Switch active theme across all mounted editors |
| `getTheme` | `(id?: string) => MonoColorTheme \| undefined` | Fetch registered theme record |
| `getColorTheme` | `() => MonoColorTheme` | Fetch active [`MonoColorTheme`](./typedoc/index/interfaces/MonoColorTheme.md) |
| `getActiveThemeId` | `() => string` | Current theme id (`'mscode-dark'` default) |
| `listThemes` | `() => { id; label; type }[]` | List all registered themes |
| `onDidChangeColorTheme` | `(listener) => { dispose() }` | Subscribe to theme switches |
| `resolve` | `(id?: string) => ResolvedMonoEditorTheme` | Produce full canvas + widget color map |
| `toPartialEditorTheme` | `(id?: string) => Partial<MonoEditorTheme>` | Extract partial [`MonoEditorTheme`](./typedoc/index/interfaces/MonoEditorTheme.md) |

Related types: [`MonoStandaloneThemeData`](./typedoc/index/interfaces/MonoStandaloneThemeData.md), [`MonoThemeBase`](./typedoc/index/type-aliases/MonoThemeBase.md) (`'vs' | 'vs-dark' | 'hc-black'`), [`MonoThemeRule`](./typedoc/index/interfaces/MonoThemeRule.md), [`MonoEditorTheme`](./typedoc/index/interfaces/MonoEditorTheme.md), [`ResolvedMonoEditorTheme`](./typedoc/index/interfaces/ResolvedMonoEditorTheme.md), [`DEFAULT_THEME`](./typedoc/index/variables/DEFAULT_THEME.md), [`MonoTokenTheme`](./typedoc/index/type-aliases/MonoTokenTheme.md).

```ts
import { editor, monoThemeService } from '@monostudio/editor';

editor.defineTheme('midnight', {
  base: 'vs-dark',
  inherit: true,
  colors: {
    'editor.background': '#0b1020',
    'editor.foreground': '#e2e8f0',
    'editorBracketHighlight.foreground1': '#fbbf24',
  },
  tokenColors: {
    keyword: '#7dd3fc',
    string: '#86efac',
  },
});
editor.setTheme('midnight');

// Or import directly from VS Code extension theme JSON:
monoThemeService.defineFromVSCodeTheme('custom-ext-theme', vsCodeThemeJson);
```

---

## Widget & Symbol Palette Helpers

Floating widgets (Hover, Suggest, Rename, Signature Help, Find, Context Menu, Breadcrumb Picker) derive consistent colors from active VS Code color keys:

- [`resolveWidgetTheme`](./typedoc/index/functions/resolveWidgetTheme.md)`(editorTheme, rawColors?)` -> [`ResolvedWidgetTheme`](./typedoc/index/interfaces/ResolvedWidgetTheme.md)
- [`isDarkColor`](./typedoc/index/functions/isDarkColor.md)`(hex)` -> `boolean`
- [`activeWidgetThemeType`](./typedoc/index/functions/activeWidgetThemeType.md)`()` -> [`WidgetThemeType`](./typedoc/index/type-aliases/WidgetThemeType.md) (`'dark' | 'light'`)
- [`resolvePickerPalette`](./typedoc/index/functions/resolvePickerPalette.md)`(colors?, type?)` and [`getActivePickerPalette`](./typedoc/index/functions/getActivePickerPalette.md)`()` -> [`PickerPalette`](./typedoc/index/interfaces/PickerPalette.md)
- [`symbolKindIconKey`](./typedoc/index/functions/symbolKindIconKey.md)`(kind?)` & [`symbolIconColor`](./typedoc/index/functions/symbolIconColor.md)`(key, colors?, type?)` — resolves `symbolIcon.<name>Foreground` overrides

Canvas caret & swatch utilities:

- [`resolveDynamicCaretColor`](./typedoc/index/functions/resolveDynamicCaretColor.md) — matches the caret color dynamically to the token under the cursor when `dynamicCaretColor: true`
- [`softenDynamicColor`](./typedoc/index/functions/softenDynamicColor.md) — softens dynamic accent tints for comfortable contrast
- [`COLOR_SWATCH_ADVANCE`](./typedoc/index/variables/COLOR_SWATCH_ADVANCE.md) — reserved pixel advance for inline color bullets

---

## Rainbow Bracket Pair Colorization (`BracketColorizer`)

[`BracketColorizer`](./typedoc/index/classes/BracketColorizer.md) provides 5-level, string/comment-aware rainbow bracket colorization on the canvas without DOM spans.

### Options & Defaults

[`BracketPairColorizationOptions`](./typedoc/index/interfaces/BracketPairColorizationOptions.md) extends [`BracketColorizationRule`](./typedoc/index/interfaces/BracketColorizationRule.md):

| Option | Default ([`DEFAULT_BRACKET_COLORIZATION_OPTIONS`](./typedoc/index/variables/DEFAULT_BRACKET_COLORIZATION_OPTIONS.md)) | Description |
| :--- | :--- | :--- |
| `enabled` | `true` | Toggle rainbow brackets globally (disabled by default for `plaintext` and `markdown` via `languageRules`) |
| `maxLevels` | `5` | Number of cycling depth colors, clamped `1..5` via [`clampRainbowLevels`](./typedoc/index/functions/clampRainbowLevels.md) |
| `colors` | `undefined` | Custom color array (falls back to theme `rainbowBrackets`, or [`DEFAULT_RAINBOW_BRACKET_COLORS`](./typedoc/index/variables/DEFAULT_RAINBOW_BRACKET_COLORS.md)) |
| `unexpectedColor` | `undefined` | Custom unmatched closing bracket color (falls back to theme or [`DEFAULT_UNEXPECTED_BRACKET_COLOR`](./typedoc/index/variables/DEFAULT_UNEXPECTED_BRACKET_COLOR.md) `'#f14c4c'`) |
| `pairs` | [`DEFAULT_BRACKET_PAIRS`](./typedoc/index/variables/DEFAULT_BRACKET_PAIRS.md) (`() [] {}`) | Array of [`BracketPairDef`](./typedoc/index/type-aliases/BracketPairDef.md) `[open, close]` |
| `independentColorPoolPerBracketType` | `false` | Use independent depth counters per bracket shape |
| `maxLines` | `20_000` | Performance cutoff by line count |
| `maxLineLength` | `10_000` | Performance cutoff per line |
| `languageRules` | `{ plaintext: { enabled: false }, markdown: { enabled: false } }` | Per-language overrides resolved via [`resolveBracketColorizationOptions`](./typedoc/index/functions/resolveBracketColorizationOptions.md) |

Outputs [`LineBracketColor`](./typedoc/index/interfaces/LineBracketColor.md) items per line using [`LineTokensLookup`](./typedoc/index/type-aliases/LineTokensLookup.md) to skip brackets inside strings, regexps, and comments.

---

## Inline Color Decorators & Picker Widget

Mono Editor renders clickable inline color swatches before color literals (`#hex`, `rgb()/rgba()`, `hsl()/hsla()`, and 140+ [`CSS_NAMED_COLORS`](./typedoc/index/variables/CSS_NAMED_COLORS.md)) and opens [`ColorPickerWidget`](./typedoc/index/classes/ColorPickerWidget.md) when clicked or hovered (controlled by `colorDecorators` and `colorDecoratorsOpenOnHover`).

### Rule-Driven Detection & Context Filtering

[`DEFAULT_COLOR_DECORATOR_RULES`](./typedoc/index/variables/DEFAULT_COLOR_DECORATOR_RULES.md) avoids false positives (like English words `'red'` or `'blue'` inside JS strings or comments) while enabling embedded scopes inside HTML (`<style>`, `style="..."`, SVG attributes `fill`/`stroke`/`color`/`bgcolor`, `<script>` strings) and CSS/styled tagged template literals.

- [`detectLineColors`](./typedoc/index/functions/detectLineColors.md) -> [`ColorMatch`](./typedoc/index/interfaces/ColorMatch.md)[]
- [`detectLineEmbeddedScope`](./typedoc/index/functions/detectLineEmbeddedScope.md) -> [`EmbeddedColorScope`](./typedoc/index/type-aliases/EmbeddedColorScope.md) (`'root' | 'htmlStyleTag' | 'htmlScriptTag' | 'htmlStyleAttr' | 'cssTemplateLiteral' | 'htmlTemplateLiteral'`)
- [`parseColorLiteral`](./typedoc/index/functions/parseColorLiteral.md)`(text)` -> `{ rgba: RgbaColor; format: ColorFormat } | null`
- [`formatColorPresentation`](./typedoc/index/functions/formatColorPresentation.md)`(rgba, format, opts?)`
- Widget & types: [`ColorPickerWidget`](./typedoc/index/classes/ColorPickerWidget.md), [`ColorPickerHandlers`](./typedoc/index/interfaces/ColorPickerHandlers.md), [`ColorDecoratorRules`](./typedoc/index/interfaces/ColorDecoratorRules.md), [`ColorScopeRule`](./typedoc/index/interfaces/ColorScopeRule.md), [`ColorRuleContext`](./typedoc/index/interfaces/ColorRuleContext.md), [`ColorFormatOptions`](./typedoc/index/interfaces/ColorFormatOptions.md), [`RgbaColor`](./typedoc/index/interfaces/RgbaColor.md), [`ColorFormat`](./typedoc/index/type-aliases/ColorFormat.md), [`ColorContextMode`](./typedoc/index/type-aliases/ColorContextMode.md).
