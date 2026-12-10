# Interface: IStandaloneTextModel

Defined in: api/editor.api.ts:86

Thin model surface app hooks expect (Monaco ITextModel parity).

## Extends

- [`IMonoTextModel`](IMonoTextModel.md)

## Properties

### uri

> `readonly` **uri**: [`Uri`](../classes/Uri.md)

Defined in: api/editor.api.ts:87

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`uri`](IMonoTextModel.md#uri)

***

### uriString?

> `optional` **uriString?**: `string`

Defined in: common/core/types.ts:111

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`uriString`](IMonoTextModel.md#uristring)

## Methods

### applyEdits()?

> `optional` **applyEdits**(`operations`): `void`

Defined in: common/core/types.ts:170

#### Parameters

##### operations

readonly [`IIdentifiedSingleEditOperation`](IIdentifiedSingleEditOperation.md)[]

#### Returns

`void`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`applyEdits`](IMonoTextModel.md#applyedits)

***

### deltaDecorations()

> **deltaDecorations**(`oldDecorations`, `newDecorations`): `string`[]

Defined in: api/editor.api.ts:91

#### Parameters

##### oldDecorations

`string`[]

##### newDecorations

[`IModelDeltaDecoration`](IModelDeltaDecoration.md)[]

#### Returns

`string`[]

***

### detectIndentation()?

> `optional` **detectIndentation**(`defaultInsertSpaces`, `defaultTabSize`): `void`

Defined in: common/core/types.ts:163

#### Parameters

##### defaultInsertSpaces

`boolean`

##### defaultTabSize

`number`

#### Returns

`void`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`detectIndentation`](IMonoTextModel.md#detectindentation)

***

### dispose()

> **dispose**(): `void`

Defined in: api/editor.api.ts:99

#### Returns

`void`

***

### findMatches()?

> `optional` **findMatches**(`searchString`, `searchOnlyEditableRange`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`, `limitResultCount?`): `FindMatch`[]

Defined in: common/core/types.ts:131

#### Parameters

##### searchString

`string`

##### searchOnlyEditableRange

`boolean` \| `IRange` \| `IRange`[]

##### isRegex

`boolean`

##### matchCase

`boolean`

##### wordSeparators

`string`

##### captureMatches

`boolean`

##### limitResultCount?

`number`

#### Returns

`FindMatch`[]

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`findMatches`](IMonoTextModel.md#findmatches)

***

### findNextMatch()?

> `optional` **findNextMatch**(`searchString`, `searchStart`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`): `FindMatch`

Defined in: common/core/types.ts:140

#### Parameters

##### searchString

`string`

##### searchStart

[`IPosition`](IPosition.md)

##### isRegex

`boolean`

##### matchCase

`boolean`

##### wordSeparators

`string`

##### captureMatches

`boolean`

#### Returns

`FindMatch`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`findNextMatch`](IMonoTextModel.md#findnextmatch)

***

### findPreviousMatch()?

> `optional` **findPreviousMatch**(`searchString`, `searchStart`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`): `FindMatch`

Defined in: common/core/types.ts:148

#### Parameters

##### searchString

`string`

##### searchStart

[`IPosition`](IPosition.md)

##### isRegex

`boolean`

##### matchCase

`boolean`

##### wordSeparators

`string`

##### captureMatches

`boolean`

#### Returns

`FindMatch`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`findPreviousMatch`](IMonoTextModel.md#findpreviousmatch)

***

### getAllDecorations()

> **getAllDecorations**(): `IModelDecoration`[]

Defined in: api/editor.api.ts:93

#### Returns

`IModelDecoration`[]

***

### getAlternativeVersionId()

> **getAlternativeVersionId**(): `number`

Defined in: common/core/types.ts:157

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getAlternativeVersionId`](IMonoTextModel.md#getalternativeversionid)

***

### getDecorationsInRange()

> **getDecorationsInRange**(`range`): `IModelDecoration`[]

Defined in: api/editor.api.ts:92

#### Parameters

##### range

`IRange`

#### Returns

`IModelDecoration`[]

***

### getEOL()

> **getEOL**(): "\\n" \| "\\r\\n"

Defined in: api/editor.api.ts:88

#### Returns

"\\n" \| "\\r\\n"

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`getEOL`](IMonoTextModel.md#geteol)

***

### getFullModelRange()?

> `optional` **getFullModelRange**(): `IRange`

Defined in: common/core/types.ts:123

#### Returns

`IRange`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getFullModelRange`](IMonoTextModel.md#getfullmodelrange)

***

### getLanguageId()

> **getLanguageId**(): `string`

Defined in: common/core/types.ts:158

#### Returns

`string`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLanguageId`](IMonoTextModel.md#getlanguageid)

***

### getLineContent()

> **getLineContent**(`lineNumber`): `string`

Defined in: common/core/types.ts:116

#### Parameters

##### lineNumber

`number`

#### Returns

`string`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineContent`](IMonoTextModel.md#getlinecontent)

***

### getLineCount()

> **getLineCount**(): `number`

Defined in: common/core/types.ts:115

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineCount`](IMonoTextModel.md#getlinecount)

***

### getLineFirstNonWhitespaceColumn()?

> `optional` **getLineFirstNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:120

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineFirstNonWhitespaceColumn`](IMonoTextModel.md#getlinefirstnonwhitespacecolumn)

***

### getLineLastNonWhitespaceColumn()?

> `optional` **getLineLastNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:121

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineLastNonWhitespaceColumn`](IMonoTextModel.md#getlinelastnonwhitespacecolumn)

***

### getLineLength()?

> `optional` **getLineLength**(`lineNumber`): `number`

Defined in: common/core/types.ts:117

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineLength`](IMonoTextModel.md#getlinelength)

***

### getLineMaxColumn()?

> `optional` **getLineMaxColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:119

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineMaxColumn`](IMonoTextModel.md#getlinemaxcolumn)

***

### getLineMinColumn()?

> `optional` **getLineMinColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:118

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLineMinColumn`](IMonoTextModel.md#getlinemincolumn)

***

### getLinesContent()?

> `optional` **getLinesContent**(): `string`[]

Defined in: common/core/types.ts:122

#### Returns

`string`[]

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getLinesContent`](IMonoTextModel.md#getlinescontent)

***

### getOffsetAt()

> **getOffsetAt**(`position`): `number`

Defined in: common/core/types.ts:124

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getOffsetAt`](IMonoTextModel.md#getoffsetat)

***

### getOptions()?

> `optional` **getOptions**(): [`ITextModelResolvedOptions`](ITextModelResolvedOptions.md)

Defined in: common/core/types.ts:161

#### Returns

[`ITextModelResolvedOptions`](ITextModelResolvedOptions.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getOptions`](IMonoTextModel.md#getoptions)

***

### getPositionAt()

> **getPositionAt**(`offset`): [`IPosition`](IPosition.md)

Defined in: common/core/types.ts:125

#### Parameters

##### offset

`number`

#### Returns

[`IPosition`](IPosition.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getPositionAt`](IMonoTextModel.md#getpositionat)

***

### getValue()

> **getValue**(): `string`

Defined in: common/core/types.ts:112

#### Returns

`string`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getValue`](IMonoTextModel.md#getvalue)

***

### getValueInRange()?

> `optional` **getValueInRange**(`range`): `string`

Defined in: common/core/types.ts:114

#### Parameters

##### range

`IRange`

#### Returns

`string`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getValueInRange`](IMonoTextModel.md#getvalueinrange)

***

### getVersionId()

> **getVersionId**(): `number`

Defined in: common/core/types.ts:156

#### Returns

`number`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getVersionId`](IMonoTextModel.md#getversionid)

***

### getWordAtPosition()?

> `optional` **getWordAtPosition**(`position`): [`IWordAtPosition`](IWordAtPosition.md)

Defined in: common/core/types.ts:129

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IWordAtPosition`](IWordAtPosition.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getWordAtPosition`](IMonoTextModel.md#getwordatposition)

***

### getWordUntilPosition()?

> `optional` **getWordUntilPosition**(`position`): [`IWordAtPosition`](IWordAtPosition.md)

Defined in: common/core/types.ts:130

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IWordAtPosition`](IWordAtPosition.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`getWordUntilPosition`](IMonoTextModel.md#getworduntilposition)

***

### isAttachedToEditor()?

> `optional` **isAttachedToEditor**(): `boolean`

Defined in: common/core/types.ts:172

#### Returns

`boolean`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`isAttachedToEditor`](IMonoTextModel.md#isattachedtoeditor)

***

### isDisposed()?

> `optional` **isDisposed**(): `boolean`

Defined in: common/core/types.ts:171

#### Returns

`boolean`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`isDisposed`](IMonoTextModel.md#isdisposed)

***

### modifyPosition()?

> `optional` **modifyPosition**(`position`, `offset`): [`IPosition`](IPosition.md)

Defined in: common/core/types.ts:128

#### Parameters

##### position

[`IPosition`](IPosition.md)

##### offset

`number`

#### Returns

[`IPosition`](IPosition.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`modifyPosition`](IMonoTextModel.md#modifyposition)

***

### onDidChangeContent()

> **onDidChangeContent**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: api/editor.api.ts:94

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`onDidChangeContent`](IMonoTextModel.md#ondidchangecontent)

***

### onDidChangeDecorations()

> **onDidChangeDecorations**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: api/editor.api.ts:97

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeLanguage()

> **onDidChangeLanguage**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: api/editor.api.ts:95

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`onDidChangeLanguage`](IMonoTextModel.md#ondidchangelanguage)

***

### onDidChangeOptions()

> **onDidChangeOptions**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: api/editor.api.ts:96

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`onDidChangeOptions`](IMonoTextModel.md#ondidchangeoptions)

***

### onWillDispose()

> **onWillDispose**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: api/editor.api.ts:98

#### Parameters

##### listener

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### pushEditOperations()?

> `optional` **pushEditOperations**(`beforeCursorState`, `editOperations`, `cursorStateComputer?`): [`ISelection`](ISelection.md)[]

Defined in: common/core/types.ts:165

#### Parameters

##### beforeCursorState

[`ISelection`](ISelection.md)[]

##### editOperations

readonly [`IIdentifiedSingleEditOperation`](IIdentifiedSingleEditOperation.md)[]

##### cursorStateComputer?

[`ICursorStateComputer`](../type-aliases/ICursorStateComputer.md)

#### Returns

[`ISelection`](ISelection.md)[]

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`pushEditOperations`](IMonoTextModel.md#pusheditoperations)

***

### pushStackElement()?

> `optional` **pushStackElement**(): `void`

Defined in: common/core/types.ts:164

#### Returns

`void`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`pushStackElement`](IMonoTextModel.md#pushstackelement)

***

### setEOL()

> **setEOL**(`eol`): `void`

Defined in: api/editor.api.ts:89

#### Parameters

##### eol

`number` \| "\\n" \| "\\r\\n"

#### Returns

`void`

#### Overrides

[`IMonoTextModel`](IMonoTextModel.md).[`setEOL`](IMonoTextModel.md#seteol)

***

### setLanguage()

> **setLanguage**(`languageId`): `void`

Defined in: api/editor.api.ts:90

#### Parameters

##### languageId

`string`

#### Returns

`void`

***

### setValue()

> **setValue**(`value`): `void`

Defined in: common/core/types.ts:113

#### Parameters

##### value

`string`

#### Returns

`void`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`setValue`](IMonoTextModel.md#setvalue)

***

### updateOptions()?

> `optional` **updateOptions**(`newOpts`): `void`

Defined in: common/core/types.ts:162

#### Parameters

##### newOpts

[`ITextModelUpdateOptions`](ITextModelUpdateOptions.md)

#### Returns

`void`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`updateOptions`](IMonoTextModel.md#updateoptions)

***

### validatePosition()?

> `optional` **validatePosition**(`position`): [`IPosition`](IPosition.md)

Defined in: common/core/types.ts:126

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IPosition`](IPosition.md)

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`validatePosition`](IMonoTextModel.md#validateposition)

***

### validateRange()?

> `optional` **validateRange**(`range`): `IRange`

Defined in: common/core/types.ts:127

#### Parameters

##### range

`IRange`

#### Returns

`IRange`

#### Inherited from

[`IMonoTextModel`](IMonoTextModel.md).[`validateRange`](IMonoTextModel.md#validaterange)
