---
title: Text Model, Core Types & Editing
sidebar_label: Text Model & Editing
---

Mono Editor's document layer is completely DOM-free so models, URIs, cursors, diffing, snippets, and line edits run identically in browsers, Web Workers, and Node.js tests.

## `TextModel` & `IStandaloneTextModel`

[`TextModel`](./typedoc/index/classes/TextModel.md) stores lines, manages version IDs, runs incremental search (`findMatches`, `findNextMatch`, `findPreviousMatch`), groups edits on its undo/redo stack, and fires typed change listeners.

Create standalone models via `editor.createModel()` (returning [`IStandaloneTextModel`](./typedoc/index/interfaces/IStandaloneTextModel.md)) or instantiate `new TextModel(value, languageId)` directly:

```ts
import { editor, Position, Range, Uri } from '@monostudio/editor';

const model = editor.createModel(
  'const count = 1;\nconsole.log(count);\n',
  'typescript',
  Uri.file('/app/counter.ts'),
);

model.applyEdits([
  {
    range: new Range(1, 15, 1, 16),
    text: '42',
    forceMoveMarkers: true,
  },
]);

console.log(model.getLineCount(), model.getVersionId(), model.getValue());
```

### Model Methods & Properties

| Method / Property | Description |
| --- | --- |
| `uri` / `uriString` | Parsed [`Uri`](./typedoc/index/classes/Uri.md) and serialized string key. |
| `getValue()` / `setValue(v)` / `getValueInRange(range)` | Read/replace entire buffer or extract substring for `range`. |
| `getLinesContent()` / `getLineContent(ln)` / `getLineCount()` / `getLineLength(ln)` | 1-based line content inspection (`1 <= ln <= lineCount`). |
| `getLineMinColumn(ln)` / `getLineMaxColumn(ln)` | Valid 1-based column bounds on line `ln`. |
| `getLineFirstNonWhitespaceColumn(ln)` / `getLineLastNonWhitespaceColumn(ln)` | First/last non-whitespace 1-based columns (or `0` on blank lines). |
| `getFullModelRange()` | `Range` spanning `(1, 1)` to `(lastLine, maxColumn)`. |
| `getOffsetAt(pos)` / `getPositionAt(offset)` | Convert between 0-based UTF-16 character offsets and `{ lineNumber, column }`. |
| `validatePosition(pos)` / `validateRange(range)` / `modifyPosition(pos, offset)` | Clamps coordinates safely within document bounds. |
| `getWordAtPosition(pos)` / `getWordUntilPosition(pos)` | Returns [`IWordAtPosition`](./typedoc/index/interfaces/IWordAtPosition.md) (`{ word, startColumn, endColumn }`) or `null`. |
| `findMatches(searchString, searchOnlyEditableRange, isRegex, matchCase, wordSeparators, captureMatches, limitResultCount?)` | Document-wide or range-scoped literal/regex search. |
| `findNextMatch(...)` / `findPreviousMatch(...)` | Incremental cursor-relative single match search. |
| `getEOL()` / `setEOL(eol)` | Read or normalize between `'\n'` (`EndOfLineSequence.LF`) and `'\r\n'` (`EndOfLineSequence.CRLF`). |
| `getOptions()` / `updateOptions(opts)` / `detectIndentation(defaultInsertSpaces, defaultTabSize)` | Inspect/update [`ITextModelResolvedOptions`](./typedoc/index/interfaces/ITextModelResolvedOptions.md) (`tabSize`, `insertSpaces`, `indentSize`, `trimAutoWhitespace`). |
| `applyEdits(ops)` / `pushEditOperations(before, ops, cursorComputer?)` / `pushStackElement()` | Atomic multi-range edits (`IIdentifiedSingleEditOperation[]`) & explicit undo grouping boundaries. |
| `deltaDecorations(oldIds, newDecs)` / `getDecorationsInRange(range)` / `getAllDecorations()` | Model-attached decorations on `IStandaloneTextModel`. |
| `getLanguageId()` / `setLanguage(languageId)` / `isAttachedToEditor()` / `isDisposed()` / `dispose()` | Language binding and lifecycle management. |
| `onDidChangeContent` / `onDidChangeLanguage` / `onDidChangeOptions` / `onDidChangeDecorations` / `onWillDispose` | Per-model subscribable events returning `MonoDisposable`. |

Note `editor.setModelLanguage(model, languageId)` also updates any live editors displaying `model` and notifies `editor.onDidChangeModelLanguage`.

---

## Geometry, URI & Core Enum Constants

- **[`Position`](./typedoc/index/classes/Position.md)**: Immutable `(lineNumber, column)` class with `with`, `delta`, `equals`, `isBefore`, `isBeforeOrEqual`, `clone`, `compare`, and `lift` helpers (1-based indices).
- **[`Range`](./typedoc/index/classes/Range.md)**: Immutable 4-coordinate range (`startLineNumber`, `startColumn`, `endLineNumber`, `endColumn`) with `isEmpty`, `containsPosition`, `containsRange`, `strictContainsRange`, `plusRange`, `intersectRanges`, `equalsRange`, `collapseToStart`, `collapseToEnd`, `getStartPosition`, `getEndPosition`, `fromPositions`, and `lift`.
- **[`Selection`](./typedoc/index/classes/Selection.md)**: Extends `Range` with `selectionStartLineNumber`, `selectionStartColumn`, `positionLineNumber`, `positionColumn`, `getDirection()` ([`SelectionDirection`](./typedoc/index/type-aliases/SelectionDirection.md): `LTR: 0`, `RTL: 1`), `setStartPosition`, `setEndPosition`, and `createWithDirection`.
- **[`Uri`](./typedoc/index/classes/Uri.md)**: Monaco/VS Code compatible URI implementation (`scheme`, `authority`, `path`, `query`, `fragment`, `fsPath`, `Uri.parse`, `Uri.file`, `Uri.from(UriComponents)`, `Uri.isUri`, `.with(...)`, `.toString(skipEncoding?)`, `.toJSON()`).
- **Enums**: [`EndOfLineSequence`](./typedoc/index/variables/EndOfLineSequence.md), [`SelectionDirection`](./typedoc/index/variables/SelectionDirection.md), [`ScrollType`](./typedoc/index/variables/ScrollType.md), [`MouseTargetType`](./typedoc/index/variables/MouseTargetType.md), [`TrackedRangeStickiness`](./typedoc/index/variables/TrackedRangeStickiness.md), [`IndentAction`](./typedoc/index/variables/IndentAction.md), [`CompletionTriggerKind`](./typedoc/index/variables/CompletionTriggerKind.md), [`ContentWidgetPositionPreference`](./typedoc/index/variables/ContentWidgetPositionPreference.md), [`OverlayWidgetPositionPreference`](./typedoc/index/variables/OverlayWidgetPositionPreference.md).

---

## Line & Edit Operations Helpers

Pure functions exported directly from `@monostudio/editor` back built-in actions and work standalone on any `TextModel` + `SelectionState`:

### Block & Line Editing (`EditOperations.ts`)

- [`toggleLineComment`](./typedoc/index/functions/toggleLineComment.md) — Toggles `lineComment` using active `LanguageConfiguration` across all selected lines.
- [`toggleBlockComment`](./typedoc/index/functions/toggleBlockComment.md) — Wraps/unwraps `blockComment` delimiters around selection.
- [`moveLines`](./typedoc/index/functions/moveLines.md) — Moves selected lines up or down, preserving relative cursor offsets.
- [`duplicateLines`](./typedoc/index/functions/duplicateLines.md) — Copies selected lines above or below.
- [`deleteLines`](./typedoc/index/functions/deleteLines.md) — Deletes all lines touched by current selections.
- [`insertLine`](./typedoc/index/functions/insertLine.md) — Inserts blank line above/below cursor with language indentation.

### Line Transforms (`lineTransforms.ts`)

- [`joinLines`](./typedoc/index/functions/joinLines.md) — Joins selected lines with smart single-space separation.
- [`sortLines`](./typedoc/index/functions/sortLines.md) — Sorts selected lines ascending or descending.
- [`deleteDuplicateLines`](./typedoc/index/functions/deleteDuplicateLines.md) — Removes duplicate lines within selection or document.
- [`transposeCharacters`](./typedoc/index/functions/transposeCharacters.md) — Swaps characters on either side of each caret.
- [`transformCase`](./typedoc/index/functions/transformCase.md) — Transforms selection to `'upper'`, `'lower'`, or `'title'` case.
- [`trimTrailingWhitespace`](./typedoc/index/functions/trimTrailingWhitespace.md) — Strips trailing spaces/tabs across document or selection.
- [`convertIndentation`](./typedoc/index/functions/convertIndentation.md) — Converts leading tabs ↔ spaces using current `tabSize`.

---

## Snippets & Code Features

### Snippet Engine (`SnippetSession`)

[`SnippetSession`](./typedoc/index/classes/SnippetSession.md), [`parseSnippet`](./typedoc/index/functions/parseSnippet.md), and [`hasSnippetSyntax`](./typedoc/index/functions/hasSnippetSyntax.md) implement VS Code / TextMate snippet tabstops (`$1`, `$0`), default placeholders (`${1:name}`), choice lists (`${1|a,b,c|}`), and variables (`$TM_FILENAME`, `$CURRENT_YEAR`, etc.):

- [`ParsedSnippet`](./typedoc/index/interfaces/ParsedSnippet.md) returns expanded plain text + sorted tabstop ranges ready for incremental insertion.
- `SnippetSession` tracks active tabstop groups as you type, advancing forward/backward on `Tab` / `Shift+Tab` and clearing on `Escape` or outside edits.

### Code Feature Helpers (`CodeFeatures.ts`)

- [`findMatchingBracket`](./typedoc/index/functions/findMatchingBracket.md) → returns [`BracketMatchPair`](./typedoc/index/interfaces/BracketMatchPair.md) around cursor.
- [`findVisibleOccurrences`](./typedoc/index/functions/findVisibleOccurrences.md) → returns [`OccurrenceHighlight[]`](./typedoc/index/interfaces/OccurrenceHighlight.md) for matching symbols inside visible lines.
- [`computeIndentGuides`](./typedoc/index/functions/computeIndentGuides.md) → returns [`IndentGuideInfo[]`](./typedoc/index/interfaces/IndentGuideInfo.md) (including active-scope highlight state) for canvas painting.
