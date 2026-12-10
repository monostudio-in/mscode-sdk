# Function: computeIndentGuides()

> **computeIndentGuides**(`model`, `firstLine`, `lastLine`, `caretLine`, `tabSize`): [`IndentGuideInfo`](../interfaces/IndentGuideInfo.md)

Defined in: common/editOperations/CodeFeatures.ts:226

Computes indent guide levels for visible lines `[firstLine..lastLine]` and
determines the active enclosing indentation block around `caretLine`.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### firstLine

`number`

### lastLine

`number`

### caretLine

`number`

### tabSize

`number`

## Returns

[`IndentGuideInfo`](../interfaces/IndentGuideInfo.md)
