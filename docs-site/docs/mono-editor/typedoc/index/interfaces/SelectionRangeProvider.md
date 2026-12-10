# Interface: SelectionRangeProvider

Defined in: common/languages/providers/extendedTypes.ts:274

## Methods

### provideSelectionRanges()

> **provideSelectionRanges**(`model`, `positions`, `token?`): [`SelectionRange`](SelectionRange.md)[] \| [`SelectionRange`](SelectionRange.md)[][] \| `Promise`\<[`SelectionRange`](SelectionRange.md)[] \| [`SelectionRange`](SelectionRange.md)[][]\>

Defined in: common/languages/providers/extendedTypes.ts:275

#### Parameters

##### model

`ModelLike`

##### positions

readonly [`IPosition`](IPosition.md)[]

##### token?

`CancellationToken`

#### Returns

[`SelectionRange`](SelectionRange.md)[] \| [`SelectionRange`](SelectionRange.md)[][] \| `Promise`\<[`SelectionRange`](SelectionRange.md)[] \| [`SelectionRange`](SelectionRange.md)[][]\>
