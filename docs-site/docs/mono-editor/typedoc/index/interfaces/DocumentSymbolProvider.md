# Interface: DocumentSymbolProvider

Defined in: common/languages/providers/extendedTypes.ts:238

## Properties

### displayName?

> `optional` **displayName?**: `string`

Defined in: common/languages/providers/extendedTypes.ts:239

## Methods

### provideDocumentSymbols()

> **provideDocumentSymbols**(`model`, `token?`): [`DocumentSymbol`](DocumentSymbol.md)[] \| `Promise`\<[`DocumentSymbol`](DocumentSymbol.md)[]\>

Defined in: common/languages/providers/extendedTypes.ts:240

#### Parameters

##### model

`ModelLike`

##### token?

`CancellationToken`

#### Returns

[`DocumentSymbol`](DocumentSymbol.md)[] \| `Promise`\<[`DocumentSymbol`](DocumentSymbol.md)[]\>
