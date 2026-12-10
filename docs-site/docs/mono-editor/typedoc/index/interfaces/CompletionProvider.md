# Interface: CompletionProvider

Defined in: common/languages/providers/types.ts:207

## Properties

### triggerCharacters?

> `optional` **triggerCharacters?**: `string`[]

Defined in: common/languages/providers/types.ts:208

## Methods

### provideCompletionItems()

> **provideCompletionItems**(`model`, `position`, `context?`, `token?`): [`CompletionList`](CompletionList.md) \| [`CompletionItem`](CompletionItem.md)[] \| `Promise`\<[`CompletionList`](CompletionList.md) \| [`CompletionItem`](CompletionItem.md)[]\>

Defined in: common/languages/providers/types.ts:209

#### Parameters

##### model

`ModelLike`

##### position

###### column

`number`

###### lineNumber

`number`

##### context?

`CompletionContext`

##### token?

`CancellationToken`

#### Returns

[`CompletionList`](CompletionList.md) \| [`CompletionItem`](CompletionItem.md)[] \| `Promise`\<[`CompletionList`](CompletionList.md) \| [`CompletionItem`](CompletionItem.md)[]\>

***

### resolveCompletionItem()?

> `optional` **resolveCompletionItem**(`item`, `token?`): [`CompletionItem`](CompletionItem.md) \| `Promise`\<[`CompletionItem`](CompletionItem.md)\>

Defined in: common/languages/providers/types.ts:220

#### Parameters

##### item

[`CompletionItem`](CompletionItem.md)

##### token?

`CancellationToken`

#### Returns

[`CompletionItem`](CompletionItem.md) \| `Promise`\<[`CompletionItem`](CompletionItem.md)\>
