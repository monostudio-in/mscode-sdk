# Function: buildStructureTree()

> **buildStructureTree**(`model`, `opts?`): [`StructureTree`](../interfaces/StructureTree.md)

Defined in: common/structure/StructureBuilder.ts:69

Builds a compact struct-of-arrays `StructureTree` (sorted by startLine asc,
endLine desc, with parent links computed in O(N)) plus syntax-accurate symbols.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### opts?

[`StructureBuildOptions`](../interfaces/StructureBuildOptions.md) & `object` = `{}`

## Returns

[`StructureTree`](../interfaces/StructureTree.md)
