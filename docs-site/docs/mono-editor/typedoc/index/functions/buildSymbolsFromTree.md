# Function: buildSymbolsFromTree()

> **buildSymbolsFromTree**(`model`, `tree`, `languageId`): [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

Defined in: common/structure/symbolRules.ts:457

Extracts hierarchical `DocumentSymbol[]` by matching language symbol rules
against the pre-computed `StructureTree` node spans (so block end lines and
parent-child nesting are syntax-accurate).

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### tree

[`StructureTree`](../interfaces/StructureTree.md)

### languageId

`string`

## Returns

[`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]
