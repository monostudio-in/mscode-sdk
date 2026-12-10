# Class: StructureScopeFinder

Defined in: common/viewModel/markdownSticky.ts:333

S6: Scope finder backed directly by `StructureTree` (used when no LSP symbols exist).

## Implements

- [`IScopeFinder`](../interfaces/IScopeFinder.md)

## Constructors

### Constructor

> **new StructureScopeFinder**(`model`, `getScopes`): `StructureScopeFinder`

Defined in: common/viewModel/markdownSticky.ts:337

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### getScopes

() => readonly `Scope`[]

#### Returns

`StructureScopeFinder`

## Methods

### chain()

> **chain**(`n`): readonly `Scope`[]

Defined in: common/viewModel/markdownSticky.ts:346

#### Parameters

##### n

`number`

#### Returns

readonly `Scope`[]

#### Implementation of

[`IScopeFinder`](../interfaces/IScopeFinder.md).[`chain`](../interfaces/IScopeFinder.md#chain)

***

### headers()

> **headers**(`probeLine`, `maxLines`): `StickyHeaders`

Defined in: common/viewModel/markdownSticky.ts:377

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

Defined in: common/viewModel/markdownSticky.ts:362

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

### sync()

> **sync**(`model`): `void`

Defined in: common/viewModel/markdownSticky.ts:342

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`
