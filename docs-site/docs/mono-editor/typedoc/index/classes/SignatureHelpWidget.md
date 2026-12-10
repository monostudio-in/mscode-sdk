# Class: SignatureHelpWidget

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:131

Exact VS Code / Monaco `.parameter-hints-widget` floating Signature Help widget
with a slightly more compact max width (`340px`) for crisp readability on desktop & mobile:
 - Sharp 3px border-radius, 1px VS Code widget border & subtle shadow
 - Compact left overload switcher (`▲ 1/2 ▼`) with tabular-nums
 - Syntax-highlighted monospace signature with VS Code bold + blue active parameter highlight
 - Active parameter doc + signature overview doc separated by crisp 1px border

## Constructors

### Constructor

> **new SignatureHelpWidget**(`host`, `handlers`, `options?`): `SignatureHelpWidget`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:142

#### Parameters

##### host

`HTMLElement`

##### handlers

###### onNext

() => `void`

###### onPrev

() => `void`

##### options?

`SignatureHelpWidgetOptions`

#### Returns

`SignatureHelpWidget`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:169

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### containsNode()

> **containsNode**(`node`): `boolean`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:180

#### Parameters

##### node

`Node`

#### Returns

`boolean`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:420

#### Returns

`void`

***

### hide()

> **hide**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:413

#### Returns

`void`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:176

#### Returns

`boolean`

***

### setOptions()

> **setOptions**(`options`): `void`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:154

#### Parameters

##### options

`SignatureHelpWidgetOptions`

#### Returns

`void`

***

### show()

> **show**(`help`, `anchor`): `void`

Defined in: contrib/signatureHelp/SignatureHelpWidget.ts:184

#### Parameters

##### help

[`SignatureHelp`](../interfaces/SignatureHelp.md)

##### anchor

`SignatureHelpAnchor`

#### Returns

`void`
