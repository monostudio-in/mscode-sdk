# Interface: RegexRule

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:11

## Properties

### nextState?

> `optional` **nextState?**: `unknown`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:16

if set, transitions state after match

***

### pattern

> **pattern**: `RegExp`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:13

JS regex; we advance manually with lastIndex

***

### type

> **type**: [`MonoTokenType`](../type-aliases/MonoTokenType.md)

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:14

***

### whenState?

> `optional` **whenState?**: `unknown`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:18

only active when state equals this (default: any)
