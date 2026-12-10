# Interface: DocumentRangeSemanticTokensProvider

Defined in: common/languages/providers/extendedTypes.ts:338

## Methods

### getLegend()

> **getLegend**(): [`SemanticTokensLegend`](SemanticTokensLegend.md)

Defined in: common/languages/providers/extendedTypes.ts:339

#### Returns

[`SemanticTokensLegend`](SemanticTokensLegend.md)

***

### provideDocumentRangeSemanticTokens()

> **provideDocumentRangeSemanticTokens**(`model`, `range`, `token?`): [`SemanticTokens`](SemanticTokens.md) \| `Promise`\<[`SemanticTokens`](SemanticTokens.md)\>

Defined in: common/languages/providers/extendedTypes.ts:340

#### Parameters

##### model

`ModelLike`

##### range

`IRange`

##### token?

`CancellationToken`

#### Returns

[`SemanticTokens`](SemanticTokens.md) \| `Promise`\<[`SemanticTokens`](SemanticTokens.md)\>
