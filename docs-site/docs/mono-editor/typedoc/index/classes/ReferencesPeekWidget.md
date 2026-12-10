# Class: ReferencesPeekWidget

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:14

Floating References Peek list (`Shift+F12`).

## Constructors

### Constructor

> **new ReferencesPeekWidget**(`host`): `ReferencesPeekWidget`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:22

#### Parameters

##### host

`HTMLElement`

#### Returns

`ReferencesPeekWidget`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:26

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:193

#### Returns

`void`

***

### hide()

> **hide**(): `void`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:185

#### Returns

`void`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:33

#### Returns

`boolean`

***

### show()

> **show**(`items`, `anchor`, `onSelect`): `void`

Defined in: contrib/referencesPeek/ReferencesPeekWidget.ts:37

#### Parameters

##### items

`ReferenceDisplayItem`[]

##### anchor

###### x

`number`

###### y

`number`

##### onSelect

(`loc`) => `void`

#### Returns

`void`
