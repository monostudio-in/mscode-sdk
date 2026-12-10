# Class: DecorationsCollection

Defined in: common/decorations/DecorationsCollection.ts:19

Monaco `deltaDecorations` store — opaque string ids with range queries & change notifications.

## Constructors

### Constructor

> **new DecorationsCollection**(): `DecorationsCollection`

#### Returns

`DecorationsCollection`

## Methods

### clear()

> **clear**(): `void`

Defined in: common/decorations/DecorationsCollection.ts:70

#### Returns

`void`

***

### deltaDecorations()

> **deltaDecorations**(`oldDecorations`, `newDecorations`): `string`[]

Defined in: common/decorations/DecorationsCollection.ts:25

#### Parameters

##### oldDecorations

readonly `string`[]

##### newDecorations

readonly [`IModelDeltaDecoration`](../interfaces/IModelDeltaDecoration.md)[]

#### Returns

`string`[]

***

### getAll()

> **getAll**(): `IModelDecoration`[]

Defined in: common/decorations/DecorationsCollection.ts:53

#### Returns

`IModelDecoration`[]

***

### getDecoration()

> **getDecoration**(`id`): `IModelDecoration`

Defined in: common/decorations/DecorationsCollection.ts:49

#### Parameters

##### id

`string`

#### Returns

`IModelDecoration`

***

### getInRange()

> **getInRange**(`range`): `IModelDecoration`[]

Defined in: common/decorations/DecorationsCollection.ts:57

#### Parameters

##### range

[`IRange`](../interfaces/IRange.md)

#### Returns

`IModelDecoration`[]

***

### onDidChange()

> **onDidChange**(`listener`): `object`

Defined in: common/decorations/DecorationsCollection.ts:65

#### Parameters

##### listener

() => `void`

#### Returns

`object`

##### dispose()

> **dispose**(): `void`

###### Returns

`void`

***

### toRenderItems()

> **toRenderItems**(): `DecorationRenderItem`[]

Defined in: common/decorations/DecorationsCollection.ts:88

Flatten for canvas paint

#### Returns

`DecorationRenderItem`[]
