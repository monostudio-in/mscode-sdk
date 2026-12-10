# Interface: DocumentPasteEditProvider

Defined in: common/languages/providers/extendedTypes.ts:360

## Properties

### pasteMimeTypes?

> `readonly` `optional` **pasteMimeTypes?**: readonly `string`[]

Defined in: common/languages/providers/extendedTypes.ts:361

## Methods

### provideDocumentPasteEdits()

> **provideDocumentPasteEdits**(`model`, `ranges`, `dataTransfer`, `context`, `token?`): [`DocumentPasteEdit`](DocumentPasteEdit.md) \| [`DocumentPasteEdit`](DocumentPasteEdit.md)[] \| `Promise`\<[`DocumentPasteEdit`](DocumentPasteEdit.md) \| [`DocumentPasteEdit`](DocumentPasteEdit.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:362

#### Parameters

##### model

`ModelLike`

##### ranges

readonly `IRange`[]

##### dataTransfer

`ReadonlyMap`\<`string`, `string`\>

##### context

[`DocumentPasteContext`](DocumentPasteContext.md)

##### token?

`CancellationToken`

#### Returns

[`DocumentPasteEdit`](DocumentPasteEdit.md) \| [`DocumentPasteEdit`](DocumentPasteEdit.md)[] \| `Promise`\<[`DocumentPasteEdit`](DocumentPasteEdit.md) \| [`DocumentPasteEdit`](DocumentPasteEdit.md)[]\>
