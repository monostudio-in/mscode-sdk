# Class: MarkerService

Defined in: common/decorations/MarkerService.ts:8

Monaco MarkerService subset: setModelMarkers / getModelMarkers by owner.

## Constructors

### Constructor

> **new MarkerService**(): `MarkerService`

#### Returns

`MarkerService`

## Methods

### clear()

> **clear**(`owner?`): `void`

Defined in: common/decorations/MarkerService.ts:53

#### Parameters

##### owner?

`string`

#### Returns

`void`

***

### getModelMarkers()

> **getModelMarkers**(`filter?`): [`IMarker`](../interfaces/IMarker.md)[]

Defined in: common/decorations/MarkerService.ts:29

#### Parameters

##### filter?

###### owner?

`string`

###### take?

`number`

#### Returns

[`IMarker`](../interfaces/IMarker.md)[]

***

### setModelMarkers()

> **setModelMarkers**(`owner`, `markers`): `void`

Defined in: common/decorations/MarkerService.ts:19

#### Parameters

##### owner

`string`

##### markers

[`IMarkerData`](../interfaces/IMarkerData.md)[]

#### Returns

`void`

***

### toRenderItems()

> **toRenderItems**(): `DecorationRenderItem`[]

Defined in: common/decorations/MarkerService.ts:59

#### Returns

`DecorationRenderItem`[]
