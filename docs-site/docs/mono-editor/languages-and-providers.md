---
title: Languages, Tokenizers & LSP Providers
description: Complete reference for the languages namespace, 80+ built-in language IDs, LanguageConfiguration, regex tokenizers, and all 22 LSP providers.
---

# Languages, Tokenizers & LSP Providers

Mono Editor includes a Monaco-compatible [`languages`](./typedoc/index/variables/languages.md) namespace combining language registration, `LanguageConfiguration`, stateful linear-time syntax tokenizers, and **22 LSP language-feature providers**.

---

## `languages` Namespace Reference

### Registration & Configuration

| Method | Signature / Role |
| :--- | :--- |
| `languages.register(point)` | Register [`ILanguageExtensionPoint`](./typedoc/index/interfaces/ILanguageExtensionPoint.md) (`id`, `extensions`, `filenames`, `aliases`, `mimetypes`) |
| `languages.getLanguages()` | Return all registered `ILanguageExtensionPoint[]` |
| `languages.setLanguageConfiguration(id, cfg)` | Register [`LanguageConfiguration`](./typedoc/index/interfaces/LanguageConfiguration.md); returns [`MonoDisposable`](./typedoc/index/type-aliases/MonoDisposable.md) |
| `languages.getLanguageConfiguration(id)` | Retrieve active configuration for `id` |
| `languages.clearLanguageConfigurations()` | Clear custom language configurations |
| `languages.onLanguage(id, cb)` | Fire callback when a model/editor activates language `id` |
| `languages.getEncodedLanguageId(id)` | Stable numeric encoded language id |

Top-level functional exports also available directly from `@monostudio/editor`: [`registerLanguage`](./typedoc/index/functions/registerLanguage.md), [`getLanguages`](./typedoc/index/functions/getLanguages.md), [`setLanguageConfiguration`](./typedoc/index/functions/setLanguageConfiguration.md), [`getLanguageConfiguration`](./typedoc/index/functions/getLanguageConfiguration.md), [`clearLanguageConfigurations`](./typedoc/index/functions/clearLanguageConfigurations.md), [`registerDefaultLanguages`](./typedoc/index/functions/registerDefaultLanguages.md), [`registerDefaultLanguageConfigurations`](./typedoc/index/functions/registerDefaultLanguageConfigurations.md), and [`evaluateOnEnter`](./typedoc/index/functions/evaluateOnEnter.md).

### Tokenization Registration & Inspection

- `languages.registerTokensProvider(provider)` — Register a [`MonoTokensProvider`](./typedoc/index/interfaces/MonoTokensProvider.md)
- `languages.setTokensProvider(languageId, provider)` — Monaco-style shorthand without repeating `languageId`
- `languages.getTokensProvider(languageId)` — Inspect registered tokenizer
- `languages.getRegisteredLanguageIds()` — List all tokenizer language IDs
- `languages.clearTokensProviders()` — Reset custom token providers
- `editor.tokenize(text, languageId)` / `editor.colorize(text, languageId, options?)` / `editor.colorizeElement(domNode, options?)` — Standalone tokenization and HTML colorization helpers

### Attached Enum Constants

| Constant | Reference |
| :--- | :--- |
| `languages.CompletionItemKind` | [`CompletionItemKind`](./typedoc/index/variables/CompletionItemKind.md) |
| `languages.CompletionItemInsertTextRule` | [`CompletionItemInsertTextRule`](./typedoc/index/variables/CompletionItemInsertTextRule.md) |
| `languages.CompletionTriggerKind` | [`CompletionTriggerKind`](./typedoc/index/variables/CompletionTriggerKind.md) |
| `languages.IndentAction` | [`IndentAction`](./typedoc/index/variables/IndentAction.md) |
| `languages.InlineCompletionTriggerKind` | [`InlineCompletionTriggerKind`](./typedoc/index/variables/InlineCompletionTriggerKind.md) |
| `languages.InlayHintKind` | [`InlayHintKind`](./typedoc/index/variables/InlayHintKind.md) |
| `languages.DocumentHighlightKind` | [`DocumentHighlightKind`](./typedoc/index/variables/DocumentHighlightKind.md) |
| `languages.SymbolKind` | [`SymbolKind`](./typedoc/index/variables/SymbolKind.md) |
| `languages.SymbolTag` | [`SymbolTag`](./typedoc/index/variables/SymbolTag.md) |

---

## Built-in Languages (80+ Language IDs & Aliases)

Calling [`createMonoEditor`](./typedoc/index/functions/createMonoEditor.md), `<MonoEditor />`, or [`registerDefaultLanguages`](./typedoc/index/functions/registerDefaultLanguages.md) registers linear-time, ReDoS-safe tokenizers for all built-in languages and aliases:

- **Core Web & General:** `plaintext`, `javascript`, `js`, `typescript`, `ts`, `tsx`, `jsx`, `javascriptreact`, `typescriptreact`, `json`, `jsonc`, `css`, `scss`, `sass`, `less`, `html`, `vue`, `svelte`, `astro`, `xml`
- **Systems & Backend:** `python`, `py`, `java`, `cpp`, `c`, `c++`, `csharp`, `cs`, `rust`, `rs`, `go`, `golang`, `kotlin`, `kt`, `swift`, `php`, `ruby`, `rb`, `dart`, `scala`, `objective-c`, `objc`, `zig`, `nim`, `asm`
- **Functional, Scripting & Scientific:** `lua`, `perl`, `r`, `elixir`, `haskell`, `clojure`, `ocaml`, `fsharp`, `erlang`, `julia`, `groovy`, `powershell`, `ps1`, `bat`, `shell`, `bash`, `sh`, `shellscript`
- **Data, Schemas, Infra & Markup:** `markdown`, `md`, `yaml`, `yml`, `toml`, `sql`, `graphql`, `protobuf`, `proto`, `prisma`, `hcl`, `terraform`, `dockerfile`, `makefile`, `cmake`, `ini`, `properties`, `dotenv`, `nginx`, `solidity`, `glsl`, `wgsl`, `latex`, `tex`

### Exported Tokenizer Factories

Six tokenizer factories are exported directly for reuse or custom embedding: [`createJavaTokensProvider`](./typedoc/index/functions/createJavaTokensProvider.md), [`createCppTokensProvider`](./typedoc/index/functions/createCppTokensProvider.md), [`createMarkdownTokensProvider`](./typedoc/index/functions/createMarkdownTokensProvider.md), [`createYamlTokensProvider`](./typedoc/index/functions/createYamlTokensProvider.md), [`createShellTokensProvider`](./typedoc/index/functions/createShellTokensProvider.md), and [`createSqlTokensProvider`](./typedoc/index/functions/createSqlTokensProvider.md).

---

## Custom Tokenizers (`createRegexTokensProvider`)

Build custom ReDoS-safe multi-state tokenizers with [`createRegexTokensProvider`](./typedoc/index/functions/createRegexTokensProvider.md):

```ts
import { languages, createRegexTokensProvider } from '@monostudio/editor';

languages.registerTokensProvider(
  createRegexTokensProvider({
    languageId: 'mylang',
    keywords: ['fn', 'let', 'return', 'if', 'else'],
    initialState: 0,
    rules: [
      { pattern: /\/\*[\s\S]*?\*\//, type: 'comment' },
      { pattern: /\/\*[\s\S]*/, type: 'comment', nextState: 1 },
      { pattern: /[\s\S]*?\*\//, type: 'comment', whenState: 1, nextState: 0 },
      { pattern: /[\s\S]+/, type: 'comment', whenState: 1, nextState: 1 },
      { pattern: /\/\/.*/, type: 'comment' },
      { pattern: /"(?:\\.|[^"\\])*"/, type: 'string' },
      { pattern: /\b\d+(?:\.\d+)?\b/, type: 'number' },
      { pattern: /[+\-*/=<>!]+/, type: 'operator' },
    ],
  }),
);
```

### 31 Semantic Token Roles (`MonoTokenType`)

Every [`MonoToken`](./typedoc/index/interfaces/MonoToken.md) assigns 1-based inclusive `startColumn`, exclusive `endColumn`, and one of the 31 [`MonoTokenType`](./typedoc/index/type-aliases/MonoTokenType.md) roles (styled via [`DEFAULT_TOKEN_COLORS`](./typedoc/index/variables/DEFAULT_TOKEN_COLORS.md) or theme overrides):

`plain` · `comment` · `string` · `stringEscape` · `templateDelimiter` · `keyword` · `keywordControl` · `number` · `boolean` · `regexp` · `operator` · `punctuation` · `variable` · `function` · `type` · `class` · `property` · `decorator` · `tag` · `attribute` · `selector` · `unit` · `constant` · `macro` · `heading` · `emphasis` · `strong` · `link` · `math` · `codeInline` · `invalid`

Multi-language lines (such as `<script>` or `<style>` inside HTML) also return optional [`LanguageSegment`](./typedoc/index/interfaces/LanguageSegment.md) spans inside [`LineTokenizeResult`](./typedoc/index/interfaces/LineTokenizeResult.md). See [`RegexProviderOptions`](./typedoc/index/interfaces/RegexProviderOptions.md), [`RegexRule`](./typedoc/index/interfaces/RegexRule.md), and [`TokenizeLineOptions`](./typedoc/index/interfaces/TokenizeLineOptions.md).

---

## `LanguageConfiguration` & On-Enter Rules

[`LanguageConfiguration`](./typedoc/index/interfaces/LanguageConfiguration.md) controls comments, bracket matching, word boundaries, auto-closing/surrounding pairs, indentation rules, Enter actions, folding rules, and document structure rules:

- `comments`: [`CommentRule`](./typedoc/index/interfaces/CommentRule.md) (`lineComment`, `blockComment`)
- `brackets`: [`CharacterPair`](./typedoc/index/type-aliases/CharacterPair.md)[]
- `wordPattern`: `RegExp`
- `autoClosingPairs` ([`IAutoClosingPairConditional`](./typedoc/index/interfaces/IAutoClosingPairConditional.md)[]), `surroundingPairs` ([`IAutoClosingPair`](./typedoc/index/interfaces/IAutoClosingPair.md)[]), `autoCloseBefore` (`string`)
- `indentationRules`: [`IndentationRule`](./typedoc/index/interfaces/IndentationRule.md) (`increaseIndentPattern`, `decreaseIndentPattern`, `indentNextLinePattern`, `unIndentedLinePattern`)
- `onEnterRules`: [`OnEnterRule`](./typedoc/index/interfaces/OnEnterRule.md)[] emitting [`EnterAction`](./typedoc/index/interfaces/EnterAction.md) (`IndentAction.None | Indent | IndentOutdent | Outdent`), evaluated via [`evaluateOnEnter`](./typedoc/index/functions/evaluateOnEnter.md) -> [`EvaluatedEnterResult`](./typedoc/index/interfaces/EvaluatedEnterResult.md)
- `folding`: [`FoldingRules`](./typedoc/index/interfaces/FoldingRules.md) (`offSide`, [`FoldingMarkers`](./typedoc/index/interfaces/FoldingMarkers.md))
- `structure`: [`StructureLanguageRules`](./typedoc/index/interfaces/StructureLanguageRules.md)

Behavior option types: [`AutoClosingBehavior`](./typedoc/index/type-aliases/AutoClosingBehavior.md), [`AutoSurroundBehavior`](./typedoc/index/type-aliases/AutoSurroundBehavior.md), and [`AutoIndentBehavior`](./typedoc/index/type-aliases/AutoIndentBehavior.md).

---

## All 22 LSP Feature Providers (`languages.register*Provider`)

The [`languageFeatures`](./typedoc/index/variables/languageFeatures.md) registry backs all 22 Monaco-compatible registration methods on `languages`. All return a [`MonoDisposable`](./typedoc/index/type-aliases/MonoDisposable.md):

| Category | Registration Method | Provider & Key Types |
| :--- | :--- | :--- |
| Completions | `registerCompletionItemProvider` | [`CompletionProvider`](./typedoc/index/interfaces/CompletionProvider.md), [`CompletionList`](./typedoc/index/interfaces/CompletionList.md), [`CompletionItem`](./typedoc/index/interfaces/CompletionItem.md) |
| Inline AI Ghost Text | `registerInlineCompletionsProvider` | [`InlineCompletionsProvider`](./typedoc/index/interfaces/InlineCompletionsProvider.md), [`InlineCompletionContext`](./typedoc/index/interfaces/InlineCompletionContext.md), [`InlineCompletionList`](./typedoc/index/interfaces/InlineCompletionList.md), [`InlineCompletionItem`](./typedoc/index/interfaces/InlineCompletionItem.md) |
| Hover | `registerHoverProvider` | [`HoverProvider`](./typedoc/index/interfaces/HoverProvider.md), [`Hover`](./typedoc/index/interfaces/Hover.md), [`IMarkdownString`](./typedoc/index/interfaces/IMarkdownString.md) |
| Signature Help | `registerSignatureHelpProvider` | [`SignatureHelpProvider`](./typedoc/index/interfaces/SignatureHelpProvider.md), [`SignatureHelpContext`](./typedoc/index/interfaces/SignatureHelpContext.md), [`SignatureHelpResult`](./typedoc/index/interfaces/SignatureHelpResult.md), [`SignatureHelp`](./typedoc/index/interfaces/SignatureHelp.md), [`SignatureInformation`](./typedoc/index/interfaces/SignatureInformation.md), [`ParameterInformation`](./typedoc/index/interfaces/ParameterInformation.md) |
| Inlay Hints | `registerInlayHintsProvider` | [`InlayHintsProvider`](./typedoc/index/interfaces/InlayHintsProvider.md), [`InlayHint`](./typedoc/index/interfaces/InlayHint.md), [`InlayHintLabelPart`](./typedoc/index/interfaces/InlayHintLabelPart.md) |
| Folding | `registerFoldingRangeProvider` | [`FoldingRangeProvider`](./typedoc/index/interfaces/FoldingRangeProvider.md), [`FoldingRange`](./typedoc/index/interfaces/FoldingRange.md) |
| Formatting (Document) | `registerDocumentFormattingEditProvider` | [`DocumentFormattingEditProvider`](./typedoc/index/interfaces/DocumentFormattingEditProvider.md), [`FormattingOptions`](./typedoc/index/interfaces/FormattingOptions.md), [`TextEdit`](./typedoc/index/interfaces/TextEdit.md) |
| Formatting (Range) | `registerDocumentRangeFormattingEditProvider` | [`DocumentRangeFormattingEditProvider`](./typedoc/index/interfaces/DocumentRangeFormattingEditProvider.md) |
| Formatting (On Type) | `registerOnTypeFormattingEditProvider` | [`OnTypeFormattingEditProvider`](./typedoc/index/interfaces/OnTypeFormattingEditProvider.md) |
| Definition | `registerDefinitionProvider` | [`DefinitionProvider`](./typedoc/index/interfaces/DefinitionProvider.md), [`Location`](./typedoc/index/interfaces/Location.md), [`LocationLink`](./typedoc/index/interfaces/LocationLink.md) |
| Type Definition | `registerTypeDefinitionProvider` | [`TypeDefinitionProvider`](./typedoc/index/interfaces/TypeDefinitionProvider.md) |
| Implementation | `registerImplementationProvider` | `ImplementationProvider` (same shape as `DefinitionProvider`) |
| Declaration | `registerDeclarationProvider` | [`DeclarationProvider`](./typedoc/index/interfaces/DeclarationProvider.md) |
| References | `registerReferenceProvider` | [`ReferenceProvider`](./typedoc/index/interfaces/ReferenceProvider.md), [`ReferenceContext`](./typedoc/index/interfaces/ReferenceContext.md) |
| Document Highlights | `registerDocumentHighlightProvider` | [`DocumentHighlightProvider`](./typedoc/index/interfaces/DocumentHighlightProvider.md), [`DocumentHighlight`](./typedoc/index/interfaces/DocumentHighlight.md) |
| Document Symbols | `registerDocumentSymbolProvider` | [`DocumentSymbolProvider`](./typedoc/index/interfaces/DocumentSymbolProvider.md), [`DocumentSymbol`](./typedoc/index/interfaces/DocumentSymbol.md) |
| Links | `registerLinkProvider` | [`LinkProvider`](./typedoc/index/interfaces/LinkProvider.md), [`ILinksList`](./typedoc/index/interfaces/ILinksList.md), [`ILink`](./typedoc/index/interfaces/ILink.md) |
| Smart Selection | `registerSelectionRangeProvider` | [`SelectionRangeProvider`](./typedoc/index/interfaces/SelectionRangeProvider.md), [`SelectionRange`](./typedoc/index/interfaces/SelectionRange.md) |
| Semantic Tokens (Doc) | `registerDocumentSemanticTokensProvider` | [`DocumentSemanticTokensProvider`](./typedoc/index/interfaces/DocumentSemanticTokensProvider.md), [`SemanticTokens`](./typedoc/index/interfaces/SemanticTokens.md), [`SemanticTokensEdits`](./typedoc/index/interfaces/SemanticTokensEdits.md), [`SemanticTokensEdit`](./typedoc/index/interfaces/SemanticTokensEdit.md), [`SemanticTokensLegend`](./typedoc/index/interfaces/SemanticTokensLegend.md) |
| Semantic Tokens (Range) | `registerDocumentRangeSemanticTokensProvider` | [`DocumentRangeSemanticTokensProvider`](./typedoc/index/interfaces/DocumentRangeSemanticTokensProvider.md) |
| Paste Edits | `registerDocumentPasteEditProvider` | [`DocumentPasteEditProvider`](./typedoc/index/interfaces/DocumentPasteEditProvider.md), [`DocumentPasteContext`](./typedoc/index/interfaces/DocumentPasteContext.md), [`DocumentPasteEdit`](./typedoc/index/interfaces/DocumentPasteEdit.md) |
| Rename | `registerRenameProvider` | [`RenameProvider`](./typedoc/index/interfaces/RenameProvider.md), [`RenameLocation`](./typedoc/index/interfaces/RenameLocation.md), [`WorkspaceEdit`](./typedoc/index/interfaces/WorkspaceEdit.md), [`IWorkspaceTextEdit`](./typedoc/index/interfaces/IWorkspaceTextEdit.md) |
| Code Actions | `registerCodeActionProvider` | [`CodeActionProvider`](./typedoc/index/interfaces/CodeActionProvider.md), [`CodeActionContext`](./typedoc/index/interfaces/CodeActionContext.md), [`CodeActionList`](./typedoc/index/interfaces/CodeActionList.md), [`CodeAction`](./typedoc/index/interfaces/CodeAction.md) |
| Color Picker | `registerColorProvider` | [`DocumentColorProvider`](./typedoc/index/interfaces/DocumentColorProvider.md), [`IColor`](./typedoc/index/interfaces/IColor.md), [`IColorInformation`](./typedoc/index/interfaces/IColorInformation.md), [`IColorPresentation`](./typedoc/index/interfaces/IColorPresentation.md) |
| CodeLens | `registerCodeLensProvider` | [`CodeLensProvider`](./typedoc/index/interfaces/CodeLensProvider.md), [`CodeLensList`](./typedoc/index/interfaces/CodeLensList.md), [`CodeLens`](./typedoc/index/interfaces/CodeLens.md) |
| Linked Editing | `registerLinkedEditingRangeProvider` | [`LinkedEditingRangeProvider`](./typedoc/index/interfaces/LinkedEditingRangeProvider.md), [`LinkedEditingRanges`](./typedoc/index/interfaces/LinkedEditingRanges.md) |

*(Plus both full and range variants of Document Semantic Tokens and Formatting listed above.)*

### Semantic Token & Signature Help Utilities

- [`SemanticTokensCache`](./typedoc/index/classes/SemanticTokensCache.md): incremental delta cache per model version producing [`SemanticTokenSpan`](./typedoc/index/interfaces/SemanticTokenSpan.md) overlays
- [`decodeSemanticTokens`](./typedoc/index/functions/decodeSemanticTokens.md): decodes LSP 5-integer relative tuples into absolute 1-based spans
- [`applySemanticTokenEdits`](./typedoc/index/functions/applySemanticTokenEdits.md): applies delta [`SemanticTokensEdits`](./typedoc/index/interfaces/SemanticTokensEdits.md) onto a cached integer stream
- [`analyzeCallContext`](./typedoc/index/functions/analyzeCallContext.md): computes nested call expression context -> [`ActiveCallContext`](./typedoc/index/interfaces/ActiveCallContext.md)
- [`resolveParameterLabelRange`](./typedoc/index/functions/resolveParameterLabelRange.md): resolves `[start, end)` substring bounds for highlighting the active parameter label inside signature help
