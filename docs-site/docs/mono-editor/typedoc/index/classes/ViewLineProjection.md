# Class: ViewLineProjection

Defined in: common/viewModel/ViewLineProjection.ts:87

Unified model-line <-> visual-row projection layer powering both Code Folding
and Word Wrap simultaneously.

- Fast O(1) identity path when `wordWrap === 'off'` and no folds are collapsed.
- Cached projection arrays invalidated only on model edit, fold toggle, resize, or option change.

## Constructors

### Constructor

> **new ViewLineProjection**(): `ViewLineProjection`

#### Returns

`ViewLineProjection`

## Methods

### getVisualLine()

> **getVisualLine**(`visualRow`): [`VisualLine`](../interfaces/VisualLine.md)

Defined in: common/viewModel/ViewLineProjection.ts:312

#### Parameters

##### visualRow

`number`

#### Returns

[`VisualLine`](../interfaces/VisualLine.md)

***

### getVisualLineCount()

> **getVisualLineCount**(): `number`

Defined in: common/viewModel/ViewLineProjection.ts:308

#### Returns

`number`

***

### getVisualLinesForModelLine()

> **getVisualLinesForModelLine**(`modelLine`): [`VisualLine`](../interfaces/VisualLine.md)[]

Defined in: common/viewModel/ViewLineProjection.ts:371

Returns all non-virtual visual rows belonging to `modelLine` (empty if line is folded/hidden).

#### Parameters

##### modelLine

`number`

#### Returns

[`VisualLine`](../interfaces/VisualLine.md)[]

***

### invalidate()

> **invalidate**(): `void`

Defined in: common/viewModel/ViewLineProjection.ts:300

#### Returns

`void`

***

### isIdentity()

> **isIdentity**(): `boolean`

Defined in: common/viewModel/ViewLineProjection.ts:304

#### Returns

`boolean`

***

### modelLineToFirstVisualRow()

> **modelLineToFirstVisualRow**(`modelLine`): `number`

Defined in: common/viewModel/ViewLineProjection.ts:332

Returns the first visible visual row for `modelLine` (or nearest preceding visible line if folded).

#### Parameters

##### modelLine

`number`

#### Returns

`number`

***

### modelToVisual()

> **modelToVisual**(`modelLine`, `column`): `object`

Defined in: common/viewModel/ViewLineProjection.ts:347

Maps a 1-based `(modelLine, column)` to its exact visual row & segment.

#### Parameters

##### modelLine

`number`

##### column

`number`

#### Returns

`object`

##### visualLine

> **visualLine**: [`VisualLine`](../interfaces/VisualLine.md)

##### visualRow

> **visualRow**: `number`

***

### sync()

> **sync**(`params`): `void`

Defined in: common/viewModel/ViewLineProjection.ts:95

#### Parameters

##### params

`ProjectionParams`

#### Returns

`void`
