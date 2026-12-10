# Interface: MonoMenuEntry

Defined in: platform/menus/MenuRegistry.ts:17

## Properties

### args?

> `optional` **args?**: `unknown`[]

Defined in: platform/menus/MenuRegistry.ts:21

***

### command

> **command**: `string`

Defined in: platform/menus/MenuRegistry.ts:20

***

### enabledWhen?

> `optional` **enabledWhen?**: `string` \| ((`ctx`) => `boolean`)

Defined in: platform/menus/MenuRegistry.ts:31

Enabled predicate: shown disabled/greyed-out when false.

***

### group

> **group**: `string`

Defined in: platform/menus/MenuRegistry.ts:25

Lexicographically sorted group name (e.g. '1_navigation', '2_modification', '9_cutcopypaste').

***

### icon?

> `optional` **icon?**: `string`

Defined in: platform/menus/MenuRegistry.ts:23

***

### id

> **id**: `string`

Defined in: platform/menus/MenuRegistry.ts:18

***

### menu

> **menu**: `string`

Defined in: platform/menus/MenuRegistry.ts:19

***

### order?

> `optional` **order?**: `number`

Defined in: platform/menus/MenuRegistry.ts:27

Numeric sort order within the group (lower first).

***

### title

> **title**: `string`

Defined in: platform/menus/MenuRegistry.ts:22

***

### touchToolbar?

> `optional` **touchToolbar?**: `"inline"` \| `"overflow"`

Defined in: platform/menus/MenuRegistry.ts:33

Horizontal touch bar placement: inline icon or overflow "More" vertical page.

***

### when?

> `optional` **when?**: `string` \| ((`ctx`) => `boolean`)

Defined in: platform/menus/MenuRegistry.ts:29

Visibility predicate: hidden (not shown) when false.
