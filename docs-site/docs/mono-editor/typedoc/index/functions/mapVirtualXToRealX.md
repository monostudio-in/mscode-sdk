# Function: mapVirtualXToRealX()

> **mapVirtualXToRealX**(`lineContent`, `visualX`, `elements`, `measureColumnX`): `object`

Defined in: common/virtualText/InlineVirtualLayout.ts:176

Exact inverse of `virtualAdvanceBeforeColumn` for pointer/tap hit-testing:
converts a line-local visual pixel X (which includes swatches, inlay hints, and inline
ghost text) back into the real text pixel X and optional snapped column if the user
tapped directly on top of a virtual element.

## Parameters

### lineContent

`string`

### visualX

`number`

### elements

readonly [`InlineVirtualElement`](../interfaces/InlineVirtualElement.md)[]

### measureColumnX

(`line`, `col`) => `number`

## Returns

`object`

### realX

> **realX**: `number`

### snappedColumn?

> `optional` **snappedColumn?**: `number`
