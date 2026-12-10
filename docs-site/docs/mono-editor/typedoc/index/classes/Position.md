# Class: Position

Defined in: common/core/position.ts:6

A 1-based position in the editor (Monaco-compatible).

## Implements

- [`IPosition`](../interfaces/IPosition.md)

## Constructors

### Constructor

> **new Position**(`lineNumber`, `column`): `Position`

Defined in: common/core/position.ts:10

#### Parameters

##### lineNumber

`number`

##### column

`number`

#### Returns

`Position`

## Properties

### column

> `readonly` **column**: `number`

Defined in: common/core/position.ts:8

#### Implementation of

[`IPosition`](../interfaces/IPosition.md).[`column`](../interfaces/IPosition.md#column)

***

### lineNumber

> `readonly` **lineNumber**: `number`

Defined in: common/core/position.ts:7

#### Implementation of

[`IPosition`](../interfaces/IPosition.md).[`lineNumber`](../interfaces/IPosition.md#linenumber)

## Methods

### clone()

> **clone**(): `Position`

Defined in: common/core/position.ts:36

#### Returns

`Position`

***

### delta()

> **delta**(`deltaLineNumber?`, `deltaColumn?`): `Position`

Defined in: common/core/position.ts:20

#### Parameters

##### deltaLineNumber?

`number` = `0`

##### deltaColumn?

`number` = `0`

#### Returns

`Position`

***

### equals()

> **equals**(`other`): `boolean`

Defined in: common/core/position.ts:24

#### Parameters

##### other

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### isBefore()

> **isBefore**(`other`): `boolean`

Defined in: common/core/position.ts:28

#### Parameters

##### other

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### isBeforeOrEqual()

> **isBeforeOrEqual**(`other`): `boolean`

Defined in: common/core/position.ts:32

#### Parameters

##### other

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### toString()

> **toString**(): `string`

Defined in: common/core/position.ts:40

Returns a string representation of an object.

#### Returns

`string`

***

### with()

> **with**(`newLineNumber?`, `newColumn?`): `Position`

Defined in: common/core/position.ts:15

#### Parameters

##### newLineNumber?

`number` = `...`

##### newColumn?

`number` = `...`

#### Returns

`Position`

***

### compare()

> `static` **compare**(`a`, `b`): `number`

Defined in: common/core/position.ts:61

#### Parameters

##### a

[`IPosition`](../interfaces/IPosition.md)

##### b

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`number`

***

### equals()

> `static` **equals**(`a`, `b`): `boolean`

Defined in: common/core/position.ts:44

#### Parameters

##### a

[`IPosition`](../interfaces/IPosition.md)

##### b

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### isBefore()

> `static` **isBefore**(`a`, `b`): `boolean`

Defined in: common/core/position.ts:49

#### Parameters

##### a

[`IPosition`](../interfaces/IPosition.md)

##### b

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### isBeforeOrEqual()

> `static` **isBeforeOrEqual**(`a`, `b`): `boolean`

Defined in: common/core/position.ts:55

#### Parameters

##### a

[`IPosition`](../interfaces/IPosition.md)

##### b

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`boolean`

***

### isIPosition()

> `static` **isIPosition**(`obj`): `obj is IPosition`

Defined in: common/core/position.ts:71

#### Parameters

##### obj

`unknown`

#### Returns

`obj is IPosition`

***

### lift()

> `static` **lift**(`pos`): `Position`

Defined in: common/core/position.ts:67

#### Parameters

##### pos

[`IPosition`](../interfaces/IPosition.md)

#### Returns

`Position`
