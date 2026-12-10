# Interface: MonoKeybinding

Defined in: platform/keybindings/KeybindingService.ts:8

## Properties

### handler

> **handler**: (`e`) => `void`

Defined in: platform/keybindings/KeybindingService.ts:11

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`void`

***

### id

> **id**: `string`

Defined in: platform/keybindings/KeybindingService.ts:9

***

### preventDefault?

> `optional` **preventDefault?**: `boolean`

Defined in: platform/keybindings/KeybindingService.ts:15

When false, matching does not call `e.preventDefault()` (e.g. allow native browser `paste` event on Ctrl+V).

***

### primary

> **primary**: `string`

Defined in: platform/keybindings/KeybindingService.ts:10

***

### weight?

> `optional` **weight?**: `number`

Defined in: platform/keybindings/KeybindingService.ts:13

***

### when?

> `optional` **when?**: `KeybindingWhen`

Defined in: platform/keybindings/KeybindingService.ts:12
