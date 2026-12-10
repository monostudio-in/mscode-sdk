# Function: computeDocsPlacement()

> **computeDocsPlacement**(`listRect`, `caretLine`, `preferredSize`, `hostSize`, `mode?`, `_isNarrowOrTouch?`): [`SuggestDocsPlacementResult`](../interfaces/SuggestDocsPlacementResult.md)

Defined in: contrib/suggest/widget/suggestDetailsPane.ts:46

Pure non-overlapping placement solver for the completion documentation pane.
Delegates to `placeSuggestDocs` (priority: right of list -> above cursor line -> below list),
guaranteeing zero overlap with the completion list or caret line and respecting
`POPUP_MAX_WIDTH_RATIO` (0.7) and shift-left-before-shrink horizontal placement.

## Parameters

### listRect

[`SuggestDocsBoxRect`](../interfaces/SuggestDocsBoxRect.md)

### caretLine

[`SuggestDocsCaretBand`](../interfaces/SuggestDocsCaretBand.md)

### preferredSize

#### height

`number`

#### width

`number`

### hostSize

#### height

`number`

#### width

`number`

### mode?

`"auto"` \| `"side"` \| `"below"` = `'auto'`

### \_isNarrowOrTouch?

`boolean` = `false`

## Returns

[`SuggestDocsPlacementResult`](../interfaces/SuggestDocsPlacementResult.md)
