# keybindings

Central keybinding registration API.
Bindings registered here appear in the Keyboard Shortcuts editor where users
can inspect, rebind, disable, or reset them.

## Functions

### registerKeybinding()

> **registerKeybinding**(`binding`): [`Disposable`](../index.md#disposable)

Defined in: modules/keybindings/keybindings.d.ts:24

Registers a dynamic keyboard shortcut owned by this extension.

#### Parameters

##### binding

[`ExtensionKeybindingInput`](../index.md#extensionkeybindinginput)

#### Returns

[`Disposable`](../index.md#disposable)

***

### removeExtensionKeybindings()

> **removeExtensionKeybindings**(): `void`

Defined in: modules/keybindings/keybindings.d.ts:29

Removes all dynamic keybindings previously registered by this extension.

#### Returns

`void`
