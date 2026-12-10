# Class: Uri

Defined in: common/core/uri.ts:14

Lightweight Monaco-compatible URI value object.

## Constructors

### Constructor

> **new Uri**(`scheme`, `authority?`, `path?`, `query?`, `fragment?`): `Uri`

Defined in: common/core/uri.ts:21

#### Parameters

##### scheme

`string`

##### authority?

`string` = `''`

##### path?

`string` = `''`

##### query?

`string` = `''`

##### fragment?

`string` = `''`

#### Returns

`Uri`

## Properties

### authority

> `readonly` **authority**: `string`

Defined in: common/core/uri.ts:16

***

### fragment

> `readonly` **fragment**: `string`

Defined in: common/core/uri.ts:19

***

### path

> `readonly` **path**: `string`

Defined in: common/core/uri.ts:17

***

### query

> `readonly` **query**: `string`

Defined in: common/core/uri.ts:18

***

### scheme

> `readonly` **scheme**: `string`

Defined in: common/core/uri.ts:15

## Accessors

### fsPath

#### Get Signature

> **get** **fsPath**(): `string`

Defined in: common/core/uri.ts:29

##### Returns

`string`

## Methods

### toJSON()

> **toJSON**(): [`UriComponents`](../interfaces/UriComponents.md)

Defined in: common/core/uri.ts:62

#### Returns

[`UriComponents`](../interfaces/UriComponents.md)

***

### toString()

> **toString**(`_skipEncoding?`): `string`

Defined in: common/core/uri.ts:49

#### Parameters

##### \_skipEncoding?

`boolean` = `false`

#### Returns

`string`

***

### with()

> **with**(`change`): `Uri`

Defined in: common/core/uri.ts:33

#### Parameters

##### change

###### authority?

`string`

###### fragment?

`string`

###### path?

`string`

###### query?

`string`

###### scheme?

`string`

#### Returns

`Uri`

***

### file()

> `static` **file**(`path`): `Uri`

Defined in: common/core/uri.ts:78

#### Parameters

##### path

`string`

#### Returns

`Uri`

***

### from()

> `static` **from**(`components`): `Uri`

Defined in: common/core/uri.ts:83

#### Parameters

##### components

[`UriComponents`](../interfaces/UriComponents.md)

#### Returns

`Uri`

***

### isUri()

> `static` **isUri**(`thing`): `thing is Uri`

Defined in: common/core/uri.ts:93

#### Parameters

##### thing

`unknown`

#### Returns

`thing is Uri`

***

### parse()

> `static` **parse**(`value`): `Uri`

Defined in: common/core/uri.ts:72

#### Parameters

##### value

`string`

#### Returns

`Uri`
