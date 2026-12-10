# Interface: DocumentSemanticTokensProvider

Defined in: common/languages/providers/extendedTypes.ts:321

## Properties

### onDidChange?

> `optional` **onDidChange?**: (`listener`) => `object`

Defined in: common/languages/providers/extendedTypes.ts:322

#### Parameters

##### listener

() => `void`

#### Returns

`object`

##### dispose()

> **dispose**(): `void`

###### Returns

`void`

***

### onDidChangeSemanticTokens?

> `optional` **onDidChangeSemanticTokens?**: (`listener`) => `object`

Defined in: common/languages/providers/extendedTypes.ts:323

#### Parameters

##### listener

() => `void`

#### Returns

`object`

##### dispose()

> **dispose**(): `void`

###### Returns

`void`

## Methods

### getLegend()

> **getLegend**(): [`SemanticTokensLegend`](SemanticTokensLegend.md)

Defined in: common/languages/providers/extendedTypes.ts:324

#### Returns

[`SemanticTokensLegend`](SemanticTokensLegend.md)

***

### provideDocumentSemanticTokens()

> **provideDocumentSemanticTokens**(`model`, `lastResultId`, `token?`): [`SemanticTokens`](SemanticTokens.md) \| [`SemanticTokensEdits`](SemanticTokensEdits.md) \| `Promise`\<[`SemanticTokens`](SemanticTokens.md) \| [`SemanticTokensEdits`](SemanticTokensEdits.md)\>

Defined in: common/languages/providers/extendedTypes.ts:325

#### Parameters

##### model

`ModelLike`

##### lastResultId

`string`

##### token?

`CancellationToken`

#### Returns

[`SemanticTokens`](SemanticTokens.md) \| [`SemanticTokensEdits`](SemanticTokensEdits.md) \| `Promise`\<[`SemanticTokens`](SemanticTokens.md) \| [`SemanticTokensEdits`](SemanticTokensEdits.md)\>

***

### releaseDocumentSemanticTokens()?

> `optional` **releaseDocumentSemanticTokens**(`resultId`): `void`

Defined in: common/languages/providers/extendedTypes.ts:335

#### Parameters

##### resultId

`string`

#### Returns

`void`
