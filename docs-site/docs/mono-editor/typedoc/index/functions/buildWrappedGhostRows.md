# Function: buildWrappedGhostRows()

> **buildWrappedGhostRows**(`params`): [`VirtualGhostRow`](../interfaces/VirtualGhostRow.md)[]

Defined in: common/virtualText/InlineVirtualLayout.ts:206

Wraps multiline ghost text continuation lines cleanly when Word Wrap is active,
preserving leading indentation and grapheme boundaries.

## Parameters

### params

#### charWidth

`number`

#### effectiveWrap

`boolean`

#### extraLines

readonly `string`[]

#### italic?

`boolean`

#### itemId

`string`

#### kind

[`GhostTextKind`](../type-aliases/GhostTextKind.md)

#### measureText

(`text`) => `number`

#### wrapWidthPx

`number`

## Returns

[`VirtualGhostRow`](../interfaces/VirtualGhostRow.md)[]
