# Function: insertLine()

> **insertLine**(`model`, `selection`, `position`, `config`, `tabSize`): `boolean`

Defined in: common/editOperations/EditOperations.ts:446

Insert a properly indented blank line below (`Ctrl+Enter`) or above (`Ctrl+Shift+Enter`)
the active line without splitting the current line.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### selection

`SelectionState`

### position

`"below"` \| `"above"`

### config

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

### tabSize

`number`

## Returns

`boolean`
