# Function: collectInlineVirtualElements()

> **collectInlineVirtualElements**(`inputs`): [`InlineVirtualElement`](../interfaces/InlineVirtualElement.md)[]

Defined in: common/virtualText/InlineVirtualLayout.ts:37

Builds a sorted list of all inline virtual elements (color swatches, inlay hints,
and inline ghost text runs) anchored on a single line.

Rendering order at the same column:
  0 = color swatch (before literal)
  1 = inlay hint (before parameter/type token)
  2 = inline ghost text (at cursor / arbitrary anchor column)

## Parameters

### inputs

[`LineVirtualInputs`](../interfaces/LineVirtualInputs.md)

## Returns

[`InlineVirtualElement`](../interfaces/InlineVirtualElement.md)[]
