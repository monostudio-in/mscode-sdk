# Interface: LinkProvider

Defined in: common/languages/providers/extendedTypes.ts:259

## Methods

### provideLinks()

> **provideLinks**(`model`, `token?`): [`ILinksList`](ILinksList.md) \| [`ILink`](ILink.md)[] \| `Promise`\<[`ILinksList`](ILinksList.md) \| [`ILink`](ILink.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:260

#### Parameters

##### model

`ModelLike`

##### token?

`CancellationToken`

#### Returns

[`ILinksList`](ILinksList.md) \| [`ILink`](ILink.md)[] \| `Promise`\<[`ILinksList`](ILinksList.md) \| [`ILink`](ILink.md)[]\>

***

### resolveLink()?

> `optional` **resolveLink**(`link`, `token?`): [`ILink`](ILink.md) \| `Promise`\<[`ILink`](ILink.md)\>

Defined in: common/languages/providers/extendedTypes.ts:264

#### Parameters

##### link

[`ILink`](ILink.md)

##### token?

`CancellationToken`

#### Returns

[`ILink`](ILink.md) \| `Promise`\<[`ILink`](ILink.md)\>
