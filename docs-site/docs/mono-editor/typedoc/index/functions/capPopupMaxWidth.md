# Function: capPopupMaxWidth()

> **capPopupMaxWidth**(`configuredMaxWidth`, `hostWidth`, `ratio?`): `number`

Defined in: common/util/popupPlacement.ts:45

Effective max width: first the percentage cap (70% of the host), then the configured px width,
whichever is smaller. A host of 0/unknown falls back to 600.

## Parameters

### configuredMaxWidth

`number`

### hostWidth

`number`

### ratio?

`number` = `POPUP_MAX_WIDTH_RATIO`

## Returns

`number`
