---
title: Structure, Folding, Word Wrap & Virtual Text
description: Document Structure Engine S1-S6, Breadcrumbs, FoldingModel, ViewLineProjection, Sticky Scroll, Multiline Ghost Text, and Inlay Hints layout.
---

# Structure, Folding, Word Wrap & Virtual Text

Mono Editor shares a unified, DOM-free document structure and virtual layout layer across Folding, Outlines, Breadcrumbs, Sticky Scroll, Word Wrap, Inlay Hints, and Multiline Ghost Text.

---

## Document Structure Engine (S1–S6)

[`DocumentStructureService`](./typedoc/index/classes/DocumentStructureService.md) implements [`IDocumentStructure`](./typedoc/index/interfaces/IDocumentStructure.md) with version-keyed caching over `TextModel`, producing folding ranges, `DocumentSymbol` outlines, and nested scope chains from one parse pass (or external LSP `setExternalSymbols`).

### Engines (`StructureEngineKind`)

[`StructureEngineKind`](./typedoc/index/type-aliases/StructureEngineKind.md) dispatches across five structural engines:

| Engine | Builder Function | Best For |
| :--- | :--- | :--- |
| `'brackets'` | [`buildBracketNodes`](./typedoc/index/functions/buildBracketNodes.md) | JS/TS, Java, C/C++, Rust, Go, JSON, CSS |
| `'offside'` | [`buildOffsideNodes`](./typedoc/index/functions/buildOffsideNodes.md) | Python, YAML, indentation-scoped syntax |
| `'tags'` | [`buildTagNodes`](./typedoc/index/functions/buildTagNodes.md) | HTML, XML, Vue, Svelte, Astro (with [`DEFAULT_HTML_VOID_TAGS`](./typedoc/index/variables/DEFAULT_HTML_VOID_TAGS.md) & [`DEFAULT_OPTIONAL_END_TAGS`](./typedoc/index/variables/DEFAULT_OPTIONAL_END_TAGS.md)) |
| `'headings'` | [`buildHeadingNodes`](./typedoc/index/functions/buildHeadingNodes.md) | Markdown / heading hierarchies |
| `'keywords'` | [`buildKeywordNodes`](./typedoc/index/functions/buildKeywordNodes.md) | Lua, Ruby, Elixir, Shell `do`/`end`, `if`/`fi` blocks |

### Tree, Scopes, Scanning & Guards

- [`buildStructureTree`](./typedoc/index/functions/buildStructureTree.md) -> [`StructureTree`](./typedoc/index/interfaces/StructureTree.md) (configured via [`StructureBuildOptions`](./typedoc/index/interfaces/StructureBuildOptions.md), [`StructureLanguageRules`](./typedoc/index/interfaces/StructureLanguageRules.md), [`StructureKeywordPair`](./typedoc/index/interfaces/StructureKeywordPair.md), [`StructureNodeDraft`](./typedoc/index/interfaces/StructureNodeDraft.md))
- [`buildSymbolsFromTree`](./typedoc/index/functions/buildSymbolsFromTree.md) -> [`DocumentSymbol`](./typedoc/index/interfaces/DocumentSymbol.md)[]
- [`structureTreeToFoldingRanges`](./typedoc/index/functions/structureTreeToFoldingRanges.md) -> [`FoldingRange`](./typedoc/index/interfaces/FoldingRange.md)[]
- [`queryScopeAt`](./typedoc/index/functions/queryScopeAt.md)`(tree, line, column?)` -> [`StructureScopeItem`](./typedoc/index/interfaces/StructureScopeItem.md)[]
- [`scanDocumentBrackets`](./typedoc/index/functions/scanDocumentBrackets.md)`(model, options?: BracketScanOptions)` -> [`BracketScanResult`](./typedoc/index/interfaces/BracketScanResult.md) of [`ScannedBracket`](./typedoc/index/interfaces/ScannedBracket.md) (skips strings/comments via [`isColumnIgnoredByTokens`](./typedoc/index/functions/isColumnIgnoredByTokens.md) & [`LineTokensProvider`](./typedoc/index/type-aliases/LineTokensProvider.md))
- Safety limits & kinds: [`StructureKind`](./typedoc/index/variables/StructureKind.md), [`BracketScanOptions`](./typedoc/index/interfaces/BracketScanOptions.md), [`DEFAULT_STRUCTURE_MAX_LINES`](./typedoc/index/variables/DEFAULT_STRUCTURE_MAX_LINES.md), [`DEFAULT_STRUCTURE_MAX_LINE_LENGTH`](./typedoc/index/variables/DEFAULT_STRUCTURE_MAX_LINE_LENGTH.md)

---

## Breadcrumbs (`IBreadcrumbsModel`)

Obtain a mounted editor's breadcrumbs controller via `editor.getBreadcrumbsModel()` (`IBreadcrumbsModel`).

- Model & Snapshot: [`IBreadcrumbsModel`](./typedoc/index/interfaces/IBreadcrumbsModel.md), [`IBreadcrumbsSnapshot`](./typedoc/index/interfaces/IBreadcrumbsSnapshot.md), [`IBreadcrumbItem`](./typedoc/index/interfaces/IBreadcrumbItem.md), [`BreadcrumbItemKind`](./typedoc/index/type-aliases/BreadcrumbItemKind.md) (`'file' | 'folder' | 'symbol'`)
- Path Integration: implement [`IBreadcrumbsPathProvider`](./typedoc/index/interfaces/IBreadcrumbsPathProvider.md) (`getPath(uri)`, `getSiblings(item)`, `openItem?(item)`) and bind via `model.setPathProvider(provider)` or `editor.setBreadcrumbsPathProvider(provider)`
- Options & Helpers: [`MonoBreadcrumbsOptions`](./typedoc/index/interfaces/MonoBreadcrumbsOptions.md), [`MonoBreadcrumbsKindFilter`](./typedoc/index/interfaces/MonoBreadcrumbsKindFilter.md), [`ResolvedBreadcrumbsOptions`](./typedoc/index/interfaces/ResolvedBreadcrumbsOptions.md), [`DEFAULT_BREADCRUMBS_OPTIONS`](./typedoc/index/variables/DEFAULT_BREADCRUMBS_OPTIONS.md), [`resolveBreadcrumbsOptions`](./typedoc/index/functions/resolveBreadcrumbsOptions.md), [`sortBreadcrumbSymbols`](./typedoc/index/functions/sortBreadcrumbSymbols.md), [`isSymbolKindVisibleInBreadcrumbs`](./typedoc/index/functions/isSymbolKindVisibleInBreadcrumbs.md)
- Option enums: [`BreadcrumbPathMode`](./typedoc/index/type-aliases/BreadcrumbPathMode.md), [`BreadcrumbSymbolSortOrder`](./typedoc/index/type-aliases/BreadcrumbSymbolSortOrder.md), [`BreadcrumbFolderClickBehavior`](./typedoc/index/type-aliases/BreadcrumbFolderClickBehavior.md), [`IGoToLineRequestEvent`](./typedoc/index/interfaces/IGoToLineRequestEvent.md)

---

## Code Folding & Word Wrap Projection

### `FoldingModel`

[`FoldingModel`](./typedoc/index/classes/FoldingModel.md) computes foldable regions from `FoldingRangeProvider`, the Document Structure Engine, or [`computeIndentFoldingRanges`](./typedoc/index/functions/computeIndentFoldingRanges.md), controlled by [`MonoFoldingOptions`](./typedoc/index/interfaces/MonoFoldingOptions.md) and [`FoldingStrategy`](./typedoc/index/type-aliases/FoldingStrategy.md) (`'auto' | 'syntax' | 'indentation'`).

- Methods: `fold(startLine)`, `unfold(startLine)`, `toggle(startLine)`, `foldAtLine(lineNumber)`, `foldAll()`, `unfoldAll()`, `foldImports()`, `unfoldContaining(lineNumber)`
- State inspection & persistence: `isFoldable(line)`, `isCollapsed(line)`, `isLineHidden(line)`, `getCollapsed()`, `getCollapsedLines()`, `restoreCollapsedLines(lines)`

### `ViewLineProjection`

[`ViewLineProjection`](./typedoc/index/classes/ViewLineProjection.md) maps 1-based model lines to 0-based visual rows across both active folds and wrapped lines:

- O(1) identity fast-path (`isIdentity()`) when `wordWrap === 'off'` and no folds are collapsed
- `getVisualLineCount()`, `getVisualLine(visualRow)` -> [`VisualLine`](./typedoc/index/interfaces/VisualLine.md)
- `modelLineToFirstVisualRow(modelLine)`, `modelToVisual(modelLine, column)`, `getVisualLinesForModelLine(modelLine)`
- Types: [`WordWrapMode`](./typedoc/index/type-aliases/WordWrapMode.md) (`'off' | 'on' | 'wordWrapColumn' | 'bounded'`), [`WrappingIndentMode`](./typedoc/index/type-aliases/WrappingIndentMode.md) (`'none' | 'same' | 'indent' | 'deepIndent'`)

---

## Sticky Scroll

Configure sticky nested headers via `stickyScroll` ([`MonoStickyScrollOptions`](./typedoc/index/interfaces/MonoStickyScrollOptions.md), defaults in [`DEFAULT_STICKY_SCROLL`](./typedoc/index/variables/DEFAULT_STICKY_SCROLL.md)):

| Option | Default | Role |
| :--- | :---: | :--- |
| `enabled` | `true` | Pin enclosing scope headers at top |
| `maxLineCount` | `5` | Maximum stacked header lines |
| `defaultModel` | `'indentationModel'` | `'indentationModel' \| 'outlineModel'` |
| `scrollWithEditor` | `true` | Push headers smoothly off the top edge |
| `activeLineSticky` | `false` | Pin active caret line when scrolled above sticky region |
| `bottomActiveSticky` | `true` | Show bottom sticky bar when caret scrolls below viewport |

Scope finders & types: [`IScopeFinder`](./typedoc/index/interfaces/IScopeFinder.md), [`StructureScopeFinder`](./typedoc/index/classes/StructureScopeFinder.md), [`OutlineScopeFinder`](./typedoc/index/classes/OutlineScopeFinder.md), [`MarkdownScopeFinder`](./typedoc/index/classes/MarkdownScopeFinder.md), [`StickyRenderLine`](./typedoc/index/interfaces/StickyRenderLine.md), [`StickyLine`](./typedoc/index/type-aliases/StickyLine.md).

---

## Multiline Ghost Text & Inlay Hints Virtual Layout

### `GhostTextModel`

[`GhostTextModel`](./typedoc/index/classes/GhostTextModel.md) powers both `InlineCompletionsProvider` suggestions (Copilot / Tab autocomplete with cycling & partial accept) and imperative multiline preview hunks (`editor.setGhostTexts(items, owner)` / `editor.clearGhostTexts(owner)`):

- Anchor multiple items ([`GhostTextItem`](./typedoc/index/interfaces/GhostTextItem.md), [`GhostTextKind`](./typedoc/index/type-aliases/GhostTextKind.md), [`NormalizedGhostText`](./typedoc/index/interfaces/NormalizedGhostText.md)) at arbitrary `(lineNumber, column)` locations
- Accept full, word, or line (`consumeAccept('full' | 'word' | 'line')` -> [`GhostAcceptResult`](./typedoc/index/interfaces/GhostAcceptResult.md))
- Cycle candidates with `nextCandidate()` / `prevCandidate()`
- Layout helpers: [`splitGhostText`](./typedoc/index/functions/splitGhostText.md), [`extractNextGhostWord`](./typedoc/index/functions/extractNextGhostWord.md), [`extractNextGhostLine`](./typedoc/index/functions/extractNextGhostLine.md), [`buildWrappedGhostRows`](./typedoc/index/functions/buildWrappedGhostRows.md), [`InlineGhostRun`](./typedoc/index/interfaces/InlineGhostRun.md), [`VirtualGhostRow`](./typedoc/index/interfaces/VirtualGhostRow.md)

### Inline Virtual Elements & Inlay Hints Coordinates

Because inline inlay hints and first-line ghost text insert horizontal pixel chips inside a line, Mono Editor computes exact virtual/real X coordinates cleanly via pure math helpers:

- [`collectInlineVirtualElements`](./typedoc/index/functions/collectInlineVirtualElements.md)`(inputs: LineVirtualInputs)` -> [`InlineVirtualElement`](./typedoc/index/interfaces/InlineVirtualElement.md)[]
- [`virtualAdvanceBeforeColumn`](./typedoc/index/functions/virtualAdvanceBeforeColumn.md) / [`virtualElementStartX`](./typedoc/index/functions/virtualElementStartX.md) / [`mapVirtualXToRealX`](./typedoc/index/functions/mapVirtualXToRealX.md)
- Constants & types: [`INLAY_CHIP_PAD_X`](./typedoc/index/variables/INLAY_CHIP_PAD_X.md), [`INLAY_OUTER_MARGIN`](./typedoc/index/variables/INLAY_OUTER_MARGIN.md), [`LineVirtualInputs`](./typedoc/index/interfaces/LineVirtualInputs.md), [`ResolvedInlayHint`](./typedoc/index/interfaces/ResolvedInlayHint.md), [`IInlayHintClickEvent`](./typedoc/index/interfaces/IInlayHintClickEvent.md)
