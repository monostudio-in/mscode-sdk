# Class: KeybindingService

Defined in: platform/keybindings/KeybindingService.ts:282

## Constructors

### Constructor

> **new KeybindingService**(): `KeybindingService`

#### Returns

`KeybindingService`

## Methods

### add()

> **add**(`binding`): () => `void`

Defined in: platform/keybindings/KeybindingService.ts:312

#### Parameters

##### binding

[`MonoKeybinding`](../interfaces/MonoKeybinding.md)

#### Returns

() => `void`

***

### addMany()

> **addMany**(`list`): () => `void`

Defined in: platform/keybindings/KeybindingService.ts:326

#### Parameters

##### list

[`MonoKeybinding`](../interfaces/MonoKeybinding.md)[]

#### Returns

() => `void`

***

### chordOf()

> **chordOf**(`e`): `string`

Defined in: platform/keybindings/KeybindingService.ts:365

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`string`

***

### clear()

> **clear**(): `void`

Defined in: platform/keybindings/KeybindingService.ts:350

#### Returns

`void`

***

### dispatch()

> **dispatch**(`e`): `boolean`

Defined in: platform/keybindings/KeybindingService.ts:382

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`boolean`

***

### dispatchDetailed()

> **dispatchDetailed**(`e`): `KeybindingDispatchResult`

Defined in: platform/keybindings/KeybindingService.ts:369

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`KeybindingDispatchResult`

***

### getShortcutLabel()

> **getShortcutLabel**(`commandId`): `string`

Defined in: platform/keybindings/KeybindingService.ts:360

First primary chord label for command id (palette shortcut column).

#### Parameters

##### commandId

`string`

#### Returns

`string`

***

### isExternalManaged()

> **isExternalManaged**(): `boolean`

Defined in: platform/keybindings/KeybindingService.ts:291

#### Returns

`boolean`

***

### list()

> **list**(): [`MonoKeybinding`](../interfaces/MonoKeybinding.md)[]

Defined in: platform/keybindings/KeybindingService.ts:355

#### Returns

[`MonoKeybinding`](../interfaces/MonoKeybinding.md)[]

***

### onDidChange()

> **onDidChange**(`listener`): () => `void`

Defined in: platform/keybindings/KeybindingService.ts:295

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### remove()

> **remove**(`id`): `void`

Defined in: platform/keybindings/KeybindingService.ts:345

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setExternalManaged()

> **setExternalManaged**(`managed`): `void`

Defined in: platform/keybindings/KeybindingService.ts:287

#### Parameters

##### managed

`boolean`

#### Returns

`void`
