# Interface: RegexProviderOptions

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:21

## Properties

### booleans?

> `optional` **booleans?**: `string`[]

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:29

optional boolean/nullish literals (colored with 'boolean')

***

### controlKeywords?

> `optional` **controlKeywords?**: `string`[]

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:27

optional control-flow keywords (colored with 'keywordControl')

***

### highlightFunctionCalls?

> `optional` **highlightFunctionCalls?**: `boolean`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:31

if true, identifiers immediately followed by '(' emit 'function'

***

### highlightTypes?

> `optional` **highlightTypes?**: `boolean`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:33

if true, PascalCase identifiers emit 'type'

***

### initialState?

> `optional` **initialState?**: `unknown`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:35

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:25

keywords matched as whole words after other rules miss

***

### keywordType?

> `optional` **keywordType?**: [`MonoTokenType`](../type-aliases/MonoTokenType.md)

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:34

***

### languageId

> **languageId**: `string`

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:22

***

### rules

> **rules**: [`RegexRule`](RegexRule.md)[]

Defined in: common/languages/tokenization/createRegexTokensProvider.ts:23
