# Interface: ActiveCallContext

Defined in: common/languages/callContext.ts:4

## Properties

### activeParameter

> `readonly` **activeParameter**: `number`

Defined in: common/languages/callContext.ts:12

0-based active argument index computed from top-level commas inside the call.

***

### calleeName

> `readonly` **calleeName**: `string`

Defined in: common/languages/callContext.ts:6

Identifier / member expression immediately before the opening `(` (e.g. `fetchData`, `console.log`).

***

### openParenColumn

> `readonly` **openParenColumn**: `number`

Defined in: common/languages/callContext.ts:10

1-based column of the opening `(`.

***

### openParenLine

> `readonly` **openParenLine**: `number`

Defined in: common/languages/callContext.ts:8

1-based line number of the opening `(`.
