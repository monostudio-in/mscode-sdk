# Class: CodeActionLightbulbWidget

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:8

Clickable Code Action Lightbulb + Quick Fix menu (`Ctrl+.`).

## Constructors

### Constructor

> **new CodeActionLightbulbWidget**(`host`): `CodeActionLightbulbWidget`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:17

#### Parameters

##### host

`HTMLElement`

#### Returns

`CodeActionLightbulbWidget`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:45

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:344

#### Returns

`void`

***

### getBulbSize()

> **getBulbSize**(): `number`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:33

#### Returns

`number`

***

### hideAll()

> **hideAll**(): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:339

#### Returns

`void`

***

### hideLightbulb()

> **hideLightbulb**(): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:334

#### Returns

`void`

***

### hideMenu()

> **hideMenu**(): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:329

#### Returns

`void`

***

### isLightbulbVisible()

> **isLightbulbVisible**(): `boolean`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:41

#### Returns

`boolean`

***

### isMenuOpen()

> **isMenuOpen**(): `boolean`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:55

#### Returns

`boolean`

***

### openMenu()

> **openMenu**(`actions`, `anchor`, `onPick`): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:113

#### Parameters

##### actions

[`CodeAction`](../interfaces/CodeAction.md)[]

##### anchor

###### x

`number`

###### y

`number`

##### onPick

(`action`) => `void`

#### Returns

`void`

***

### setFontOptions()

> **setFontOptions**(`opts`): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:21

#### Parameters

##### opts

###### fontSize?

`number`

###### lineHeight?

`number`

#### Returns

`void`

***

### showLightbulb()

> **showLightbulb**(`actions`, `anchor`, `onPick`): `void`

Defined in: contrib/codeAction/CodeActionLightbulbWidget.ts:59

#### Parameters

##### actions

[`CodeAction`](../interfaces/CodeAction.md)[]

##### anchor

###### x

`number`

###### y

`number`

##### onPick

(`action`) => `void`

#### Returns

`void`
