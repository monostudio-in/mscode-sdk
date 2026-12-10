# Class: FindController

Defined in: contrib/find/FindController.ts:13

## Constructors

### Constructor

> **new FindController**(`host`, `model`, `selection`, `view`, `onChange`, `onClose?`, `onLayoutChange?`): `FindController`

Defined in: contrib/find/FindController.ts:33

#### Parameters

##### host

`HTMLElement`

##### model

[`TextModel`](TextModel.md)

##### selection

`SelectionState`

##### view

`ViewController`

##### onChange

() => `void`

##### onClose?

() => `void`

##### onLayoutChange?

(`heightPx`) => `void`

#### Returns

`FindController`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/find/FindController.ts:78

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### closeFindWidget()

> **closeFindWidget**(): `void`

Defined in: contrib/find/FindController.ts:139

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/find/FindController.ts:227

#### Returns

`void`

***

### findNext()

> **findNext**(): `void`

Defined in: contrib/find/FindController.ts:148

#### Returns

`void`

***

### findPrevious()

> **findPrevious**(): `void`

Defined in: contrib/find/FindController.ts:162

#### Returns

`void`

***

### getCurrentIndex()

> **getCurrentIndex**(): `number`

Defined in: contrib/find/FindController.ts:103

#### Returns

`number`

***

### getMatches()

> **getMatches**(): [`FindMatch`](../interfaces/FindMatch.md)[]

Defined in: contrib/find/FindController.ts:99

#### Returns

[`FindMatch`](../interfaces/FindMatch.md)[]

***

### getState()

> **getState**(): [`FindState`](../interfaces/FindState.md)

Defined in: contrib/find/FindController.ts:107

#### Returns

[`FindState`](../interfaces/FindState.md)

***

### getWidget()

> **getWidget**(): `FindWidget`

Defined in: contrib/find/FindController.ts:82

#### Returns

`FindWidget`

***

### replace()

> **replace**(): `void`

Defined in: contrib/find/FindController.ts:177

#### Returns

`void`

***

### replaceAll()

> **replaceAll**(): `void`

Defined in: contrib/find/FindController.ts:201

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: contrib/find/FindController.ts:86

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`

***

### startFind()

> **startFind**(): `void`

Defined in: contrib/find/FindController.ts:120

Ctrl+F

#### Returns

`void`

***

### startFindReplace()

> **startFindReplace**(): `void`

Defined in: contrib/find/FindController.ts:130

Ctrl+H

#### Returns

`void`
