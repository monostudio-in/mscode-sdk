# Function: resolveDynamicCaretColor()

> **resolveDynamicCaretColor**(`tokens`, `col`, `tokenColors`, `fallback`, `enabled?`, `isDark?`): `string`

Defined in: browser/render/frameContext.ts:288

Resolves the dynamic caret / teardrop color at a 1-based column from syntax tokens.

## Parameters

### tokens

readonly [`MonoToken`](../interfaces/MonoToken.md)[]

### col

`number`

### tokenColors

`Record`\<`string`, `string` \| `undefined`\>

### fallback

`string`

### enabled?

`boolean` = `true`

### isDark?

`boolean` = `true`

## Returns

`string`
