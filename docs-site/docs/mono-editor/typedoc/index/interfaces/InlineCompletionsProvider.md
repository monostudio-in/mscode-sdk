# Interface: InlineCompletionsProvider

Defined in: common/languages/providers/extendedTypes.ts:43

## Methods

### freeInlineCompletions()?

> `optional` **freeInlineCompletions**(`completions`): `void`

Defined in: common/languages/providers/extendedTypes.ts:55

#### Parameters

##### completions

[`InlineCompletionList`](InlineCompletionList.md)

#### Returns

`void`

***

### provideInlineCompletions()

> **provideInlineCompletions**(`model`, `position`, `context`, `token?`): [`InlineCompletionList`](InlineCompletionList.md) \| [`InlineCompletionItem`](InlineCompletionItem.md)[] \| `Promise`\<[`InlineCompletionList`](InlineCompletionList.md) \| [`InlineCompletionItem`](InlineCompletionItem.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:44

#### Parameters

##### model

`ModelLike`

##### position

[`IPosition`](IPosition.md)

##### context

[`InlineCompletionContext`](InlineCompletionContext.md)

##### token?

`CancellationToken`

#### Returns

[`InlineCompletionList`](InlineCompletionList.md) \| [`InlineCompletionItem`](InlineCompletionItem.md)[] \| `Promise`\<[`InlineCompletionList`](InlineCompletionList.md) \| [`InlineCompletionItem`](InlineCompletionItem.md)[]\>
