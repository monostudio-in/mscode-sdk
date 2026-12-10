# Interface: InlayHintsProvider

Defined in: common/languages/providers/extendedTypes.ts:120

## Methods

### provideInlayHints()

> **provideInlayHints**(`model`, `range`, `token?`): `InlayHintList` \| [`InlayHint`](InlayHint.md)[] \| `Promise`\<`InlayHintList` \| [`InlayHint`](InlayHint.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:121

#### Parameters

##### model

`ModelLike`

##### range

`IRange`

##### token?

`CancellationToken`

#### Returns

`InlayHintList` \| [`InlayHint`](InlayHint.md)[] \| `Promise`\<`InlayHintList` \| [`InlayHint`](InlayHint.md)[]\>

***

### resolveInlayHint()?

> `optional` **resolveInlayHint**(`hint`, `token?`): [`InlayHint`](InlayHint.md) \| `Promise`\<[`InlayHint`](InlayHint.md)\>

Defined in: common/languages/providers/extendedTypes.ts:131

#### Parameters

##### hint

[`InlayHint`](InlayHint.md)

##### token?

`CancellationToken`

#### Returns

[`InlayHint`](InlayHint.md) \| `Promise`\<[`InlayHint`](InlayHint.md)\>
