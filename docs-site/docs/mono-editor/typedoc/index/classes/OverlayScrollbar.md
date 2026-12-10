# Class: OverlayScrollbar

Defined in: browser/view/viewParts/OverlayScrollbar.ts:71

Lightweight, focus-safe custom overlay scrollbar (vertical + horizontal)
with overview ruler ticks for diagnostic markers and find matches.

## Constructors

### Constructor

> **new OverlayScrollbar**(`host`, `onScrollTo`, `options?`): `OverlayScrollbar`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:105

#### Parameters

##### host

`HTMLElement`

##### onScrollTo

(`scrollTop`, `scrollLeft`) => `void`

##### options?

[`OverlayScrollbarOptions`](../interfaces/OverlayScrollbarOptions.md)

#### Returns

`OverlayScrollbar`

## Methods

### dispose()

> **dispose**(): `void`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:554

#### Returns

`void`

***

### getOptions()

> **getOptions**(): `Required`\<[`OverlayScrollbarOptions`](../interfaces/OverlayScrollbarOptions.md)\>

Defined in: browser/view/viewParts/OverlayScrollbar.ts:205

#### Returns

`Required`\<[`OverlayScrollbarOptions`](../interfaces/OverlayScrollbarOptions.md)\>

***

### hideIdleNow()

> **hideIdleNow**(): `void`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:364

Force immediate fade-to-idle (useful on scroll end or testing).

#### Returns

`void`

***

### setOptions()

> **setOptions**(`options`): `void`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:209

#### Parameters

##### options

[`OverlayScrollbarOptions`](../interfaces/OverlayScrollbarOptions.md)

#### Returns

`void`

***

### update()

> **update**(`state`, `activeScroll?`, `activeAxes?`): `void`

Defined in: browser/view/viewParts/OverlayScrollbar.ts:263

#### Parameters

##### state

[`ScrollbarState`](../interfaces/ScrollbarState.md)

##### activeScroll?

`boolean` = `false`

##### activeAxes?

###### horizontal?

`boolean`

###### vertical?

`boolean`

#### Returns

`void`
