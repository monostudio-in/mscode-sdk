# Function: computeMenuSafeArea()

> **computeMenuSafeArea**(`hostRect`, `topStickyPx`, `bottomStickyPx`, `pad?`, `vv?`): `RectBox`

Defined in: contrib/contextMenu/menuPlacement.ts:173

Computes safe area inside `hostRect` intersected with `window.visualViewport`
(keeping menus above soft keyboards) minus sticky header and bottom sticky bar.

## Parameters

### hostRect

#### height

`number`

#### left

`number`

#### top

`number`

#### width

`number`

### topStickyPx

`number`

### bottomStickyPx

`number`

### pad?

`number` = `8`

### vv?

#### height

`number`

#### offsetLeft

`number`

#### offsetTop

`number`

#### width

`number`

## Returns

`RectBox`
