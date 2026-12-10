# Interface: RowGeometry

Defined in: browser/view/viewLayout.ts:81

Single source of truth for vertical row ↔ document-Y geometry across all view zones
(CodeLens strips, Peek views, Diff filler zones).

## Properties

### lineHeight

> `readonly` **lineHeight**: `number`

Defined in: browser/view/viewLayout.ts:82

***

### paddingTop

> `readonly` **paddingTop**: `number`

Defined in: browser/view/viewLayout.ts:83

***

### topInsetPx

> `readonly` **topInsetPx**: `number`

Defined in: browser/view/viewLayout.ts:84

***

### totalZoneHeight

> `readonly` **totalZoneHeight**: `number`

Defined in: browser/view/viewLayout.ts:86

***

### zones

> `readonly` **zones**: readonly `ResolvedViewZone`[]

Defined in: browser/view/viewLayout.ts:85

## Methods

### blockTopOfRow()

> **blockTopOfRow**(`row`): `number`

Defined in: browser/view/viewLayout.ts:94

Document Y (scroll-space) of the start of `row`'s block including any leading zones above it.

#### Parameters

##### row

`number`

#### Returns

`number`

***

### extraAbove()

> **extraAbove**(`row`): `number`

Defined in: browser/view/viewLayout.ts:88

Total height of all zones anchored above visual `row` (`z.afterVisualRow < row`).

#### Parameters

##### row

`number`

#### Returns

`number`

***

### leadingZoneHeight()

> **leadingZoneHeight**(`row`): `number`

Defined in: browser/view/viewLayout.ts:90

Total height of zones anchored directly above visual `row` (`z.afterVisualRow === row - 1`).

#### Parameters

##### row

`number`

#### Returns

`number`

***

### rowAtDocY()

> **rowAtDocY**(`docY`): `object`

Defined in: browser/view/viewLayout.ts:103

Inverse of `topOfRow`: given document Y in scroll-space (`localY + scrollTop`),
returns `{ row, inZone }`. A zone after row `r` belongs to row `r + 1` (the line below it).

#### Parameters

##### docY

`number`

#### Returns

`object`

##### inZone

> **inZone**: `boolean`

##### row

> **row**: `number`

***

### rowAtStickyDocY()

> **rowAtStickyDocY**(`stickyDocY`): `object`

Defined in: browser/view/viewLayout.ts:105

Inverse in sticky-space (no `topInsetPx`).

#### Parameters

##### stickyDocY

`number`

#### Returns

`object`

##### inZone

> **inZone**: `boolean`

##### row

> **row**: `number`

***

### stickyBlockTopOfRow()

> **stickyBlockTopOfRow**(`row`): `number`

Defined in: browser/view/viewLayout.ts:98

Document Y in sticky-space of the start of `row`'s block including leading zones above it.

#### Parameters

##### row

`number`

#### Returns

`number`

***

### stickyTopOfRow()

> **stickyTopOfRow**(`row`): `number`

Defined in: browser/view/viewLayout.ts:96

Document Y in sticky-space (`paddingTop`, excluding `topInsetPx`) of the top of `row`.

#### Parameters

##### row

`number`

#### Returns

`number`

***

### topOfRow()

> **topOfRow**(`row`): `number`

Defined in: browser/view/viewLayout.ts:92

Document Y (scroll-space, including `topInsetPx + paddingTop`) of the top of `row`.

#### Parameters

##### row

`number`

#### Returns

`number`

***

### totalHeight()

> **totalHeight**(`visualLineCount`): `number`

Defined in: browser/view/viewLayout.ts:109

Total content height for `visualLineCount` rows (including `topInsetPx`, `paddingTop`, zones).

#### Parameters

##### visualLineCount

`number`

#### Returns

`number`

***

### zoneDocTop()

> **zoneDocTop**(`afterRow`, `zoneId`): `number`

Defined in: browser/view/viewLayout.ts:107

Document Y (scroll-space) of the top of a zone anchored after `afterRow` (preceding zones with same id excluded).

#### Parameters

##### afterRow

`number`

##### zoneId

`string`

#### Returns

`number`
