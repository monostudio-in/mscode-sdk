# Class: TextModel

Defined in: common/model/TextModel.ts:56

## Constructors

### Constructor

> **new TextModel**(`value?`, `languageId?`): `TextModel`

Defined in: common/model/TextModel.ts:80

#### Parameters

##### value?

`string` = `''`

##### languageId?

`string` = `'plaintext'`

#### Returns

`TextModel`

## Properties

### editStack

> `readonly` **editStack**: `EditStack`

Defined in: common/model/TextModel.ts:70

## Methods

### applyEdit()

> **applyEdit**(`edit`, `record?`, `afterSelOverride?`, `kind?`): `void`

Defined in: common/model/TextModel.ts:401

#### Parameters

##### edit

`ModelEdit`

##### record?

`boolean` = `true`

##### afterSelOverride?

`SelSnapshot`

##### kind?

`UndoKind` = `'other'`

#### Returns

`void`

***

### applyEdits()

> **applyEdits**(`operations`, `record?`): [`IIdentifiedSingleEditOperation`](../interfaces/IIdentifiedSingleEditOperation.md)[]

Defined in: common/model/TextModel.ts:484

Apply Monaco-style `IIdentifiedSingleEditOperation[]` in reverse document order as one undo step.

#### Parameters

##### operations

readonly [`IIdentifiedSingleEditOperation`](../interfaces/IIdentifiedSingleEditOperation.md)[]

##### record?

`boolean` = `true`

#### Returns

[`IIdentifiedSingleEditOperation`](../interfaces/IIdentifiedSingleEditOperation.md)[]

***

### delete()

> **delete**(`startOffset`, `endOffset`, `kind?`): `void`

Defined in: common/model/TextModel.ts:579

#### Parameters

##### startOffset

`number`

##### endOffset

`number`

##### kind?

`UndoKind` = `'other'`

#### Returns

`void`

***

### detectIndentation()

> **detectIndentation**(`defaultInsertSpaces?`, `defaultTabSize?`): `void`

Defined in: common/model/TextModel.ts:152

#### Parameters

##### defaultInsertSpaces?

`boolean` = `true`

##### defaultTabSize?

`number` = `2`

#### Returns

`void`

***

### findMatches()

> **findMatches**(`searchString`, `searchOnlyEditableRange`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`, `limitResultCount?`): `FindMatch`[]

Defined in: common/model/TextModel.ts:281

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

### findNextMatch()

> **findNextMatch**(`searchString`, `searchStart`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`): `FindMatch`

Defined in: common/model/TextModel.ts:293

#### Parameters

##### searchString

`string`

##### searchStart

[`IPosition`](../interfaces/IPosition.md)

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

### findPreviousMatch()

> **findPreviousMatch**(`searchString`, `searchStart`, `isRegex`, `matchCase`, `wordSeparators`, `captureMatches`): `FindMatch`

Defined in: common/model/TextModel.ts:297

#### Parameters

##### searchString

`string`

##### searchStart

[`IPosition`](../interfaces/IPosition.md)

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

### getEOL()

> **getEOL**(): "\\n" \| "\\r\\n"

Defined in: common/model/TextModel.ts:161

#### Returns

"\\n" \| "\\r\\n"

***

### getFullModelRange()

> **getFullModelRange**(): `IRange`

Defined in: common/model/TextModel.ts:241

#### Returns

`IRange`

***

### getLanguageId()

> **getLanguageId**(): `string`

Defined in: common/model/TextModel.ts:89

#### Returns

`string`

***

### getLineContent()

> **getLineContent**(`lineNumber`): `string`

Defined in: common/model/TextModel.ts:203

#### Parameters

##### lineNumber

`number`

#### Returns

`string`

***

### getLineCount()

> **getLineCount**(): `number`

Defined in: common/model/TextModel.ts:199

#### Returns

`number`

***

### getLineFirstNonWhitespaceColumn()

> **getLineFirstNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/model/TextModel.ts:219

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineLastNonWhitespaceColumn()

> **getLineLastNonWhitespaceColumn**(`lineNumber`): `number`

Defined in: common/model/TextModel.ts:228

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineLength()

> **getLineLength**(`lineNumber`): `number`

Defined in: common/model/TextModel.ts:207

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineMaxColumn()

> **getLineMaxColumn**(`lineNumber`): `number`

Defined in: common/model/TextModel.ts:215

#### Parameters

##### lineNumber

`number`

#### Returns

`number`

***

### getLineMinColumn()

> **getLineMinColumn**(`_lineNumber`): `number`

Defined in: common/model/TextModel.ts:211

#### Parameters

##### \_lineNumber

`number`

#### Returns

`number`

***

### getLinesContent()

> **getLinesContent**(): `string`[]

Defined in: common/model/TextModel.ts:237

#### Returns

`string`[]

***

### getOffsetAt()

> **getOffsetAt**(`lineNumber`, `column`): `number`

Defined in: common/model/TextModel.ts:358

#### Parameters

##### lineNumber

`number`

##### column

`number`

#### Returns

`number`

***

### getOptions()

> **getOptions**(): [`ITextModelResolvedOptions`](../interfaces/ITextModelResolvedOptions.md)

Defined in: common/model/TextModel.ts:112

#### Returns

[`ITextModelResolvedOptions`](../interfaces/ITextModelResolvedOptions.md)

***

### getPositionAt()

> **getPositionAt**(`offset`): `object`

Defined in: common/model/TextModel.ts:368

#### Parameters

##### offset

`number`

#### Returns

`object`

##### column

> **column**: `number`

##### lineNumber

> **lineNumber**: `number`

***

### getValue()

> **getValue**(): `string`

Defined in: common/model/TextModel.ts:301

#### Returns

`string`

***

### getValueInRange()

> **getValueInRange**(`range`): `string`

Defined in: common/model/TextModel.ts:265

#### Parameters

##### range

`IRange`

#### Returns

`string`

***

### getVersionId()

> **getVersionId**(): `number`

Defined in: common/model/TextModel.ts:85

#### Returns

`number`

***

### getWordAtPosition()

> **getWordAtPosition**(`position`): [`IWordAtPosition`](../interfaces/IWordAtPosition.md)

Defined in: common/model/TextModel.ts:273

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

[`IWordAtPosition`](../interfaces/IWordAtPosition.md)

***

### getWordUntilPosition()

> **getWordUntilPosition**(`position`): [`IWordAtPosition`](../interfaces/IWordAtPosition.md)

Defined in: common/model/TextModel.ts:277

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

[`IWordAtPosition`](../interfaces/IWordAtPosition.md)

***

### insert()

> **insert**(`offset`, `text`, `kind?`): `void`

Defined in: common/model/TextModel.ts:575

#### Parameters

##### offset

`number`

##### text

`string`

##### kind?

`UndoKind` = `'other'`

#### Returns

`void`

***

### modifyPosition()

> **modifyPosition**(`position`, `offset`): [`IPosition`](../interfaces/IPosition.md)

Defined in: common/model/TextModel.ts:259

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

##### offset

`number`

#### Returns

[`IPosition`](../interfaces/IPosition.md)

***

### normalizeEol()

> **normalizeEol**(`text`): `string`

Defined in: common/model/TextModel.ts:193

#### Parameters

##### text

`string`

#### Returns

`string`

***

### onDidChange()

> **onDidChange**(`listener`): () => `void`

Defined in: common/model/TextModel.ts:584

#### Parameters

##### listener

`ModelChangeListener`

#### Returns

() => `void`

***

### onDidChangeLanguage()

> **onDidChangeLanguage**(`listener`): () => `void`

Defined in: common/model/TextModel.ts:107

#### Parameters

##### listener

(`e`) => `void`

#### Returns

() => `void`

***

### onDidChangeOptions()

> **onDidChangeOptions**(`listener`): () => `void`

Defined in: common/model/TextModel.ts:147

#### Parameters

##### listener

(`e`) => `void`

#### Returns

() => `void`

***

### pushCursorStep()

> **pushCursorStep**(`beforeSel`, `afterSel`): `void`

Defined in: common/model/TextModel.ts:517

Record a caret-only undo step (see EditStack.pushCursorStep).

#### Parameters

##### beforeSel

`SelSnapshot`

##### afterSel

`SelSnapshot`

#### Returns

`void`

***

### pushStackElement()

> **pushStackElement**(): `void`

Defined in: common/model/TextModel.ts:521

#### Returns

`void`

***

### redo()

> **redo**(): `boolean`

Defined in: common/model/TextModel.ts:560

#### Returns

`boolean`

***

### redoEntry()

> **redoEntry**(): `StackEntry`

Defined in: common/model/TextModel.ts:547

#### Returns

`StackEntry`

***

### replaceRange()

> **replaceRange**(`startOffset`, `endOffset`, `text`, `afterSel?`, `kind?`): `void`

Defined in: common/model/TextModel.ts:564

#### Parameters

##### startOffset

`number`

##### endOffset

`number`

##### text

`string`

##### afterSel?

`SelSnapshot`

##### kind?

`UndoKind` = `'other'`

#### Returns

`void`

***

### setEOL()

> **setEOL**(`eol`): `void`

Defined in: common/model/TextModel.ts:165

#### Parameters

##### eol

`number` \| "\\n" \| "\\r\\n"

#### Returns

`void`

***

### setLanguageId()

> **setLanguageId**(`id`): `void`

Defined in: common/model/TextModel.ts:93

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setSelectionCapture()

> **setSelectionCapture**(`fn`): `void`

Defined in: common/model/TextModel.ts:534

#### Parameters

##### fn

() => `SelSnapshot`

#### Returns

`void`

***

### setValue()

> **setValue**(`value`, `clearHistory?`): `void`

Defined in: common/model/TextModel.ts:309

#### Parameters

##### value

`string`

##### clearHistory?

`boolean` = `true`

#### Returns

`void`

***

### transact()

> **transact**\<`T`\>(`fn`): `T`

Defined in: common/model/TextModel.ts:525

#### Type Parameters

##### T

`T`

#### Parameters

##### fn

() => `T`

#### Returns

`T`

***

### undo()

> **undo**(): `boolean`

Defined in: common/model/TextModel.ts:556

#### Returns

`boolean`

***

### undoEntry()

> **undoEntry**(): `StackEntry`

Defined in: common/model/TextModel.ts:538

#### Returns

`StackEntry`

***

### updateOptions()

> **updateOptions**(`newOpts`): `void`

Defined in: common/model/TextModel.ts:116

#### Parameters

##### newOpts

[`ITextModelUpdateOptions`](../interfaces/ITextModelUpdateOptions.md)

#### Returns

`void`

***

### validatePosition()

> **validatePosition**(`position`): [`IPosition`](../interfaces/IPosition.md)

Defined in: common/model/TextModel.ts:251

#### Parameters

##### position

[`IPosition`](../interfaces/IPosition.md)

#### Returns

[`IPosition`](../interfaces/IPosition.md)

***

### validateRange()

> **validateRange**(`range`): `IRange`

Defined in: common/model/TextModel.ts:255

#### Parameters

##### range

`IRange`

#### Returns

`IRange`
