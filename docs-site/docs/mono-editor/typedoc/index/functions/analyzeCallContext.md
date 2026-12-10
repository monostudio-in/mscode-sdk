# Function: analyzeCallContext()

> **analyzeCallContext**(`model`, `position`): [`ActiveCallContext`](../interfaces/ActiveCallContext.md)

Defined in: common/languages/callContext.ts:153

Pure multi-line balanced-parenthesis call analyzer for live Signature Help.
Walks backward from `position` across up to 40 lines, ignoring quoted strings,
line comments, and nested `()`, `[]`, `{}` groups to find the innermost open call
expression and the 0-based active parameter index.

## Parameters

### model

`ModelLike`

### position

[`IPosition`](../interfaces/IPosition.md)

## Returns

[`ActiveCallContext`](../interfaces/ActiveCallContext.md)
