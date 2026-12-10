# Function: computeMenuPlacement()

> **computeMenuPlacement**(`anchorRects`, `menuSize`, `safeArea`, `gap?`, `explicitMaxHeight?`): `MenuPlacementResult`

Defined in: contrib/contextMenu/menuPlacement.ts:40

Pure placement solver for horizontal and vertical context menus.
Guarantees the placed rectangle stays inside `safeArea` and never overlaps `anchorRects`,
clamping to `maxHeight` with vertical scroll when the menu is taller than available room.

## Parameters

### anchorRects

readonly `RectBox`[]

### menuSize

`MenuSize`

### safeArea

`RectBox`

### gap?

`number` = `8`

### explicitMaxHeight?

`number`

## Returns

`MenuPlacementResult`
