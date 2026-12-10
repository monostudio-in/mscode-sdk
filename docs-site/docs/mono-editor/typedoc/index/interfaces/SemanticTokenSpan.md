# Interface: SemanticTokenSpan

Defined in: common/languages/semanticTokens.ts:7

## Properties

### bold?

> `readonly` `optional` **bold?**: `boolean`

Defined in: common/languages/semanticTokens.ts:17

***

### endColumn

> `readonly` **endColumn**: `number`

Defined in: common/languages/semanticTokens.ts:11

1-based exclusive end column

***

### italic?

> `readonly` `optional` **italic?**: `boolean`

Defined in: common/languages/semanticTokens.ts:16

***

### rawType

> `readonly` **rawType**: `string`

Defined in: common/languages/semanticTokens.ts:15

Original LSP semantic token type name

***

### startColumn

> `readonly` **startColumn**: `number`

Defined in: common/languages/semanticTokens.ts:9

1-based inclusive start column

***

### strikethrough?

> `readonly` `optional` **strikethrough?**: `boolean`

Defined in: common/languages/semanticTokens.ts:18

***

### tokenType

> `readonly` **tokenType**: [`MonoTokenType`](../type-aliases/MonoTokenType.md)

Defined in: common/languages/semanticTokens.ts:13

Mapped Mono token type used to resolve theme foreground color

***

### underline?

> `readonly` `optional` **underline?**: `boolean`

Defined in: common/languages/semanticTokens.ts:19
