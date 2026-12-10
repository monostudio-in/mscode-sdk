# Interface: IDiffComputationOptions

Defined in: common/diff/myersDiff.ts:67

## Properties

### computeCharChanges?

> `optional` **computeCharChanges?**: `boolean`

Defined in: common/diff/myersDiff.ts:79

Compute character-level highlights inside modified blocks. Default `true`.

***

### computeMoves?

> `optional` **computeMoves?**: `boolean`

Defined in: common/diff/myersDiff.ts:77

Detect moved code blocks (>= 2 lines). Default `false`.

***

### diffAlgorithm?

> `optional` **diffAlgorithm?**: `"advanced"` \| `"legacy"`

Defined in: common/diff/myersDiff.ts:75

Diff algorithm selector. Default `'advanced'`.

***

### ignoreTrimWhitespace?

> `optional` **ignoreTrimWhitespace?**: `boolean`

Defined in: common/diff/myersDiff.ts:69

Ignore leading & trailing whitespace differences per line. Default `true`.

***

### maxComputationTime?

> `optional` **maxComputationTime?**: `number`

Defined in: common/diff/myersDiff.ts:71

Time budget in ms before setting `quitEarly = true`. Default `5000` (0 = unlimited).

***

### maxComputationTimeMs?

> `optional` **maxComputationTimeMs?**: `number`

Defined in: common/diff/myersDiff.ts:73

Alias for `maxComputationTime`.
