# Interface: IMonoTextModel

Defined in: common/core/types.ts:109

Thin model surface app hooks expect (Monaco ITextModel parity).

## Extended by

- [`IStandaloneTextModel`](IStandaloneTextModel.md)

## Properties

### uri?

> `optional` **uri?**: `object`

Defined in: common/core/types.ts:110

#### toString()

> **toString**(): `string`

##### Returns

`string`

***

### uriString?

> `optional` **uriString?**: `string`

Defined in: common/core/types.ts:111

## Methods

### applyEdits()?

> `optional` **applyEdits**(`operations`): `void`

Defined in: common/core/types.ts:170

#### Parameters

##### operations

readonly [`IIdentifiedSingleEditOperation`](IIdentifiedSingleEditOperation.md)[]

#### Returns

`void`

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

***

### getAlternativeVersionId()

> **getAlternativeVersionId**(): `number`

Defined in: common/core/types.ts:157

#### Returns

`number`

***

### getEOL()?

> `optional` **getEOL**(): "\\n" \| "\\r\\n"

Defined in: common/core/types.ts:159

#### Returns

"\\n" \| "\\r\\n"

***

### getFullModelRange()?

> `optional` **getFullModelRange**(): `IRange`

Defined in: common/core/types.ts:123

#### Returns

`IRange`

***

### getLanguageId()

> **getLanguageId**(): `string`

Defined in: common/core/types.ts:158

#### Returns

`string`

***

### getLineContent()

> **getLineContent**(`lineNumber`): `string`

Defined in: common/core/types.ts:116

#### Parameters

##### lineNumber

`number`

#### Returns

`string`

***

### getLineCount()

> **getLineCount**(): `number`

Defined in: common/core/types.ts:115

#### Returns

`number`

***

### getLineFirstNonWhitespaceColumn()?

> `optional` **getLineFirstNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:120

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineLastNonWhitespaceColumn()?

> `optional` **getLineLastNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:121

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineLength()?

> `optional` **getLineLength**(`lineNumber`): `number`

Defined in: common/core/types.ts:117

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineMaxColumn()?

> `optional` **getLineMaxColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:119

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineMinColumn()?

> `optional` **getLineMinColumn**(`lineNumber`): `number`

Defined in: common/core/types.ts:118

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLinesContent()?

> `optional` **getLinesContent**(): `string`[]

Defined in: common/core/types.ts:122

#### Returns

`string`[]

***

### getOffsetAt()

> **getOffsetAt**(`position`): `number`

Defined in: common/core/types.ts:124

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

`number`

***

### getOptions()?

> `optional` **getOptions**(): [`ITextModelResolvedOptions`](ITextModelResolvedOptions.md)

Defined in: common/core/types.ts:161

#### Returns

[`ITextModelResolvedOptions`](ITextModelResolvedOptions.md)

***

### getPositionAt()

> **getPositionAt**(`offset`): [`IPosition`](IPosition.md)

Defined in: common/core/types.ts:125

#### Parameters

##### offset

`number`

#### Returns

[`IPosition`](IPosition.md)

***

### getValue()

> **getValue**(): `string`

Defined in: common/core/types.ts:112

#### Returns

`string`

***

### getValueInRange()?

> `optional` **getValueInRange**(`range`): `string`

Defined in: common/core/types.ts:114

#### Parameters

##### range

`IRange`

#### Returns

`string`

***

### getVersionId()

> **getVersionId**(): `number`

Defined in: common/core/types.ts:156

#### Returns

`number`

***

### getWordAtPosition()?

> `optional` **getWordAtPosition**(`position`): [`IWordAtPosition`](IWordAtPosition.md)

Defined in: common/core/types.ts:129

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IWordAtPosition`](IWordAtPosition.md)

***

### getWordUntilPosition()?

> `optional` **getWordUntilPosition**(`position`): [`IWordAtPosition`](IWordAtPosition.md)

Defined in: common/core/types.ts:130

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IWordAtPosition`](IWordAtPosition.md)

***

### isAttachedToEditor()?

> `optional` **isAttachedToEditor**(): `boolean`

Defined in: common/core/types.ts:172

#### Returns

`boolean`

***

### isDisposed()?

> `optional` **isDisposed**(): `boolean`

Defined in: common/core/types.ts:171

#### Returns

`boolean`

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

***

### onDidChangeContent()?

> `optional` **onDidChangeContent**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/core/types.ts:173

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeLanguage()?

> `optional` **onDidChangeLanguage**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/core/types.ts:174

#### Parameters

##### listener

(`e`) => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

***

### onDidChangeOptions()?

> `optional` **onDidChangeOptions**(`listener`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

Defined in: common/core/types.ts:175

#### Parameters

##### listener

(`e`) => `void`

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

***

### pushStackElement()?

> `optional` **pushStackElement**(): `void`

Defined in: common/core/types.ts:164

#### Returns

`void`

***

### setEOL()?

> `optional` **setEOL**(`eol`): `void`

Defined in: common/core/types.ts:160

#### Parameters

##### eol

`number` \| "\\n" \| "\\r\\n"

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

***

### updateOptions()?

> `optional` **updateOptions**(`newOpts`): `void`

Defined in: common/core/types.ts:162

#### Parameters

##### newOpts

[`ITextModelUpdateOptions`](ITextModelUpdateOptions.md)

#### Returns

`void`

***

### validatePosition()?

> `optional` **validatePosition**(`position`): [`IPosition`](IPosition.md)

Defined in: common/core/types.ts:126

#### Parameters

##### position

[`IPosition`](IPosition.md)

#### Returns

[`IPosition`](IPosition.md)

***

### validateRange()?

> `optional` **validateRange**(`range`): `IRange`

Defined in: common/core/types.ts:127

#### Parameters

##### range

`IRange`

#### Returns

`IRange`
