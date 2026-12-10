# Function: virtualAdvanceBeforeColumn()

> **virtualAdvanceBeforeColumn**(`elements`, `column`, `includeGhostAtSameColumn?`): `number`

Defined in: common/virtualText/InlineVirtualLayout.ts:93

Computes total horizontal pixel shift applied to real text at `column` (1-based)
caused by inline virtual elements anchored at `<= column`.

Note: For `kind === 'ghost'`, if `includeGhostAtSameColumn` is false, a caret sitting
AT the ghost text anchor stays to the LEFT of the ghost text (matching VS Code/Monaco),
while real characters at `>= ghost.column` shift to the RIGHT of the ghost text!

## Parameters

### elements

readonly [`InlineVirtualElement`](../interfaces/InlineVirtualElement.md)[]

### column

`number`

### includeGhostAtSameColumn?

`boolean` \| `VirtualSide` = `true`

## Returns

`number`
