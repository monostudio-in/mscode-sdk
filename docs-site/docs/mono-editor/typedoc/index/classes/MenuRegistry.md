# Class: MenuRegistry

Defined in: platform/menus/MenuRegistry.ts:72

Monaco-style declarative menu registry (`menus.register(entry)`).
Entries can be registered in any order and are sorted by `group` (lexicographically)
then `order` (numerically), filtered by `when`, and enabled-checked via `enabledWhen`.

## Constructors

### Constructor

> **new MenuRegistry**(): `MenuRegistry`

#### Returns

`MenuRegistry`

## Methods

### getEntries()

> **getEntries**(`menuId`, `ctx`): [`ResolvedMenuEntry`](../interfaces/ResolvedMenuEntry.md)[]

Defined in: platform/menus/MenuRegistry.ts:107

#### Parameters

##### menuId

`string`

##### ctx

[`MenuEvalContext`](../interfaces/MenuEvalContext.md)

#### Returns

[`ResolvedMenuEntry`](../interfaces/ResolvedMenuEntry.md)[]

***

### getGroupedEntries()

> **getGroupedEntries**(`menuId`, `ctx`): [`ResolvedMenuGroup`](../interfaces/ResolvedMenuGroup.md)[]

Defined in: platform/menus/MenuRegistry.ts:126

#### Parameters

##### menuId

`string`

##### ctx

[`MenuEvalContext`](../interfaces/MenuEvalContext.md)

#### Returns

[`ResolvedMenuGroup`](../interfaces/ResolvedMenuGroup.md)[]

***

### onDidChange()

> **onDidChange**(`listener`): `MonoDisposable`

Defined in: platform/menus/MenuRegistry.ts:140

#### Parameters

##### listener

() => `void`

#### Returns

`MonoDisposable`

***

### register()

> **register**(`entry`): `MonoDisposable`

Defined in: platform/menus/MenuRegistry.ts:77

#### Parameters

##### entry

[`MonoMenuEntry`](../interfaces/MonoMenuEntry.md)

#### Returns

`MonoDisposable`
