# Class: ContextKeyService

Defined in: platform/commands/ContextKeyService.ts:8

Monaco-compatible ContextKeyService.
Supports: key, !key, key == value, key != value, a && b, a || b, and nested parentheses.

## Constructors

### Constructor

> **new ContextKeyService**(): `ContextKeyService`

#### Returns

`ContextKeyService`

## Methods

### createKey()

> **createKey**(`key`, `defaultValue`): `object`

Defined in: platform/commands/ContextKeyService.ts:23

#### Parameters

##### key

`string`

##### defaultValue

`MonoContextKeyValue`

#### Returns

`object`

##### get

> **get**: () => `MonoContextKeyValue`

###### Returns

`MonoContextKeyValue`

##### reset

> **reset**: () => `void`

###### Returns

`void`

##### set

> **set**: (`v`) => `void`

###### Parameters

###### v

`MonoContextKeyValue`

###### Returns

`void`

***

### get()

> **get**(`key`): `MonoContextKeyValue`

Defined in: platform/commands/ContextKeyService.ts:19

#### Parameters

##### key

`string`

#### Returns

`MonoContextKeyValue`

***

### match()

> **match**(`when?`): `boolean`

Defined in: platform/commands/ContextKeyService.ts:42

Evaluate when-clause string or fn. Empty/undefined → true.

#### Parameters

##### when?

`string` \| (() => `boolean`)

#### Returns

`boolean`

***

### onDidChange()

> **onDidChange**(`listener`): `MonoDisposable`

Defined in: platform/commands/ContextKeyService.ts:36

#### Parameters

##### listener

() => `void`

#### Returns

`MonoDisposable`

***

### set()

> **set**(`key`, `value`): `void`

Defined in: platform/commands/ContextKeyService.ts:12

#### Parameters

##### key

`string`

##### value

`MonoContextKeyValue`

#### Returns

`void`
