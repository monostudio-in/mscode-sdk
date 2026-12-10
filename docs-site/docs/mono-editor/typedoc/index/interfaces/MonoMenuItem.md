# Interface: MonoMenuItem

Defined in: common/config/menuTypes.ts:20

Monaco-style contribution item.
- `visible` / `enabled` can be predicates → dynamic menus
- `addItem` / `removeItem` / `setItems` on the editor API

## Properties

### action?

> `optional` **action?**: (`ctx`) => `void` \| `Promise`\<`void`\>

Defined in: common/config/menuTypes.ts:30

Custom handler; built-ins have defaults if omitted

#### Parameters

##### ctx

[`MonoMenuContext`](MonoMenuContext.md)

#### Returns

`void` \| `Promise`\<`void`\>

***

### enabled?

> `optional` **enabled?**: `boolean` \| ((`ctx`) => `boolean`)

Defined in: common/config/menuTypes.ts:26

***

### icon

> **icon**: `string`

Defined in: common/config/menuTypes.ts:23

Inline SVG markup (icon only — no text label in default skin)

***

### id

> **id**: [`MonoMenuItemId`](../type-aliases/MonoMenuItemId.md)

Defined in: common/config/menuTypes.ts:21

***

### label?

> `optional` **label?**: `string`

Defined in: common/config/menuTypes.ts:25

Optional accessibility label

***

### order?

> `optional` **order?**: `number`

Defined in: common/config/menuTypes.ts:32

Sort order ascending (default 100)

***

### visible?

> `optional` **visible?**: `boolean` \| ((`ctx`) => `boolean`)

Defined in: common/config/menuTypes.ts:28

Hide entirely (preferred over disabled for copy/cut when empty)
