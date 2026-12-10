# Class: Selection

Defined in: common/core/selection.ts:9

A directed selection in the editor (Monaco-compatible).

## Extends

- [`Range`](Range.md)

## Implements

- [`ISelection`](../interfaces/ISelection.md)

## Constructors

### Constructor

> **new Selection**(`selectionStartLineNumber`, `selectionStartColumn`, `positionLineNumber`, `positionColumn`): `Selection`

Defined in: common/core/selection.ts:15

#### Parameters

##### selectionStartLineNumber

`number`

##### selectionStartColumn

`number`

##### positionLineNumber

`number`

##### positionColumn

`number`

#### Returns

`Selection`

#### Overrides

[`Range`](Range.md).[`constructor`](Range.md#constructor)

## Properties

### endColumn

> `readonly` **endColumn**: `number`

Defined in: common/core/range.ts:11

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`endColumn`](../interfaces/ISelection.md#endcolumn)

#### Inherited from

[`Range`](Range.md).[`endColumn`](Range.md#endcolumn)

***

### endLineNumber

> `readonly` **endLineNumber**: `number`

Defined in: common/core/range.ts:10

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`endLineNumber`](../interfaces/ISelection.md#endlinenumber)

#### Inherited from

[`Range`](Range.md).[`endLineNumber`](Range.md#endlinenumber)

***

### positionColumn

> `readonly` **positionColumn**: `number`

Defined in: common/core/selection.ts:13

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`positionColumn`](../interfaces/ISelection.md#positioncolumn)

***

### positionLineNumber

> `readonly` **positionLineNumber**: `number`

Defined in: common/core/selection.ts:12

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`positionLineNumber`](../interfaces/ISelection.md#positionlinenumber)

***

### selectionStartColumn

> `readonly` **selectionStartColumn**: `number`

Defined in: common/core/selection.ts:11

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`selectionStartColumn`](../interfaces/ISelection.md#selectionstartcolumn)

***

### selectionStartLineNumber

> `readonly` **selectionStartLineNumber**: `number`

Defined in: common/core/selection.ts:10

Selection direction: anchor → active

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`selectionStartLineNumber`](../interfaces/ISelection.md#selectionstartlinenumber)

***

### startColumn

> `readonly` **startColumn**: `number`

Defined in: common/core/range.ts:9

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`startColumn`](../interfaces/ISelection.md#startcolumn)

#### Inherited from

[`Range`](Range.md).[`startColumn`](Range.md#startcolumn)

***

### startLineNumber

> `readonly` **startLineNumber**: `number`

Defined in: common/core/range.ts:8

#### Implementation of

[`ISelection`](../interfaces/ISelection.md).[`startLineNumber`](../interfaces/ISelection.md#startlinenumber)

#### Inherited from

[`Range`](Range.md).[`startLineNumber`](Range.md#startlinenumber)

## Methods

### collapseToEnd()

> **collapseToEnd**(): [`Range`](Range.md)

Defined in: common/core/range.ts:88

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`collapseToEnd`](Range.md#collapsetoend)

***

### collapseToStart()

> **collapseToStart**(): [`Range`](Range.md)

Defined in: common/core/range.ts:79

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`collapseToStart`](Range.md#collapsetostart)

***

### containsPosition()

> **containsPosition**(`position`): `boolean`

Defined in: common/core/range.ts:39

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`containsPosition`](Range.md#containsposition)

***

### containsRange()

> **containsRange**(`range`): `boolean`

Defined in: common/core/range.ts:43

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`containsRange`](Range.md#containsrange)

***

### equalsRange()

> **equalsRange**(`other`): `boolean`

Defined in: common/core/range.ts:59

#### Parameters

##### other

`IRange`

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`equalsRange`](Range.md#equalsrange)

***

### equalsSelection()

> **equalsSelection**(`other`): `boolean`

Defined in: common/core/selection.ts:60

#### Parameters

##### other

[`ISelection`](../interfaces/ISelection.md)

#### Returns

`boolean`

***

### getDirection()

> **getDirection**(): [`SelectionDirection`](../type-aliases/SelectionDirection.md)

Defined in: common/core/selection.ts:36

#### Returns

[`SelectionDirection`](../type-aliases/SelectionDirection.md)

***

### getEndPosition()

> **getEndPosition**(): [`Position`](Position.md)

Defined in: common/core/range.ts:63

#### Returns

[`Position`](Position.md)

#### Inherited from

[`Range`](Range.md).[`getEndPosition`](Range.md#getendposition)

***

### getPosition()

> **getPosition**(): [`Position`](Position.md)

Defined in: common/core/selection.ts:32

#### Returns

[`Position`](Position.md)

***

### getSelectionStart()

> **getSelectionStart**(): [`Position`](Position.md)

Defined in: common/core/selection.ts:28

#### Returns

[`Position`](Position.md)

***

### getStartPosition()

> **getStartPosition**(): [`Position`](Position.md)

Defined in: common/core/range.ts:67

#### Returns

[`Position`](Position.md)

#### Inherited from

[`Range`](Range.md).[`getStartPosition`](Range.md#getstartposition)

***

### intersectRanges()

> **intersectRanges**(`range`): [`Range`](Range.md)

Defined in: common/core/range.ts:55

#### Parameters

##### range

`IRange`

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`intersectRanges`](Range.md#intersectranges)

***

### isEmpty()

> **isEmpty**(): `boolean`

Defined in: common/core/range.ts:35

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`isEmpty`](Range.md#isempty)

***

### plusRange()

> **plusRange**(`range`): [`Range`](Range.md)

Defined in: common/core/range.ts:51

#### Parameters

##### range

`IRange`

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`plusRange`](Range.md#plusrange)

***

### setEndPosition()

> **setEndPosition**(`endLineNumber`, `endColumn`): `Selection`

Defined in: common/core/selection.ts:46

#### Parameters

##### endLineNumber

`number`

##### endColumn

`number`

#### Returns

`Selection`

#### Overrides

[`Range`](Range.md).[`setEndPosition`](Range.md#setendposition)

***

### setStartPosition()

> **setStartPosition**(`startLineNumber`, `startColumn`): `Selection`

Defined in: common/core/selection.ts:53

#### Parameters

##### startLineNumber

`number`

##### startColumn

`number`

#### Returns

`Selection`

#### Overrides

[`Range`](Range.md).[`setStartPosition`](Range.md#setstartposition)

***

### strictContainsRange()

> **strictContainsRange**(`range`): `boolean`

Defined in: common/core/range.ts:47

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`strictContainsRange`](Range.md#strictcontainsrange)

***

### toString()

> **toString**(): `string`

Defined in: common/core/selection.ts:64

Returns a string representation of an object.

#### Returns

`string`

#### Overrides

[`Range`](Range.md).[`toString`](Range.md#tostring)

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

#### Inherited from

[`Range`](Range.md).[`compareRangesUsingEnds`](Range.md#comparerangesusingends)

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

#### Inherited from

[`Range`](Range.md).[`compareRangesUsingStarts`](Range.md#comparerangesusingstarts)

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

#### Inherited from

[`Range`](Range.md).[`containsPosition`](Range.md#containsposition-1)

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

#### Inherited from

[`Range`](Range.md).[`containsRange`](Range.md#containsrange-1)

***

### createWithDirection()

> `static` **createWithDirection**(`startLineNumber`, `startColumn`, `endLineNumber`, `endColumn`, `direction`): `Selection`

Defined in: common/core/selection.ts:68

#### Parameters

##### startLineNumber

`number`

##### startColumn

`number`

##### endLineNumber

`number`

##### endColumn

`number`

##### direction

[`SelectionDirection`](../type-aliases/SelectionDirection.md)

#### Returns

`Selection`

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

#### Inherited from

[`Range`](Range.md).[`equalsRange`](Range.md#equalsrange-1)

***

### fromPositions()

> `static` **fromPositions**(`start`, `end?`): `Selection`

Defined in: common/core/selection.ts:81

#### Parameters

##### start

[`IPosition`](../interfaces/IPosition.md)

##### end?

[`IPosition`](../interfaces/IPosition.md) = `start`

#### Returns

`Selection`

#### Overrides

[`Range`](Range.md).[`fromPositions`](Range.md#frompositions)

***

### intersectRanges()

> `static` **intersectRanges**(`a`, `b`): [`Range`](Range.md)

Defined in: common/core/range.ts:175

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`intersectRanges`](Range.md#intersectranges-1)

***

### isEmpty()

> `static` **isEmpty**(`range`): `boolean`

Defined in: common/core/range.ts:96

#### Parameters

##### range

`IRange`

#### Returns

`boolean`

#### Inherited from

[`Range`](Range.md).[`isEmpty`](Range.md#isempty-1)

***

### isIRange()

> `static` **isIRange**(`obj`): `obj is IRange`

Defined in: common/core/range.ts:233

#### Parameters

##### obj

`unknown`

#### Returns

`obj is IRange`

#### Inherited from

[`Range`](Range.md).[`isIRange`](Range.md#isirange)

***

### isISelection()

> `static` **isISelection**(`obj`): `obj is ISelection`

Defined in: common/core/selection.ts:93

#### Parameters

##### obj

`unknown`

#### Returns

`obj is ISelection`

***

### lift()

> `static` **lift**(`range`): [`Range`](Range.md)

Defined in: common/core/range.ts:223

#### Parameters

##### range

`IRange`

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`lift`](Range.md#lift)

***

### liftSelection()

> `static` **liftSelection**(`sel`): `Selection`

Defined in: common/core/selection.ts:85

#### Parameters

##### sel

[`ISelection`](../interfaces/ISelection.md)

#### Returns

`Selection`

***

### plusRange()

> `static` **plusRange**(`a`, `b`): [`Range`](Range.md)

Defined in: common/core/range.ts:146

#### Parameters

##### a

`IRange`

##### b

`IRange`

#### Returns

[`Range`](Range.md)

#### Inherited from

[`Range`](Range.md).[`plusRange`](Range.md#plusrange-1)

***

### selectionsEqual()

> `static` **selectionsEqual**(`a`, `b`): `boolean`

Defined in: common/core/selection.ts:103

#### Parameters

##### a

[`ISelection`](../interfaces/ISelection.md)

##### b

[`ISelection`](../interfaces/ISelection.md)

#### Returns

`boolean`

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

#### Inherited from

[`Range`](Range.md).[`strictContainsRange`](Range.md#strictcontainsrange-1)
