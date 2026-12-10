# Type Alias: MonoTokenType

> **MonoTokenType** = `"plain"` \| `"comment"` \| `"string"` \| `"stringEscape"` \| `"templateDelimiter"` \| `"keyword"` \| `"keywordControl"` \| `"number"` \| `"boolean"` \| `"regexp"` \| `"operator"` \| `"punctuation"` \| `"variable"` \| `"function"` \| `"type"` \| `"class"` \| `"property"` \| `"decorator"` \| `"tag"` \| `"attribute"` \| `"selector"` \| `"unit"` \| `"constant"` \| `"macro"` \| `"heading"` \| `"emphasis"` \| `"strong"` \| `"link"` \| `"math"` \| `"codeInline"` \| `"invalid"`

Defined in: common/languages/tokenization/tokenTypes.ts:6

VS Code / TextMate / Prism-inspired token roles.
Apps can map extra scopes via custom providers that still emit these types,
or use 'plain' + theme overrides.
