# Interface: IEditorDecorationsCollection

Defined in: common/decorations/types.ts:113

## Properties

### length

> `readonly` **length**: `number`

Defined in: common/decorations/types.ts:114

## Methods

### append()

> **append**(`newDecorations`): `string`[]

Defined in: common/decorations/types.ts:116

#### Parameters

##### newDecorations

readonly [`IModelDeltaDecoration`](IModelDeltaDecoration.md)[]

#### Returns

`string`[]

***

### clear()

> **clear**(): `void`

Defined in: common/decorations/types.ts:117

#### Returns

`void`

***

### getRange()

> **getRange**(`index`): [`IRange`](IRange.md)

Defined in: common/decorations/types.ts:118

#### Parameters

##### index

`number`

#### Returns

[`IRange`](IRange.md)

***

### getRanges()

> **getRanges**(): [`IRange`](IRange.md)[]

Defined in: common/decorations/types.ts:119

#### Returns

[`IRange`](IRange.md)[]

***

### has()

> **has**(`decoration`): `boolean`

Defined in: common/decorations/types.ts:120

#### Parameters

##### decoration

`IModelDecoration`

#### Returns

`boolean`

***

### set()

> **set**(`newDecorations`): `string`[]

Defined in: common/decorations/types.ts:115

#### Parameters

##### newDecorations

readonly [`IModelDeltaDecoration`](IModelDeltaDecoration.md)[]

#### Returns

`string`[]
