# Interface: IScopeFinder

Defined in: common/viewModel/StickyScroll.ts:54

## Methods

### chain()

> **chain**(`lineNumber`): readonly `Scope`[]

Defined in: common/viewModel/StickyScroll.ts:55

#### Parameters

##### lineNumber

`number`

#### Returns

readonly `Scope`[]

***

### headers()

> **headers**(`probeLine`, `maxLines`): `StickyHeaders`

Defined in: common/viewModel/StickyScroll.ts:56

#### Parameters

##### probeLine

`number`

##### maxLines

`number`

#### Returns

`StickyHeaders`

***

### headersForRows()

> **headersForRows**(`probeRow`, `maxLines`, `rowToModelLine`, `isLineHidden?`): `StickyHeaders`

Defined in: common/viewModel/StickyScroll.ts:57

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
