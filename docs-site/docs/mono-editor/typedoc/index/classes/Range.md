# Class: Range

Defined in: common/core/range.ts:7

A 1-based range in the editor (Monaco-compatible).

## Extended by

- [`Selection`](Selection.md)

## Implements

- `IRange`

## Constructors

### Constructor

> **new Range**(`startLineNumber`, `startColumn`, `endLineNumber`, `endColumn`): `Range`

Defined in: common/core/range.ts:13

#### Parameters

##### startLineNumber

`number`

##### startColumn

`number`

##### endLineNumber

`number`

##### endColumn

`number`

#### Returns

`Range`

## Properties

### endColumn

> `readonly` **endColumn**: `number`

Defined in: common/core/range.ts:11

#### Implementation of

`IRange.endColumn`

***

### endLineNumber

> `readonly` **endLineNumber**: `number`

Defined in: common/core/range.ts:10

#### Implementation of

`IRange.endLineNumber`

***

### startColumn

> `readonly` **startColumn**: `number`

Defined in: common/core/range.ts:9

#### Implementation of

`IRange.startColumn`

***

### startLineNumber

> `readonly` **startLineNumber**: `number`

Defined in: common/core/range.ts:8

#### Implementation of

`IRange.startLineNumber`

## Methods

### collapseToEnd()

> **collapseToEnd**(): `Range`

Defined in: common/core/range.ts:88

#### Returns

`Range`

***

### collapseToStart()

> **collapseToStart**(): `Range`

Defined in: common/core/range.ts:79

#### Returns

`Range`

***

### containsPosition()

> **containsPosition**(`position`): `boolean`

Defined in: common/core/range.ts:39

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### containsRange()

> **containsRange**(`range`): `boolean`

Defined in: common/core/range.ts:43

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

***

### equalsRange()

> **equalsRange**(`other`): `boolean`

Defined in: common/core/range.ts:59

#### Parameters

##### other

`IRange`

#### Returns

`boolean`

***

### getEndPosition()

> **getEndPosition**(): [`Position`](Position.md)

Defined in: common/core/range.ts:63

#### Returns

[`Position`](Position.md)

***

### getStartPosition()

> **getStartPosition**(): [`Position`](Position.md)

Defined in: common/core/range.ts:67

#### Returns

[`Position`](Position.md)

***

### intersectRanges()

> **intersectRanges**(`range`): `Range`

Defined in: common/core/range.ts:55

#### Parameters

##### range

`IRange`

#### Returns

`Range`

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: common/core/range.ts:35

#### Returns

`boolean`

***

### plusRange()

> **plusRange**(`range`): `Range`

Defined in: common/core/range.ts:51

#### Parameters

##### range

`IRange`

#### Returns

`Range`

***

### setEndPosition()

> **setEndPosition**(`endLineNumber`, `endColumn`): `Range`

Defined in: common/core/range.ts:71

#### Parameters

##### endLineNumber

`number`

##### endColumn

`number`

#### Returns

`Range`

***

### setStartPosition()

> **setStartPosition**(`startLineNumber`, `startColumn`): `Range`

Defined in: common/core/range.ts:75

#### Parameters

##### startLineNumber

`number`

##### startColumn

`number`

#### Returns

`Range`

***

### strictContainsRange()

> **strictContainsRange**(`range`): `boolean`

Defined in: common/core/range.ts:47

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

***

### toString()

> **toString**(): `string`

Defined in: common/core/range.ts:92

Returns a string representation of an object.

#### Returns

`string`

***

### compareRangesUsingEnds()

> `static` **compareRangesUsingEnds**(`a`, `b`): `number`

Defined in: common/core/range.ts:254

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

`number`

***

### compareRangesUsingStarts()

> `static` **compareRangesUsingStarts**(`a`, `b`): `number`

Defined in: common/core/range.ts:244

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

`number`

***

### containsPosition()

> `static` **containsPosition**(`range`, `position`): `boolean`

Defined in: common/core/range.ts:100

#### Parameters

##### range

`IRange`

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### containsRange()

> `static` **containsRange**(`range`, `otherRange`): `boolean`

Defined in: common/core/range.ts:113

#### Parameters

##### range

`IRange`

##### otherRange

`IRange`

#### Returns

`boolean`

***

### equalsRange()

> `static` **equalsRange**(`a`, `b`): `boolean`

Defined in: common/core/range.ts:207

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

`boolean`

***

### fromPositions()

> `static` **fromPositions**(`start`, `end?`): `Range`

Defined in: common/core/range.ts:219

#### Parameters

##### start

[`IPosition`](../interfaces/IPosition.md)

##### end?

[`IPosition`](../interfaces/IPosition.md) = `start`

#### Returns

`Range`

***

### intersectRanges()

> `static` **intersectRanges**(`a`, `b`): `Range`

Defined in: common/core/range.ts:175

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

`Range`

***

### isEmpty()

> `static` **isEmpty**(`range`): `boolean`

Defined in: common/core/range.ts:96

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

***

### isIRange()

> `static` **isIRange**(`obj`): `obj is IRange`

Defined in: common/core/range.ts:233

#### Parameters

##### obj

`unknown`

#### Returns

`obj is IRange`

***

### lift()

> `static` **lift**(`range`): `Range`

Defined in: common/core/range.ts:223

#### Parameters

##### range

`IRange`

#### Returns

`Range`

***

### plusRange()

> `static` **plusRange**(`a`, `b`): `Range`

Defined in: common/core/range.ts:146

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

`Range`

***

### strictContainsRange()

> `static` **strictContainsRange**(`range`, `otherRange`): `boolean`

Defined in: common/core/range.ts:141

#### Parameters

##### range

`IRange`

##### otherRange

`IRange`

#### Returns

`boolean`
