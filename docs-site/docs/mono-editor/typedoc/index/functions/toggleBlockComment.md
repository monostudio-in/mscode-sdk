# Function: toggleBlockComment()

> **toggleBlockComment**(`model`, `selection`, `config`): `boolean`

Defined in: common/editOperations/EditOperations.ts:152

Toggle block comment (`Shift+Alt+A`) using the language's `comments.blockComment`.
Wraps or unwraps the active selection, or the current line's content when selection is empty.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### selection

`SelectionState`

### config

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

## Returns

`boolean`
