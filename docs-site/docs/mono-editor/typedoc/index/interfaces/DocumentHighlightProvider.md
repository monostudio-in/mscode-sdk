# Interface: DocumentHighlightProvider

Defined in: common/languages/providers/extendedTypes.ts:181

## Methods

### provideDocumentHighlights()

> **provideDocumentHighlights**(`model`, `position`, `token?`): [`DocumentHighlight`](DocumentHighlight.md)[] \| `Promise`\<[`DocumentHighlight`](DocumentHighlight.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:182

#### Parameters

##### model

`ModelLike`

##### position

[`IPosition`](IPosition.md)

##### token?

`CancellationToken`

#### Returns

[`DocumentHighlight`](DocumentHighlight.md)[] \| `Promise`\<[`DocumentHighlight`](DocumentHighlight.md)[]\>
