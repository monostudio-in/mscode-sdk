# Function: findVisibleOccurrences()

> **findVisibleOccurrences**(`model`, `selection`, `firstLine`, `lastLine`): [`OccurrenceHighlight`](../interfaces/OccurrenceHighlight.md)[]

Defined in: common/editOperations/CodeFeatures.ts:144

Finds all matching occurrences of the active word (or single-line selection)
inside the visible model line window `[firstLine..lastLine]`.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### selection

`SelectionState`

### firstLine

`number`

### lastLine

`number`

## Returns

[`OccurrenceHighlight`](../interfaces/OccurrenceHighlight.md)[]
