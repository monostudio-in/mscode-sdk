# Function: evaluateOnEnter()

> **evaluateOnEnter**(`config`, `lineText`, `column`, `previousLineText`, `tabSize`, `autoIndent?`, `insertSpaces?`): [`EvaluatedEnterResult`](../interfaces/EvaluatedEnterResult.md)

Defined in: common/languages/onEnterEngine.ts:55

Evaluates Monaco-style `onEnterRules` and `indentationRules` for a line split at `column`.

## Parameters

### config

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

### lineText

`string`

### column

`number`

### previousLineText

`string`

### tabSize

`number`

### autoIndent?

[`AutoIndentBehavior`](../type-aliases/AutoIndentBehavior.md) = `'full'`

### insertSpaces?

`boolean` = `true`

## Returns

[`EvaluatedEnterResult`](../interfaces/EvaluatedEnterResult.md)
