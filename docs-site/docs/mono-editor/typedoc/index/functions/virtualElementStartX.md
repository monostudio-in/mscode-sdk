# Function: virtualElementStartX()

> **virtualElementStartX**(`baseRealX`, `elements`, `column`, `order`, `indexWithinSame?`): `number`

Defined in: common/virtualText/InlineVirtualLayout.ts:144

Computes pixel X for a specific inline element (swatch / inlay hint / ghost run)
anchored at `column` with priority `order`.

## Parameters

### baseRealX

`number`

### elements

readonly [`InlineVirtualElement`](../interfaces/InlineVirtualElement.md)[]

### column

`number`

### order

`number`

### indexWithinSame?

`number` = `0`

## Returns

`number`
