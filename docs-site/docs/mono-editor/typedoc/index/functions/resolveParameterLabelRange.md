# Function: resolveParameterLabelRange()

> **resolveParameterLabelRange**(`sigLabel`, `paramLabel`, `paramIndex`, `allParams?`): \[`number`, `number`\]

Defined in: common/languages/callContext.ts:316

Resolves the exact `[start, end]` character highlight span of a parameter inside
a signature label, supporting both `[number, number]` tuples and safe comma-aware
string matching (so duplicate parameter names like `(a, a2)` match the exact slot).

## Parameters

### sigLabel

`string`

### paramLabel

`string` \| \[`number`, `number`\]

### paramIndex

`number`

### allParams?

readonly `object`[]

## Returns

\[`number`, `number`\]
