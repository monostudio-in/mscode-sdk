# Interface: EvaluatedEnterResult

Defined in: common/languages/onEnterEngine.ts:9

## Properties

### caretColumn

> **caretColumn**: `number`

Defined in: common/languages/onEnterEngine.ts:15

1-based column for the caret on `startLine + caretLineDelta`.

***

### caretLineDelta

> **caretLineDelta**: `number`

Defined in: common/languages/onEnterEngine.ts:13

Caret line delta relative to the starting line (usually 1).

***

### indentAction

> **indentAction**: [`IndentAction`](../type-aliases/IndentAction.md)

Defined in: common/languages/onEnterEngine.ts:17

Resolved IndentAction.

***

### insertText

> **insertText**: `string`

Defined in: common/languages/onEnterEngine.ts:11

Text to insert at the caret position (always starts with '\n').
