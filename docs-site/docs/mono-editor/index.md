---
title: Mono Editor Overview
sidebar_label: Mono Editor Overview
---

**Mono Editor (`@monostudio/editor`)** is Mono Studio's standalone, **Monaco-free** Canvas-2D code editor engine built for 60 fps viewport-virtualized rendering on desktop browsers and mobile touchscreens.

Every visible line, squiggle, rainbow bracket, ghost-text run, inlay hint chip, gutter badge, and indent guide is painted directly onto an `<canvas>` backed by a 5-layer architecture, while IntelliSense, Diff, Breadcrumbs, Find & Replace, Snippets, and Touch Handles plug cleanly on top.

## Public Entry Points

`packages/mono-editor/package.json` exposes three entry points:

| Import Path | Entry Source | Purpose |
| --- | --- | --- |
| `@monostudio/editor` | `src/index.ts` | Core imperative API (`createMonoEditor`, `editor`, `languages`, `MonoEditor`, `MonoDiffEditor`, `TextModel`, themes, structure engine, virtual text, commands, keybindings, menus, widgets, and placement helpers) |
| `@monostudio/editor/react` | `src/react/MonoEditor.tsx` | Optional React wrapper (`<MonoEditor />` and `MonoEditorProps`; requires `react >= 18`) |
| `@monostudio/editor/preview` | `src/preview/index.ts` | Optional CSP-safe Markdown Preview (`MarkdownPreview`, AST parser, lazy `katex >= 0.16` and `mermaid >= 11` loaders) |

Full TypeDoc signatures generated directly from all three entry points live under the [Generated Type Signatures](./typedoc/index.md).

## 5-Layer Architecture

Strict directional dependency boundaries are enforced by `npm run check:arch --workspace=@monostudio/editor`:

1. **`common/`** — Pure, DOM-free core data structures & algorithms: `TextModel`, `Uri`, `Position`/`Range`/`Selection`, `DecorationsCollection`, `MarkerService`, `BracketColorizer`, ReDoS-safe regex tokenizers, `LanguageConfiguration`, Myers diff + unified patch builder, Document Structure S1–S6, Folding, Sticky Scroll, Word Wrap (`ViewLineProjection`), Multiline Ghost Text + Inlay Hints virtual layout, and pure popup placement solvers.
2. **`platform/`** — Editor services: `MonoThemeService` + 20 built-in themes + `WidgetTheme` + `PickerPalette`, `CommandsRegistry`, `CommandService`, `ContextKeyService`, `KeybindingService` (`MonoCommands`), `MenuRegistry`, `PaletteService`, `codicon` SVG registry, and `haptic`.
3. **`browser/`** — DOM/Canvas host layer: `MonoEditor`, `MonoDiffEditor`, `CanvasRenderer`, `ViewController`, `OverlayScrollbar`, `MinimapController`, `PointerController`, `InputController`, and safe DOM markdown rendering.
4. **`contrib/`** — 26 modular optional contributions registered via `registerBuiltInContributions()`: Find/Replace, Suggest, Hover, Signature Help, Color Decorator & Picker, Context Menu, Folding, Multi-Cursor, Formatting, Definition, References Peek, Rename, Code Actions, Inline Suggest (Ghost Text), Inlay Hints, Semantic Tokens, Document Highlight, Document Symbols, Links, Selection Range, Paste Edit, Quick Nav, Linked Editing, CodeLens, Mobile Accessory Quick Keys, and Breadcrumbs.
5. **`api/`** — Public Monaco-style facade (`editor`, `languages`, `createMonoEditor`) and `@monostudio/editor/react` wrapper.

## Complete Feature & Guide Map

- [Getting Started & React](./getting-started-and-react.md) — `createMonoEditor`, `editor` namespace lifecycle, `registerEditorOpener`, and `<MonoEditor />` React component
- [Editor API & Options](./editor-api-and-options.md) — Complete `IMonoEditor` methods, 30 events, `MonoEditorOptions`, gutter layout (`computeGutterLayout`), content/overlay widgets, and view zones
- [Text Model, Core Types & Editing](./text-model-and-editing.md) — `TextModel`, `IStandaloneTextModel`, `Uri`, `Position`, `Range`, `Selection`, undo stack, `EditOperations`, `lineTransforms`, `SnippetSession`, and bracket/occurrence/guide helpers
- [Markers, Diagnostics & Decorations](./markers-and-decorations.md) — `DecorationsCollection`, `MarkerService`, `MarkerSeverity`, `MarkerTag`, `DiagnosticUnderlineStyle`, Error Lens, and canvas glyph/underline properties
- [Languages, Tokenizers & LSP Providers](./languages-and-providers.md) — `languages` namespace, 50+ built-in languages, `createRegexTokensProvider`, `LanguageConfiguration`, and all 22+ LSP providers
- [Themes, Colors & Rainbow Brackets](./themes-colors-and-brackets.md) — `MonoThemeService`, 20 built-in themes, widget & picker palettes, `BracketColorizer`, and `ColorPickerWidget` / CSS color parsing
- [Diff Editor & Myers Engine](./diff-editor.md) — `MonoDiffEditor`, `createMonoDiffNavigator`, `computeDiff`, `computeLineDiff`, `buildUnifiedPatch`, hunk patches, and gutter diff hunks
- [Structure, Folding, Sticky Scroll & Virtual Text](./structure-folding-virtual-text.md) — Document Structure S1–S6, Breadcrumbs, `FoldingModel`, `ViewLineProjection`, Sticky Scroll, and `GhostTextModel` + Inlay Hint layout
- [Commands, Menus, Palette & Keybindings](./commands-menus-keybindings.md) — `CommandsRegistry`, `CommandService`, `ContextKeyService`, `evaluateWhenExpression`, `KeybindingService`, all 71 `MonoCommands`, `MenuRegistry`, `PaletteService`, `FindController`, `codicon`, and `haptic`
- [Mobile UX, Scrollbars, Minimap & Widgets](./mobile-ux-and-widgets.md) — Touch handles & quick keys, `OverlayScrollbar`, `MinimapController`, `ReferencesPeekView`, `SignatureHelpWidget`, `InlineRenameWidget`, `CodeActionLightbulbWidget`, placement math, and DOM helpers
- [Rich Markdown Preview (@monostudio/editor/preview)](./markdown-preview.md) — `MarkdownPreview`, pure GFM+math AST parser, URL sanitization, and lazy strict Mermaid + KaTeX loading

:::tip Inspect exact TypeDoc reference anytime
Every exported class, interface, type alias, function, and constant is indexed in [Generated Type Signatures](./typedoc/index.md).
:::
