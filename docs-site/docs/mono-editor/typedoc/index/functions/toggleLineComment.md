# Function: toggleLineComment()

> **toggleLineComment**(`model`, `selection`, `config`): `boolean`

Defined in: common/editOperations/EditOperations.ts:41

Toggle line comment (`Ctrl+/`) using the language's `comments.lineComment`,
falling back to `comments.blockComment` for languages without line comments (CSS, HTML, Markdown).
Executes as a single undo step and preserves selection accurately.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### selection

`SelectionState`

### config

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

## Returns

`boolean`
