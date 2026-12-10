# Interface: IBreadcrumbsModel

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:154

## Methods

### focus()

> **focus**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:164

#### Returns

`void`

***

### focusAndSelect()

> **focusAndSelect**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:165

#### Returns

`void`

***

### focusNext()

> **focusNext**(`openPicker?`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:166

#### Parameters

##### openPicker?

`boolean`

#### Returns

`void`

***

### focusPrevious()

> **focusPrevious**(`openPicker?`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:167

#### Parameters

##### openPicker?

`boolean`

#### Returns

`void`

***

### getCopyPath()

> **getCopyPath**(): `string`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:174

#### Returns

`string`

***

### getFocusedIndex()

> **getFocusedIndex**(): `number`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:160

#### Returns

`number`

***

### getItems()

> **getItems**(): readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:159

#### Returns

readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]

***

### getOptions()

> **getOptions**(): [`ResolvedBreadcrumbsOptions`](ResolvedBreadcrumbsOptions.md)

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:155

#### Returns

[`ResolvedBreadcrumbsOptions`](ResolvedBreadcrumbsOptions.md)

***

### getOutlineForPicker()

> **getOutlineForPicker**(): readonly [`DocumentSymbol`](DocumentSymbol.md)[]

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:173

#### Returns

readonly [`DocumentSymbol`](DocumentSymbol.md)[]

***

### getSiblings()

> **getSiblings**(`item`): `Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:172

#### Parameters

##### item

[`IBreadcrumbItem`](IBreadcrumbItem.md)

#### Returns

`Promise`\<readonly [`IBreadcrumbItem`](IBreadcrumbItem.md)[]\>

***

### getSnapshot()

> **getSnapshot**(): [`IBreadcrumbsSnapshot`](IBreadcrumbsSnapshot.md)

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:158

#### Returns

[`IBreadcrumbsSnapshot`](IBreadcrumbsSnapshot.md)

***

### isPickerOpen()

> **isPickerOpen**(): `boolean`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:161

#### Returns

`boolean`

***

### onDidChange()

> **onDidChange**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:176

#### Parameters

##### listener

(`snapshot`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### refresh()

> **refresh**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:175

#### Returns

`void`

***

### revealFocused()

> **revealFocused**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:169

#### Returns

`void`

***

### selectEditor()

> **selectEditor**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:170

#### Returns

`void`

***

### selectFocused()

> **selectFocused**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:168

#### Returns

`void`

***

### setFocusedIndex()

> **setFocusedIndex**(`index`, `openPicker?`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:162

#### Parameters

##### index

`number`

##### openPicker?

`boolean`

#### Returns

`void`

***

### setPathProvider()

> **setPathProvider**(`provider`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:157

#### Parameters

##### provider

[`IBreadcrumbsPathProvider`](IBreadcrumbsPathProvider.md)

#### Returns

`void`

***

### setPickerOpen()

> **setPickerOpen**(`open`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:163

#### Parameters

##### open

`boolean`

#### Returns

`void`

***

### toggle()

> **toggle**(): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:171

#### Returns

`void`

***

### updateOptions()

> **updateOptions**(`patch`): `void`

Defined in: common/breadcrumbs/breadcrumbsTypes.ts:156

#### Parameters

##### patch

`Partial`\<[`MonoBreadcrumbsOptions`](MonoBreadcrumbsOptions.md)\>

#### Returns

`void`
