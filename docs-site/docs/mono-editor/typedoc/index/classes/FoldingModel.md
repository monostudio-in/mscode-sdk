# Class: FoldingModel

Defined in: common/viewModel/FoldingModel.ts:100

## Constructors

### Constructor

> **new FoldingModel**(`model`): `FoldingModel`

Defined in: common/viewModel/FoldingModel.ts:113

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`FoldingModel`

## Methods

### fold()

> **fold**(`startLine`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:297

#### Parameters

##### startLine

`number`

#### Returns

`boolean`

***

### foldAll()

> **foldAll**(): `boolean`

Defined in: common/viewModel/FoldingModel.ts:337

#### Returns

`boolean`

***

### foldAtLine()

> **foldAtLine**(`lineNumber`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:313

Fold the innermost range enclosing `lineNumber` (or starting on `lineNumber`).

#### Parameters

##### lineNumber

`number`

#### Returns

`boolean`

***

### foldImports()

> **foldImports**(): `boolean`

Defined in: common/viewModel/FoldingModel.ts:349

#### Returns

`boolean`

***

### getCollapsed()

> **getCollapsed**(): `Map`\<`number`, `number`\>

Defined in: common/viewModel/FoldingModel.ts:376

#### Returns

`Map`\<`number`, `number`\>

***

### getCollapsedLines()

> **getCollapsedLines**(): `number`[]

Defined in: common/viewModel/FoldingModel.ts:380

#### Returns

`number`[]

***

### getFoldedCount()

> **getFoldedCount**(): `number`

Defined in: common/viewModel/FoldingModel.ts:284

#### Returns

`number`

***

### getRangeAt()

> **getRangeAt**(`startLine`): [`FoldingRange`](../interfaces/FoldingRange.md)

Defined in: common/viewModel/FoldingModel.ts:268

#### Parameters

##### startLine

`number`

#### Returns

[`FoldingRange`](../interfaces/FoldingRange.md)

***

### getRanges()

> **getRanges**(): [`FoldingRange`](../interfaces/FoldingRange.md)[]

Defined in: common/viewModel/FoldingModel.ts:264

#### Returns

[`FoldingRange`](../interfaces/FoldingRange.md)[]

***

### getStrategy()

> **getStrategy**(): [`FoldingStrategy`](../type-aliases/FoldingStrategy.md)

Defined in: common/viewModel/FoldingModel.ts:129

#### Returns

[`FoldingStrategy`](../type-aliases/FoldingStrategy.md)

***

### getVersion()

> **getVersion**(): `number`

Defined in: common/viewModel/FoldingModel.ts:118

#### Returns

`number`

***

### hasCollapsed()

> **hasCollapsed**(): `boolean`

Defined in: common/viewModel/FoldingModel.ts:280

#### Returns

`boolean`

***

### isCollapsed()

> **isCollapsed**(`startLine`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:276

#### Parameters

##### startLine

`number`

#### Returns

`boolean`

***

### isFoldable()

> **isFoldable**(`startLine`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:272

#### Parameters

##### startLine

`number`

#### Returns

`boolean`

***

### isLineHidden()

> **isLineHidden**(`line`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:369

Lines hidden by folds (exclusive of start header line).

#### Parameters

##### line

`number`

#### Returns

`boolean`

***

### restoreCollapsedLines()

> **restoreCollapsedLines**(`startLines`): `void`

Defined in: common/viewModel/FoldingModel.ts:384

#### Parameters

##### startLines

readonly `number`[]

#### Returns

`void`

***

### setMaxLines()

> **setMaxLines**(`maxLines`): `void`

Defined in: common/viewModel/FoldingModel.ts:133

#### Parameters

##### maxLines

`number`

#### Returns

`void`

***

### setModel()

> **setModel**(`model`, `collapsedLines?`): `void`

Defined in: common/viewModel/FoldingModel.ts:393

#### Parameters

##### model

[`TextModel`](TextModel.md)

##### collapsedLines?

readonly `number`[]

#### Returns

`void`

***

### setStrategy()

> **setStrategy**(`strategy`): `void`

Defined in: common/viewModel/FoldingModel.ts:122

#### Parameters

##### strategy

[`FoldingStrategy`](../type-aliases/FoldingStrategy.md)

#### Returns

`void`

***

### setStructureRangesProvider()

> **setStructureRangesProvider**(`provider`): `void`

Defined in: common/viewModel/FoldingModel.ts:140

#### Parameters

##### provider

() => [`FoldingRange`](../interfaces/FoldingRange.md)[]

#### Returns

`void`

***

### toggle()

> **toggle**(`startLine`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:288

#### Parameters

##### startLine

`number`

#### Returns

`boolean`

***

### unfold()

> **unfold**(`startLine`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:305

#### Parameters

##### startLine

`number`

#### Returns

`boolean`

***

### unfoldAll()

> **unfoldAll**(): `boolean`

Defined in: common/viewModel/FoldingModel.ts:361

#### Returns

`boolean`

***

### unfoldContaining()

> **unfoldContaining**(`lineNumber`): `boolean`

Defined in: common/viewModel/FoldingModel.ts:325

Unfold any collapsed fold starting at or containing `lineNumber`.

#### Parameters

##### lineNumber

`number`

#### Returns

`boolean`

***

### update()

> **update**(`modelLike?`, `opts?`): `Promise`\<`boolean`\>

Defined in: common/viewModel/FoldingModel.ts:174

Async recompute that queries registered `FoldingRangeProvider`s when strategy === 'auto'.
Non-empty provider result for the current model version replaces the built-in set;
empty / error / stale / timeout keeps the built-in set.

#### Parameters

##### modelLike?

`ModelLike`

##### opts?

###### timeoutMs?

`number`

#### Returns

`Promise`\<`boolean`\>

***

### updateSync()

> **updateSync**(): `boolean`

Defined in: common/viewModel/FoldingModel.ts:165

Synchronous recompute (structure engine or indentation) for instant paint.

#### Returns

`boolean`
