# Class: DocumentStructureService

Defined in: common/structure/StructureBuilder.ts:319

Version-keyed `IDocumentStructure` service bound to an editor's active `TextModel`.

## Implements

- [`IDocumentStructure`](../interfaces/IDocumentStructure.md)

## Constructors

### Constructor

> **new DocumentStructureService**(`model`, `getLineTokens?`): `DocumentStructureService`

Defined in: common/structure/StructureBuilder.ts:329

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### getLineTokens?

[`LineTokensProvider`](../type-aliases/LineTokensProvider.md)

#### Returns

`DocumentStructureService`

## Methods

### getFoldingRanges()

> **getFoldingRanges**(): [`FoldingRange`](../interfaces/FoldingRange.md)[]

Defined in: common/structure/StructureBuilder.ts:373

#### Returns

[`FoldingRange`](../interfaces/FoldingRange.md)[]

#### Implementation of

[`IDocumentStructure`](../interfaces/IDocumentStructure.md).[`getFoldingRanges`](../interfaces/IDocumentStructure.md#getfoldingranges)

***

### getOutline()

> **getOutline**(): [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

Defined in: common/structure/StructureBuilder.ts:381

#### Returns

[`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

#### Implementation of

[`IDocumentStructure`](../interfaces/IDocumentStructure.md).[`getOutline`](../interfaces/IDocumentStructure.md#getoutline)

***

### getScopeAt()

> **getScopeAt**(`line`, `column?`): [`StructureScopeItem`](../interfaces/StructureScopeItem.md)[]

Defined in: common/structure/StructureBuilder.ts:377

#### Parameters

##### line

`number`

##### column?

`number`

#### Returns

[`StructureScopeItem`](../interfaces/StructureScopeItem.md)[]

#### Implementation of

[`IDocumentStructure`](../interfaces/IDocumentStructure.md).[`getScopeAt`](../interfaces/IDocumentStructure.md#getscopeat)

***

### getTree()

> **getTree**(): [`StructureTree`](../interfaces/StructureTree.md)

Defined in: common/structure/StructureBuilder.ts:358

#### Returns

[`StructureTree`](../interfaces/StructureTree.md)

#### Implementation of

[`IDocumentStructure`](../interfaces/IDocumentStructure.md).[`getTree`](../interfaces/IDocumentStructure.md#gettree)

***

### invalidate()

> **invalidate**(): `void`

Defined in: common/structure/StructureBuilder.ts:351

#### Returns

`void`

***

### onDidChangeStructure()

> **onDidChangeStructure**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/structure/StructureBuilder.ts:388

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Implementation of

[`IDocumentStructure`](../interfaces/IDocumentStructure.md).[`onDidChangeStructure`](../interfaces/IDocumentStructure.md#ondidchangestructure)

***

### setExternalSymbols()

> **setExternalSymbols**(`symbols`): `void`

Defined in: common/structure/StructureBuilder.ts:346

#### Parameters

##### symbols

readonly [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

#### Returns

`void`

***

### setMaxLines()

> **setMaxLines**(`maxLines`): `void`

Defined in: common/structure/StructureBuilder.ts:339

#### Parameters

##### maxLines

`number`

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: common/structure/StructureBuilder.ts:334

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`
