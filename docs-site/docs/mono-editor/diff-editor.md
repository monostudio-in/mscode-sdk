---
title: Diff Editor & Myers Diff Engine
description: Side-by-side and responsive inline MonoDiffEditor, IDiffNavigator, Myers line/character diff, and unified git patch builders.
---

# Diff Editor & Myers Diff Engine

Mono Editor ships an interactive, responsive diff editor ([`MonoDiffEditor`](./typedoc/index/classes/MonoDiffEditor.md)) alongside a pure DOM-free Myers/LCS diff and unified-patch toolkit.

---

## Creating a Diff Editor

```ts
import { editor, createMonoDiffNavigator } from '@monostudio/editor';

const diffEditor = editor.createDiffEditor(document.getElementById('diff-host')!, {
  renderSideBySide: undefined, // auto-switches to inline below breakpoint (900px)
  renderSideBySideInlineBreakpoint: 900,
  ignoreTrimWhitespace: true,
  readOnly: false,
  originalEditable: false,
  renderIndicators: true,
  renderMarginRevertIcon: true,
  toolbar: true,
});

const originalModel = editor.createModel('const a = 1;\n', 'typescript');
const modifiedModel = editor.createModel('const a = 2;\nconst b = 3;\n', 'typescript');

diffEditor.setModel({
  original: originalModel,
  modified: modifiedModel,
});

const nav = createMonoDiffNavigator(diffEditor, { alwaysRevealFirst: true });
nav.next();
```

Factory helpers on both top-level exports and `editor.*`:

- `editor.createDiffEditor(domElement, options?)` -> [`IMonoDiffEditor`](./typedoc/index/interfaces/IMonoDiffEditor.md)
- `editor.createDiffNavigator(diffEditor, options?)` / [`createMonoDiffNavigator`](./typedoc/index/functions/createMonoDiffNavigator.md) -> [`IDiffNavigator`](./typedoc/index/interfaces/IDiffNavigator.md)
- [`onDidCreateMonoDiffEditor`](./typedoc/index/functions/onDidCreateMonoDiffEditor.md) -> [`MonoDisposable`](./typedoc/index/type-aliases/MonoDisposable.md)

---

## `IMonoDiffEditor` & `IDiffNavigator`

### `IMonoDiffEditor` Methods

[`IMonoDiffEditor`](./typedoc/index/interfaces/IMonoDiffEditor.md):

- `getId()`, `getEditorType()`, `getContainerDomNode()`
- `getOriginalEditor(): IMonoEditor`, `getModifiedEditor(): IMonoEditor`
- `setModel(model: IDiffEditorModel)` / `getModel(): IDiffEditorModel | null` ([`IDiffEditorModel`](./typedoc/index/interfaces/IDiffEditorModel.md))
- `getLineChanges(): ILineChange[] | null`
- `getDiffComputationResult(): IDiffComputationResult | null`
- `updateOptions(options: Partial<MonoDiffEditorOptions>)`
- `layout(dimension?: IDimension)` / `focus()` / `hasTextFocus()`
- `saveViewState()` / `restoreViewState(state)` ([`IDiffEditorViewState`](./typedoc/index/interfaces/IDiffEditorViewState.md))
- `goToDiff('next' | 'previous')`, `revealFirstDiff()`, `accessibleDiffViewerNext()`, `accessibleDiffViewerPrev()`
- Events: `onDidUpdateDiff(cb)` ([`DiffUpdateEvent`](./typedoc/index/type-aliases/DiffUpdateEvent.md)), `onDidChangeModel(cb)` ([`IDiffEditorModelChangedEvent`](./typedoc/index/interfaces/IDiffEditorModelChangedEvent.md)), `onDidContentSizeChange(cb)`, `onDidDispose(cb)`
- `dispose()`

### `IDiffNavigator`

[`IDiffNavigator`](./typedoc/index/interfaces/IDiffNavigator.md) configured with [`IDiffNavigatorOptions`](./typedoc/index/interfaces/IDiffNavigatorOptions.md): `canNavigate(): boolean`, `next()`, `previous()`, `dispose()`.

---

## `MonoDiffEditorOptions`

[`MonoDiffEditorOptions`](./typedoc/index/interfaces/MonoDiffEditorOptions.md) extends `Partial<MonoEditorOptions>` with diff-specific options:

| Option | Default | Description |
| :--- | :---: | :--- |
| `renderSideBySide` | auto | `true` for split panes, `false` for unified inline; `undefined` auto-switches at breakpoint |
| `renderSideBySideInlineBreakpoint` | `900` | Viewport width px below which auto mode enters inline view |
| `inlineBreakpointPx` | `900` | Back-compat alias for `renderSideBySideInlineBreakpoint` |
| `useInlineViewWhenSpaceIsLimited` | `true` | Enable responsive auto-inline switching |
| `enableSplitViewResizing` | `true` | Allow dragging split divider |
| `ignoreTrimWhitespace` | `true` | Ignore leading/trailing whitespace changes |
| `renderIndicators` | `true` | Show `+` / `-` gutter indicators |
| `originalEditable` | `false` | Allow editing the left/original pane |
| `readOnly` | `false` | Make right/modified pane read-only (`false` by default) |
| `renderOverviewRuler` | `true` | Draw overview diff ticks |
| `renderMarginRevertIcon` | `true` | Show per-hunk revert arrows |
| `maxComputationTime` | `5000` | Myers computation deadline in ms before setting `quitEarly` |
| `maxFileSize` | `50` | Max file size in MB |
| `diffAlgorithm` | `'advanced'` | `'advanced' \| 'legacy'` |
| `hideUnchangedRegions` | disabled | Collapse unchanged runs via [`IHideUnchangedRegionsOptions`](./typedoc/index/interfaces/IHideUnchangedRegionsOptions.md) |
| `experimental.showMoves` | `false` | Detect moved code blocks |
| `diffWordWrap` | `'inherit'` | `'off' \| 'on' \| 'inherit'` |
| `isInEmbeddedEditor` | `false` | Embedded compact widget hint |
| `compactMode` | `false` | Compact spacing mode |
| `toolbar` | `true` | Show touch-friendly Prev / Next / Inline header |
| `originalEditorOptions` | — | Extra `MonoEditorOptions` applied only to the original editor |
| `modifiedEditorOptions` | — | Extra `MonoEditorOptions` applied only to the modified editor |

---

## Pure Myers Diff & Unified Patch APIs

Use these DOM-free helpers for Git integration, SCM gutter indicators, inline stage/unstage patches, or headless testing:

### Line & Character Diff

- [`computeDiff`](./typedoc/index/functions/computeDiff.md)`(originalText, modifiedText, options?: IDiffComputationOptions)` -> [`IDiffComputationResult`](./typedoc/index/interfaces/IDiffComputationResult.md) (`identical`, `quitEarly`, `changes: ILineChange[]`, `moves: IMovedText[]`, `addedCount`, `removedCount`)
- [`computeLineDiff`](./typedoc/index/functions/computeLineDiff.md)`(originalText, modifiedText)` -> [`LineDiffResult`](./typedoc/index/interfaces/LineDiffResult.md) (`hunks: DiffChangeHunk[]`, `inlineRows: InlineDiffRow[]`, `sideBySideRows: SideBySideDiffRow[]`, `addedCount`, `removedCount`)

Key diff types: [`IDiffComputationOptions`](./typedoc/index/interfaces/IDiffComputationOptions.md), [`ILineChange`](./typedoc/index/interfaces/ILineChange.md), [`ICharChange`](./typedoc/index/interfaces/ICharChange.md), [`IMovedText`](./typedoc/index/interfaces/IMovedText.md), [`DiffChangeHunk`](./typedoc/index/interfaces/DiffChangeHunk.md), [`DiffHunk`](./typedoc/index/type-aliases/DiffHunk.md), [`InlineDiffRow`](./typedoc/index/interfaces/InlineDiffRow.md), [`DiffInlineRow`](./typedoc/index/type-aliases/DiffInlineRow.md), [`SideBySideDiffRow`](./typedoc/index/interfaces/SideBySideDiffRow.md), [`DiffSideBySideRow`](./typedoc/index/type-aliases/DiffSideBySideRow.md), [`DiffRowKind`](./typedoc/index/type-aliases/DiffRowKind.md).

### Unified Git Patches & Gutter Hunks

- [`computeGutterDiffHunks`](./typedoc/index/functions/computeGutterDiffHunks.md)`(originalText, modifiedText)` -> [`IGutterDiffHunk`](./typedoc/index/interfaces/IGutterDiffHunk.md)[] (`kind`: [`DiffHunkKind`](./typedoc/index/type-aliases/DiffHunkKind.md), 1-based ranges, `anchorLineNumber`, `deleteEdge`, `originalLines`, `modifiedLines`)
- [`buildUnifiedPatch`](./typedoc/index/functions/buildUnifiedPatch.md)`(relPath, originalText, targetText, contextLines = 3)` -> standard `git apply`-compatible patch string
- [`buildHunkPatch`](./typedoc/index/functions/buildHunkPatch.md)`(relPath, originalText, modifiedText, hunk)` -> patch for a single hunk (stage/revert single hunk)
- [`buildSelectedLinesPatch`](./typedoc/index/functions/buildSelectedLinesPatch.md)`(relPath, originalText, modifiedText, selectedModifiedRange, selectedOriginalRange?)` -> stage/revert partial selected lines within a hunk
- [`normalizeGitRelPath`](./typedoc/index/functions/normalizeGitRelPath.md)`(cwd, filePath)` -> normalized POSIX path relative to repo root
