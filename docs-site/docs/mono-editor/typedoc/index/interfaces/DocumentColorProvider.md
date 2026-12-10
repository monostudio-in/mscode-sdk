# Interface: DocumentColorProvider

Defined in: common/languages/providers/types.ts:336

## Methods

### provideColorPresentations()?

> `optional` **provideColorPresentations**(`model`, `colorInfo`, `token?`): [`IColorPresentation`](IColorPresentation.md)[] \| `Promise`\<[`IColorPresentation`](IColorPresentation.md)[]\>

Defined in: common/languages/providers/types.ts:341

#### Parameters

##### model

`ModelLike`

##### colorInfo

[`IColorInformation`](IColorInformation.md)

##### token?

`CancellationToken`

#### Returns

[`IColorPresentation`](IColorPresentation.md)[] \| `Promise`\<[`IColorPresentation`](IColorPresentation.md)[]\>

***

### provideDocumentColors()

> **provideDocumentColors**(`model`, `token?`): [`IColorInformation`](IColorInformation.md)[] \| `Promise`\<[`IColorInformation`](IColorInformation.md)[]\>

Defined in: common/languages/providers/types.ts:337

#### Parameters

##### model

`ModelLike`

##### token?

`CancellationToken`

#### Returns

[`IColorInformation`](IColorInformation.md)[] \| `Promise`\<[`IColorInformation`](IColorInformation.md)[]\>
