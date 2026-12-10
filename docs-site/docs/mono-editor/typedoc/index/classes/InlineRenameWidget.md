# Class: InlineRenameWidget

Defined in: contrib/rename/InlineRenameWidget.ts:22

Focus-safe inline rename input widget (`F2`).
- Tracks its anchored symbol smoothly during editor scroll without closing.
- Preserves DOM & user draft text (`visibility: hidden`) when scrolled out of viewport.
- Immune to self-tap dismissal and soft-keyboard resize/scroll events.

## Constructors

### Constructor

> **new InlineRenameWidget**(`host`): `InlineRenameWidget`

Defined in: contrib/rename/InlineRenameWidget.ts:31

#### Parameters

##### host

`HTMLElement`

#### Returns

`InlineRenameWidget`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/rename/InlineRenameWidget.ts:35

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### close()

> **close**(`notifyCancel?`): `void`

Defined in: contrib/rename/InlineRenameWidget.ts:227

#### Parameters

##### notifyCancel?

`boolean` = `true`

#### Returns

`void`

***

### containsTarget()

> **containsTarget**(`target`): `boolean`

Defined in: contrib/rename/InlineRenameWidget.ts:67

#### Parameters

##### target

`EventTarget`

#### Returns

`boolean`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/rename/InlineRenameWidget.ts:238

#### Returns

`void`

***

### getElement()

> **getElement**(): `HTMLDivElement`

Defined in: contrib/rename/InlineRenameWidget.ts:55

#### Returns

`HTMLDivElement`

***

### getInputElement()

> **getInputElement**(): `HTMLInputElement`

Defined in: contrib/rename/InlineRenameWidget.ts:59

#### Returns

`HTMLInputElement`

***

### getInputValue()

> **getInputValue**(): `string`

Defined in: contrib/rename/InlineRenameWidget.ts:63

#### Returns

`string`

***

### isHiddenOutOfView()

> **isHiddenOutOfView**(): `boolean`

Defined in: contrib/rename/InlineRenameWidget.ts:51

#### Returns

`boolean`

***

### isOpen()

> **isOpen**(): `boolean`

Defined in: contrib/rename/InlineRenameWidget.ts:47

#### Returns

`boolean`

***

### open()

> **open**(`initialValue`, `anchor`, `handlers`, `viewport?`): `void`

Defined in: contrib/rename/InlineRenameWidget.ts:71

#### Parameters

##### initialValue

`string`

##### anchor

`RenameAnchorRect`

##### handlers

###### onCancel

() => `void`

###### onSubmit

(`newName`) => `void`

##### viewport?

`RenameViewportRect`

#### Returns

`void`

***

### updatePosition()

> **updatePosition**(`anchor`, `viewport`): `void`

Defined in: contrib/rename/InlineRenameWidget.ts:193

Repositions the popup to track its anchored symbol on scroll/layout.
When scrolled out of viewport, hides visually (`visibility: hidden`) WITHOUT
closing or losing the user's draft input text, and restores when scrolled back in view.

#### Parameters

##### anchor

`RenameAnchorRect`

##### viewport

`RenameViewportRect`

#### Returns

`void`
