# Class: MarkdownScopeFinder

Defined in: common/viewModel/markdownSticky.ts:128

Scope finder for Markdown documents: pins active `#` -> `##` -> `###` heading hierarchy.

## Implements

- [`IScopeFinder`](../interfaces/IScopeFinder.md)

## Constructors

### Constructor

> **new MarkdownScopeFinder**(`model`): `MarkdownScopeFinder`

Defined in: common/viewModel/markdownSticky.ts:133

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`MarkdownScopeFinder`

## Methods

### chain()

> **chain**(`n`): readonly `Scope`[]

Defined in: common/viewModel/markdownSticky.ts:150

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

Defined in: common/viewModel/markdownSticky.ts:181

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

Defined in: common/viewModel/markdownSticky.ts:165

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

Defined in: common/viewModel/markdownSticky.ts:146

#### Returns

`void`

***

### sync()

> **sync**(`model`, `_tabSize?`): `void`

Defined in: common/viewModel/markdownSticky.ts:137

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### \_tabSize?

`number`

#### Returns

`void`
