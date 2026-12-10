# Interface: HoverProvider

Defined in: common/languages/providers/types.ts:226

## Methods

### provideHover()

> **provideHover**(`model`, `position`, `token?`): [`Hover`](Hover.md) \| `Promise`\<[`Hover`](Hover.md)\>

Defined in: common/languages/providers/types.ts:227

#### Parameters

##### model

`ModelLike`

##### position

###### column

`number`

###### lineNumber

`number`

##### token?

`CancellationToken`

#### Returns

[`Hover`](Hover.md) \| `Promise`\<[`Hover`](Hover.md)\>
