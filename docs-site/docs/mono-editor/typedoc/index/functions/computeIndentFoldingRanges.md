# Function: computeIndentFoldingRanges()

> **computeIndentFoldingRanges**(`model`): [`FoldingRange`](../interfaces/FoldingRange.md)[]

Defined in: common/viewModel/FoldingModel.ts:16

Computes folding ranges using language folding markers (#region / #endregion)
plus indentation scopes (fallback strategy matching VS Code / Monaco).

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

## Returns

[`FoldingRange`](../interfaces/FoldingRange.md)[]
