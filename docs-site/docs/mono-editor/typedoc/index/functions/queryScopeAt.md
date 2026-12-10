# Function: queryScopeAt()

> **queryScopeAt**(`tree`, `line`, `column?`, `overrideSymbols?`): [`StructureScopeItem`](../interfaces/StructureScopeItem.md)[]

Defined in: common/structure/StructureBuilder.ts:251

Returns the outermost-to-innermost enclosing scope chain at `(line, column?)`.
Prefers named symbol hierarchy when available, supplemented by `StructureTree` spans.

## Parameters

### tree

[`StructureTree`](../interfaces/StructureTree.md)

### line

`number`

### column?

`number`

### overrideSymbols?

readonly [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

## Returns

[`StructureScopeItem`](../interfaces/StructureScopeItem.md)[]
