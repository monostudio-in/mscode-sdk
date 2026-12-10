# Interface: IDocumentStructure

Defined in: common/structure/types.ts:68

## Methods

### getFoldingRanges()

> **getFoldingRanges**(): [`FoldingRange`](FoldingRange.md)[]

Defined in: common/structure/types.ts:70

#### Returns

[`FoldingRange`](FoldingRange.md)[]

***

### getOutline()

> **getOutline**(): [`DocumentSymbol`](DocumentSymbol.md)[]

Defined in: common/structure/types.ts:72

#### Returns

[`DocumentSymbol`](DocumentSymbol.md)[]

***

### getScopeAt()

> **getScopeAt**(`line`, `column?`): [`StructureScopeItem`](StructureScopeItem.md)[]

Defined in: common/structure/types.ts:71

#### Parameters

##### line

`number`

##### column?

`number`

#### Returns

[`StructureScopeItem`](StructureScopeItem.md)[]

***

### getTree()

> **getTree**(): [`StructureTree`](StructureTree.md)

Defined in: common/structure/types.ts:69

#### Returns

[`StructureTree`](StructureTree.md)

***

### onDidChangeStructure()

> **onDidChangeStructure**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/structure/types.ts:73

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)
