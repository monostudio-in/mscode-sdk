---
title: Markers & Decorations
description: Diagnostics (MarkerService, MarkerSeverity, MarkerTag), Error Lens, underline styles, deltaDecorations, and canvas gutter/inline decorations.
---

# Markers & Decorations

Mono Editor splits visual annotations into two complementary systems, both rendered directly on the high-DPI canvas with zero per-line DOM overhead:

1. **Diagnostics / Markers** ([`MarkerService`](./typedoc/index/classes/MarkerService.md)): severity-ranked underlines, Error Lens inline messages, overview ruler ticks, and hover popups managed by owner id (`'typescript'`, `'eslint'`, an LSP server id, etc.).
2. **Delta Decorations** ([`DecorationsCollection`](./typedoc/index/classes/DecorationsCollection.md) / [`IEditorDecorationsCollection`](./typedoc/index/interfaces/IEditorDecorationsCollection.md)): arbitrary range/whole-line highlights, gutter dots/badges, diff bars, trailing Git Blame annotations, and underlines.

---

## Diagnostics (`editor.setModelMarkers` & `MarkerService`)

### Setting, Reading, and Watching Markers

```ts
import { editor, MarkerSeverity, MarkerTag } from '@monostudio/editor';

const model = instance.getModel();

// Replace all markers owned by 'ts-lsp' on `model`
editor.setModelMarkers(model, 'ts-lsp', [
  {
    severity: MarkerSeverity.Error,
    message: "Property 'foo' does not exist on type 'User'.",
    startLineNumber: 12,
    startColumn: 8,
    endLineNumber: 12,
    endColumn: 11,
    source: 'ts',
    code: '2339',
  },
  {
    severity: MarkerSeverity.Hint,
    message: "'unusedVar' is declared but its value is never read.",
    startLineNumber: 4,
    startColumn: 7,
    endLineNumber: 4,
    endColumn: 16,
    tags: [MarkerTag.Unnecessary],
  },
]);

// Query markers across models or filter by owner / resource / max count
const allMarkers = editor.getModelMarkers({ owner: 'ts-lsp', resource: model.uri, take: 100 });

// Subscribe to marker updates globally
const sub = editor.onDidChangeMarkers((uris) => {
  console.log('Markers updated for:', uris.map((u) => u.toString()));
});

// Clear markers for one owner
editor.setModelMarkers(model, 'ts-lsp', []);
```

### `MarkerSeverity`

Values match Monaco (`MarkerSeverity`):

| Constant | Numeric Value | Visual Role |
| :--- | :---: | :--- |
| `MarkerSeverity.Hint` | `1` | Subtle hint underline / dimmed if tagged `Unnecessary` |
| `MarkerSeverity.Info` | `2` | Information underline & overview tick |
| `MarkerSeverity.Warning` | `4` | Warning underline, minimap & overview tick |
| `MarkerSeverity.Error` | `8` | Error underline, minimap & overview tick |

Full reference: [`MarkerSeverity`](./typedoc/index/variables/MarkerSeverity.md).

### `MarkerTag`

| Constant | Numeric Value | Canvas Rendering Effect |
| :--- | :---: | :--- |
| `MarkerTag.Unnecessary` | `1` | Dims the range text (controlled by `showUnused`, default `true`) |
| `MarkerTag.Deprecated` | `2` | Draws a strikethrough across the range |

Full reference: [`MarkerTag`](./typedoc/index/variables/MarkerTag.md).

### `IMarkerData` and `IMarker`

[`IMarkerData`](./typedoc/index/interfaces/IMarkerData.md) fields:

| Field | Type | Description |
| :--- | :--- | :--- |
| `severity` | [`MarkerSeverity`](./typedoc/index/type-aliases/MarkerSeverity.md) | `1 \| 2 \| 4 \| 8` |
| `message` | `string` | Diagnostic message |
| `startLineNumber` | `number` | 1-based start line |
| `startColumn` | `number` | 1-based start column |
| `endLineNumber` | `number` | 1-based end line |
| `endColumn` | `number` | 1-based exclusive end column |
| `source?` | `string` | Diagnostic source (e.g. `'eslint'`, `'typescript'`) |
| `code?` | `string \| { value: string; target?: string }` | Diagnostic code / docs URL |
| `tags?` | `MarkerTag[]` | `[MarkerTag.Unnecessary]`, `[MarkerTag.Deprecated]` |
| `relatedInformation?` | `unknown[]` | Related diagnostic locations |
| `rawLspDiagnostic?` | `unknown` | Preserved raw LSP `Diagnostic` payload for lossless `textDocument/codeAction` forwarding |

[`IMarker`](./typedoc/index/interfaces/IMarker.md) extends `IMarkerData` with `owner: string` and optional `resource?: Uri | string`.

### `MarkerService` Methods

[`MarkerService`](./typedoc/index/classes/MarkerService.md) is the underlying per-model store (`markerService.setModelMarkers(owner, markers)`, `getModelMarkers({ owner?, take? })`, `clear(owner?)`, `toRenderItems()`).

---

## Diagnostic Underline Styles, Popups & Error Lens

Configure diagnostic presentation via `MonoEditorOptions`:

```ts
editor.updateOptions({
  diagnostics: {
    popup: 'hover', // 'hover' | 'click' | 'off'
    underlineStyle: 'squiggle-xs',
  },
  errorLens: {
    enabled: true,
    maxLength: 140,
  },
  showUnused: true,
});
```

### `DiagnosticUnderlineStyle`

| Value | Style |
| :--- | :--- |
| `'squiggle-xs'` | Extra-fine wavy squiggle (sleek default for high-DPI screens) |
| `'squiggle-sm'` | Compact wavy squiggle |
| `'squiggle'` | Standard Monaco-weight wavy squiggle |
| `'solid'` | Solid thin underline |
| `'double'` | Double thin underline |
| `'dashed'` | Dashed underline |
| `'highlight'` | Soft tinted background highlight instead of a bottom line |

See [`DiagnosticUnderlineStyle`](./typedoc/index/type-aliases/DiagnosticUnderlineStyle.md) and [`MonoErrorLensOptions`](./typedoc/index/interfaces/MonoErrorLensOptions.md).

---

## Decorations (`deltaDecorations` & `createDecorationsCollection`)

Use `editor.deltaDecorations(oldIds, newDecorations)` or the stateful collection returned by `editor.createDecorationsCollection(initial?)` (`set`, `append`, `clear`, `getRange`, `getRanges`, `has`, `length`).

```ts
import { Range, TrackedRangeStickiness } from '@monostudio/editor';

// Stateful collection (recommended)
const breakpoints = instance.createDecorationsCollection([
  {
    range: new Range(15, 1, 15, 1),
    options: {
      isWholeLine: true,
      glyphMarginColor: '#e51400',
      glyphMarginSymbol: '●',
      glyphMarginHoverMessage: { value: 'Breakpoint on line 15' },
      stickiness: TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
    },
  },
]);

// Trailing Git Blame annotation
const blameIds = instance.deltaDecorations([], [
  {
    range: new Range(8, 1, 8, 1),
    options: {
      monoAfterText: '  •  Jane Doe, 2 hours ago — feat: canvas virtual lines',
      monoAfterColor: 'rgba(148, 163, 184, 0.55)',
    },
  },
]);
```

### `IModelDecorationOptions`

[`IModelDecorationOptions`](./typedoc/index/interfaces/IModelDecorationOptions.md) supports both standard Monaco properties and fast Mono canvas properties:

| Property | Type | Description |
| :--- | :--- | :--- |
| `className` | `string \| null` | CSS / heuristic class name |
| `inlineClassName` | `string \| null` | Inline span class / underline heuristic |
| `isWholeLine` | `boolean` | Paint across full viewport row width |
| `hoverMessage` | `string \| { value: string } \| Array<{ value: string }>` | Content hover tooltip |
| `glyphMarginHoverMessage` | `string \| { value: string } \| Array<{ value: string }>` | Glyph margin tooltip |
| `overviewRuler` | `{ color: string; position?: number } \| null` | Overview scrollbar tick |
| `minimap` | `{ color: string; position?: number } \| null` | Minimap tick |
| `glyphMarginClassName` | `string \| null` | Glyph margin CSS/heuristic class |
| `glyphMarginColor` | `string` | **Mono canvas:** direct dot/badge color in glyph margin |
| `glyphMarginSymbol` | `string` | **Mono canvas:** single char/icon in glyph margin (e.g. `'●'`, `'◆'`, `'▸'`) |
| `linesDecorationsClassName` | `string \| null` | Gutter line decoration class |
| `linesDecorationsKind` | `'added' \| 'modified' \| 'deleted'` | **Mono canvas:** semantic SCM gutter diff bar |
| `linesDecorationsColor` | `string` | **Mono canvas:** custom gutter bar color |
| `stickiness` | [`TrackedRangeStickiness`](./typedoc/index/type-aliases/TrackedRangeStickiness.md) | How edits at range edges affect range bounds |
| `zIndex` | `number` | Paint stacking priority |
| `monoUnderline` | `'none' \| 'squiggle' \| 'solid' \| 'dots'` | **Mono canvas:** explicit underline style |
| `monoUnderlineColor` | `string` | **Mono canvas:** explicit underline color |
| `monoBackgroundColor` | `string` | **Mono canvas:** explicit background highlight color |
| `monoAfterText` | `string` | **Mono canvas:** trailing inline text rendered after end-of-line (e.g. Git Blame) |
| `monoAfterColor` | `string` | **Mono canvas:** color for `monoAfterText` |

### `TrackedRangeStickiness`

| Member | Value | Behavior |
| :--- | :---: | :--- |
| `AlwaysGrowsWhenTypingAtEdges` | `0` | Typing at start or end expands the decoration |
| `NeverGrowsWhenTypingAtEdges` | `1` | Typing at edges shifts rather than grows (best for breakpoints) |
| `GrowsOnlyWhenTypingBefore` | `2` | Expands only when typing at `startColumn` |
| `GrowsOnlyWhenTypingAfter` | `3` | Expands only when typing at `endColumn` |

See [`TrackedRangeStickiness`](./typedoc/index/variables/TrackedRangeStickiness.md), [`IModelDeltaDecoration`](./typedoc/index/interfaces/IModelDeltaDecoration.md), and [`DecorationsCollection`](./typedoc/index/classes/DecorationsCollection.md).
