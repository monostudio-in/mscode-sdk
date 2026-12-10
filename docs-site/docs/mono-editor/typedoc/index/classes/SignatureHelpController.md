# Class: SignatureHelpController

Defined in: contrib/signatureHelp/SignatureHelpController.ts:35

## Constructors

### Constructor

> **new SignatureHelpController**(`host`, `model`, `selection`, `view`, `optionsOrLangGetter?`): `SignatureHelpController`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:54

#### Parameters

##### host

`HTMLElement`

##### model

[`TextModel`](TextModel.md)

##### selection

`SelectionState`

##### view

`ViewController`

##### optionsOrLangGetter?

`SignatureHelpControllerOptions` \| ((`lineNumber`, `column`) => `string`)

#### Returns

`SignatureHelpController`

## Methods

### applyTheme()

> **applyTheme**(`theme`): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:103

#### Parameters

##### theme

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

#### Returns

`void`

***

### containsNode()

> **containsNode**(`node`): `boolean`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:111

#### Parameters

##### node

`Node`

#### Returns

`boolean`

***

### dispose()

> **dispose**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:334

#### Returns

`void`

***

### getActiveHelp()

> **getActiveHelp**(): [`SignatureHelp`](../interfaces/SignatureHelp.md)

Defined in: contrib/signatureHelp/SignatureHelpController.ts:115

#### Returns

[`SignatureHelp`](../interfaces/SignatureHelp.md)

***

### handleKey()

> **handleKey**(`e`): `boolean`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:298

#### Parameters

##### e

`KeyboardEvent`

#### Returns

`boolean`

***

### hide()

> **hide**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:327

#### Returns

`void`

***

### isOpen()

> **isOpen**(): `boolean`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:107

#### Returns

`boolean`

***

### nextSignature()

> **nextSignature**(`closeOnBoundary?`): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:283

#### Parameters

##### closeOnBoundary?

`boolean` = `false`

#### Returns

`void`

***

### onBackspace()

> **onBackspace**(): `Promise`\<`void`\>

Defined in: contrib/signatureHelp/SignatureHelpController.ts:207

#### Returns

`Promise`\<`void`\>

***

### onCompletionAccepted()

> **onCompletionAccepted**(): `Promise`\<`void`\>

Defined in: contrib/signatureHelp/SignatureHelpController.ts:233

Auto-triggers Signature Help when accepting a completion (e.g. call snippet like `greetAll("Mono", "bn")`)
lands the caret inside a function call argument list.

#### Returns

`Promise`\<`void`\>

***

### onEnter()

> **onEnter**(): `Promise`\<`void`\>

Defined in: contrib/signatureHelp/SignatureHelpController.ts:218

#### Returns

`Promise`\<`void`\>

***

### onType()

> **onType**(`typedText`): `Promise`\<`void`\>

Defined in: contrib/signatureHelp/SignatureHelpController.ts:177

#### Parameters

##### typedText

`string`

#### Returns

`Promise`\<`void`\>

***

### prevSignature()

> **prevSignature**(`closeOnBoundary?`): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:268

#### Parameters

##### closeOnBoundary?

`boolean` = `false`

#### Returns

`void`

***

### setModel()

> **setModel**(`model`): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:98

#### Parameters

##### model

[`TextModel`](TextModel.md)

#### Returns

`void`

***

### setOptions()

> **setOptions**(`opts`): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:81

#### Parameters

##### opts

`SignatureHelpControllerOptions`

#### Returns

`void`

***

### syncCursor()

> **syncCursor**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:246

#### Returns

`void`

***

### trigger()

> **trigger**(`triggerCharacter?`, `manual?`): `Promise`\<`boolean`\>

Defined in: contrib/signatureHelp/SignatureHelpController.ts:119

#### Parameters

##### triggerCharacter?

`string`

##### manual?

`boolean` = `true`

#### Returns

`Promise`\<`boolean`\>

***

### updatePosition()

> **updatePosition**(): `void`

Defined in: contrib/signatureHelp/SignatureHelpController.ts:322

#### Returns

`void`
