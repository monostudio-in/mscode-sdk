# Class: OutlineScopeFinder

Defined in: common/viewModel/markdownSticky.ts:207

Scope finder backed by `DocumentSymbolProvider` hierarchy (`outlineModel`).

## Implements

- [`IScopeFinder`](../interfaces/IScopeFinder.md)

## Constructors

### Constructor

> **new OutlineScopeFinder**(`model`, `symbols?`): `OutlineScopeFinder`

Defined in: common/viewModel/markdownSticky.ts:213

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### symbols?

readonly [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[] = `[]`

#### Returns

`OutlineScopeFinder`

## Methods

### chain()

> **chain**(`n`): readonly `Scope`[]

Defined in: common/viewModel/markdownSticky.ts:291

#### Parameters

##### n

`number`

#### Returns

readonly `Scope`[]

#### Implementation of

[`IScopeFinder`](../interfaces/IScopeFinder.md).[`chain`](../interfaces/IScopeFinder.md#chain)

***

### hasScopes()

> **hasScopes**(): `boolean`

Defined in: common/viewModel/markdownSticky.ts:282

#### Returns

`boolean`

***

### headers()

> **headers**(`probeLine`, `maxLines`): `StickyHeaders`

Defined in: common/viewModel/markdownSticky.ts:321

#### Parameters

##### probeLine

`number`

##### maxLines

`number`

#### Returns

`StickyHeaders`

#### Implementation of

[`IScopeFinder`](../interfaces/IScopeFinder.md).[`headers`](../interfaces/IScopeFinder.md#headers)

***

### headersForRows()

> **headersForRows**(`probeRow`, `maxLines`, `rowToModelLine`, `isLineHidden?`): `StickyHeaders`

Defined in: common/viewModel/markdownSticky.ts:306

#### Parameters

##### probeRow

`number`

##### maxLines

`number`

##### rowToModelLine

(`visualRow`) => `number`

##### isLineHidden?

(`lineNumber`) => `boolean`

#### Returns

`StickyHeaders`

#### Implementation of

[`IScopeFinder`](../interfaces/IScopeFinder.md).[`headersForRows`](../interfaces/IScopeFinder.md#headersforrows)

***

### invalidate()

> **invalidate**(): `void`

Defined in: common/viewModel/markdownSticky.ts:286

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: common/viewModel/markdownSticky.ts:227

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`

***

### setSymbols()

> **setSymbols**(`symbols`): `void`

Defined in: common/viewModel/markdownSticky.ts:236

#### Parameters

##### symbols

readonly [`DocumentSymbol`](../interfaces/DocumentSymbol.md)[]

#### Returns

`void`

***

### sync()

> **sync**(`model`, `_tabSize?`): `void`

Defined in: common/viewModel/markdownSticky.ts:218

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### \_tabSize?

`number`

#### Returns

`void`
