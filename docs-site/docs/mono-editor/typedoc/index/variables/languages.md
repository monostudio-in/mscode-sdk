# Variable: languages

> `const` **languages**: `object`

Defined in: api/languages.api.ts:61

Unified Monaco-compatible `languages` namespace combining:
 - Language registration & LanguageConfiguration
 - Tokenization providers
 - Complete mobile-first IntelliSense & LSP providers
 - Enum constants

## Type Declaration

### CompletionItemInsertTextRule

> **CompletionItemInsertTextRule**: `object`

#### CompletionItemInsertTextRule.InsertAsSnippet

> `readonly` **InsertAsSnippet**: `4` = `4`

#### CompletionItemInsertTextRule.KeepWhitespace

> `readonly` **KeepWhitespace**: `1` = `1`

#### CompletionItemInsertTextRule.None

> `readonly` **None**: `0` = `0`

### CompletionItemKind

> **CompletionItemKind**: `object`

#### CompletionItemKind.Class

> `readonly` **Class**: `6` = `6`

#### CompletionItemKind.Color

> `readonly` **Color**: `15` = `15`

#### CompletionItemKind.Constant

> `readonly` **Constant**: `20` = `20`

#### CompletionItemKind.Constructor

> `readonly` **Constructor**: `3` = `3`

#### CompletionItemKind.Enum

> `readonly` **Enum**: `12` = `12`

#### CompletionItemKind.EnumMember

> `readonly` **EnumMember**: `19` = `19`

#### CompletionItemKind.Event

> `readonly` **Event**: `22` = `22`

#### CompletionItemKind.Field

> `readonly` **Field**: `4` = `4`

#### CompletionItemKind.File

> `readonly` **File**: `16` = `16`

#### CompletionItemKind.Folder

> `readonly` **Folder**: `18` = `18`

#### CompletionItemKind.Function

> `readonly` **Function**: `2` = `2`

#### CompletionItemKind.Interface

> `readonly` **Interface**: `7` = `7`

#### CompletionItemKind.Issue

> `readonly` **Issue**: `26` = `26`

#### CompletionItemKind.Keyword

> `readonly` **Keyword**: `13` = `13`

#### CompletionItemKind.Method

> `readonly` **Method**: `1` = `1`

#### CompletionItemKind.Module

> `readonly` **Module**: `8` = `8`

#### CompletionItemKind.Operator

> `readonly` **Operator**: `23` = `23`

#### CompletionItemKind.Property

> `readonly` **Property**: `9` = `9`

#### CompletionItemKind.Reference

> `readonly` **Reference**: `17` = `17`

#### CompletionItemKind.Snippet

> `readonly` **Snippet**: `14` = `14`

#### CompletionItemKind.Struct

> `readonly` **Struct**: `21` = `21`

#### CompletionItemKind.Text

> `readonly` **Text**: `0` = `0`

#### CompletionItemKind.TypeParameter

> `readonly` **TypeParameter**: `24` = `24`

#### CompletionItemKind.Unit

> `readonly` **Unit**: `10` = `10`

#### CompletionItemKind.User

> `readonly` **User**: `25` = `25`

#### CompletionItemKind.Value

> `readonly` **Value**: `11` = `11`

#### CompletionItemKind.Variable

> `readonly` **Variable**: `5` = `5`

### CompletionTriggerKind

> **CompletionTriggerKind**: `object`

Completion trigger kind (matches Monaco languages.CompletionTriggerKind).

#### CompletionTriggerKind.Invoke

> `readonly` **Invoke**: `0` = `0`

#### CompletionTriggerKind.TriggerCharacter

> `readonly` **TriggerCharacter**: `1` = `1`

#### CompletionTriggerKind.TriggerForIncompleteCompletions

> `readonly` **TriggerForIncompleteCompletions**: `2` = `2`

### DocumentHighlightKind

> **DocumentHighlightKind**: `object`

#### DocumentHighlightKind.Read

> `readonly` **Read**: `1` = `1`

#### DocumentHighlightKind.Text

> `readonly` **Text**: `0` = `0`

#### DocumentHighlightKind.Write

> `readonly` **Write**: `2` = `2`

### IndentAction

> **IndentAction**: `object`

On-Enter indentation action (matches Monaco languages.IndentAction).

#### IndentAction.Indent

> `readonly` **Indent**: `1` = `1`

Insert new line and indent once (relative to the previous line's indentation).

#### IndentAction.IndentOutdent

> `readonly` **IndentOutdent**: `2` = `2`

Insert two new lines: first indented once, second keeping previous indentation.

#### IndentAction.None

> `readonly` **None**: `0` = `0`

Insert new line and copy the previous line's indentation.

#### IndentAction.Outdent

> `readonly` **Outdent**: `3` = `3`

Insert new line and outdent once (relative to the previous line's indentation).

### InlayHintKind

> **InlayHintKind**: `object`

#### InlayHintKind.Parameter

> `readonly` **Parameter**: `2` = `2`

#### InlayHintKind.Type

> `readonly` **Type**: `1` = `1`

### InlineCompletionTriggerKind

> **InlineCompletionTriggerKind**: `object`

#### InlineCompletionTriggerKind.Automatic

> `readonly` **Automatic**: `1` = `1`

#### InlineCompletionTriggerKind.Invoke

> `readonly` **Invoke**: `0` = `0`

### SymbolKind

> **SymbolKind**: `object`

#### SymbolKind.Array

> `readonly` **Array**: `17` = `17`

#### SymbolKind.Boolean

> `readonly` **Boolean**: `16` = `16`

#### SymbolKind.Class

> `readonly` **Class**: `4` = `4`

#### SymbolKind.Constant

> `readonly` **Constant**: `13` = `13`

#### SymbolKind.Constructor

> `readonly` **Constructor**: `8` = `8`

#### SymbolKind.Enum

> `readonly` **Enum**: `9` = `9`

#### SymbolKind.EnumMember

> `readonly` **EnumMember**: `21` = `21`

#### SymbolKind.Event

> `readonly` **Event**: `23` = `23`

#### SymbolKind.Field

> `readonly` **Field**: `7` = `7`

#### SymbolKind.File

> `readonly` **File**: `0` = `0`

#### SymbolKind.Function

> `readonly` **Function**: `11` = `11`

#### SymbolKind.Interface

> `readonly` **Interface**: `10` = `10`

#### SymbolKind.Key

> `readonly` **Key**: `19` = `19`

#### SymbolKind.Method

> `readonly` **Method**: `5` = `5`

#### SymbolKind.Module

> `readonly` **Module**: `1` = `1`

#### SymbolKind.Namespace

> `readonly` **Namespace**: `2` = `2`

#### SymbolKind.Null

> `readonly` **Null**: `20` = `20`

#### SymbolKind.Number

> `readonly` **Number**: `15` = `15`

#### SymbolKind.Object

> `readonly` **Object**: `18` = `18`

#### SymbolKind.Operator

> `readonly` **Operator**: `24` = `24`

#### SymbolKind.Package

> `readonly` **Package**: `3` = `3`

#### SymbolKind.Property

> `readonly` **Property**: `6` = `6`

#### SymbolKind.String

> `readonly` **String**: `14` = `14`

#### SymbolKind.Struct

> `readonly` **Struct**: `22` = `22`

#### SymbolKind.TypeParameter

> `readonly` **TypeParameter**: `25` = `25`

#### SymbolKind.Variable

> `readonly` **Variable**: `12` = `12`

### SymbolTag

> **SymbolTag**: `object`

#### SymbolTag.Deprecated

> `readonly` **Deprecated**: `1` = `1`

### clearLanguageConfigurations()

> **clearLanguageConfigurations**(): `void`

#### Returns

`void`

### clearTokensProviders()

> **clearTokensProviders**(): `void`

#### Returns

`void`

### getEncodedLanguageId()

> **getEncodedLanguageId**(`languageId`): `number`

#### Parameters

##### languageId

`string`

#### Returns

`number`

### getLanguageConfiguration()

> **getLanguageConfiguration**(`languageId`): [`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

#### Parameters

##### languageId

`string`

#### Returns

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

### getLanguages()

> **getLanguages**(): [`ILanguageExtensionPoint`](../interfaces/ILanguageExtensionPoint.md)[]

#### Returns

[`ILanguageExtensionPoint`](../interfaces/ILanguageExtensionPoint.md)[]

### getRegisteredLanguageIds()

> **getRegisteredLanguageIds**(): `string`[]

#### Returns

`string`[]

### getTokensProvider()

> **getTokensProvider**(`languageId`): [`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)

#### Parameters

##### languageId

`string`

#### Returns

[`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)

### onLanguage()

> **onLanguage**(`languageId`, `callback`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### callback

() => `void`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### register()

> **register**(`language`): `void`

#### Parameters

##### language

[`ILanguageExtensionPoint`](../interfaces/ILanguageExtensionPoint.md)

#### Returns

`void`

### registerCodeActionProvider()

> **registerCodeActionProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`CodeActionProvider`](../interfaces/CodeActionProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerCodeLensProvider()

> **registerCodeLensProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`CodeLensProvider`](../interfaces/CodeLensProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerColorProvider()

> **registerColorProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentColorProvider`](../interfaces/DocumentColorProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerCompletionItemProvider()

> **registerCompletionItemProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`CompletionProvider`](../interfaces/CompletionProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDeclarationProvider()

> **registerDeclarationProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DeclarationProvider`](../interfaces/DeclarationProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDefinitionProvider()

> **registerDefinitionProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DefinitionProvider`](../interfaces/DefinitionProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentFormattingEditProvider()

> **registerDocumentFormattingEditProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentFormattingEditProvider`](../interfaces/DocumentFormattingEditProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentHighlightProvider()

> **registerDocumentHighlightProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentHighlightProvider`](../interfaces/DocumentHighlightProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentPasteEditProvider()

> **registerDocumentPasteEditProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentPasteEditProvider`](../interfaces/DocumentPasteEditProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentRangeFormattingEditProvider()

> **registerDocumentRangeFormattingEditProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentRangeFormattingEditProvider`](../interfaces/DocumentRangeFormattingEditProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentRangeSemanticTokensProvider()

> **registerDocumentRangeSemanticTokensProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentRangeSemanticTokensProvider`](../interfaces/DocumentRangeSemanticTokensProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentSemanticTokensProvider()

> **registerDocumentSemanticTokensProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentSemanticTokensProvider`](../interfaces/DocumentSemanticTokensProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerDocumentSymbolProvider()

> **registerDocumentSymbolProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`DocumentSymbolProvider`](../interfaces/DocumentSymbolProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerFoldingRangeProvider()

> **registerFoldingRangeProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`FoldingRangeProvider`](../interfaces/FoldingRangeProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerHoverProvider()

> **registerHoverProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`HoverProvider`](../interfaces/HoverProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerImplementationProvider()

> **registerImplementationProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

`ImplementationProvider`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerInlayHintsProvider()

> **registerInlayHintsProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`InlayHintsProvider`](../interfaces/InlayHintsProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerInlineCompletionsProvider()

> **registerInlineCompletionsProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`InlineCompletionsProvider`](../interfaces/InlineCompletionsProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerLinkedEditingRangeProvider()

> **registerLinkedEditingRangeProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`LinkedEditingRangeProvider`](../interfaces/LinkedEditingRangeProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerLinkProvider()

> **registerLinkProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`LinkProvider`](../interfaces/LinkProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerOnTypeFormattingEditProvider()

> **registerOnTypeFormattingEditProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`OnTypeFormattingEditProvider`](../interfaces/OnTypeFormattingEditProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerReferenceProvider()

> **registerReferenceProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`ReferenceProvider`](../interfaces/ReferenceProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerRenameProvider()

> **registerRenameProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`RenameProvider`](../interfaces/RenameProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerSelectionRangeProvider()

> **registerSelectionRangeProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`SelectionRangeProvider`](../interfaces/SelectionRangeProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerSignatureHelpProvider()

> **registerSignatureHelpProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`SignatureHelpProvider`](../interfaces/SignatureHelpProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerTokensProvider()

> **registerTokensProvider**(`provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### provider

[`MonoTokensProvider`](../interfaces/MonoTokensProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### registerTypeDefinitionProvider()

> **registerTypeDefinitionProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

[`TypeDefinitionProvider`](../interfaces/TypeDefinitionProvider.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### setLanguageConfiguration()

> **setLanguageConfiguration**(`languageId`, `configuration`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### configuration

[`LanguageConfiguration`](../interfaces/LanguageConfiguration.md)

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)

### setTokensProvider()

> **setTokensProvider**(`languageId`, `provider`): [`MonoDisposable`](../type-aliases/MonoDisposable.md)

#### Parameters

##### languageId

`string`

##### provider

`Omit`\<[`MonoTokensProvider`](../interfaces/MonoTokensProvider.md), `"languageId"`\> & `object`

#### Returns

[`MonoDisposable`](../type-aliases/MonoDisposable.md)
