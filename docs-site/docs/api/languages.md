---
title: mscode.languages
sidebar_label: languages
---

The [`languages`](./typedoc/mscode/index.md#mscodeapi) namespace integrates diagnostics (squiggles + Problems panel), snippets, document symbols (Outline & Breadcrumbs), and code formatters directly with Mono Editor.

## Diagnostics

| Member | Description |
| :--- | :--- |
| `languages.createDiagnosticCollection(name)` | Returns a `DiagnosticCollection` with `.set(uri, diagnostics)`, `.clear()`, `.dispose()`. |
| `languages.getDiagnostics(uri?)` | Returns active diagnostics globally or filtered to one URI. |
| `languages.onDidChangeDiagnostics(handler)` | Fires whenever diagnostic markers update. |

```ts
const linter = mscode.languages.createDiagnosticCollection('my-linter');
linter.set(filePath, [
  {
    severity: mscode.DiagnosticSeverity.Error,
    message: 'Unexpected token',
    startLineNumber: 12,
    startColumn: 3,
    endLineNumber: 12,
    endColumn: 10,
    source: 'my-linter',
  },
]);
```

## Formatters

- `languages.registerDocumentFormattingEditProvider(selector, provider)`
- `languages.registerDocumentRangeFormattingEditProvider(selector, provider)`
- `languages.registerOnTypeFormattingEditProvider(selector, provider, firstTriggerCharacter?, ...more)`

`selector` accepts `'php'`, `{ language: 'php', scheme: 'file', pattern: '**/*.php' }`, or an array. Formatters return `FormatterTextEdit[]` (`{ range: MonoRange | Range, newText?, text? }`). See the full [Formatter Extension Guide](/docs/build/formatter-extension).

## Snippets & Outline Symbols

- `languages.registerSnippets(languageId, snippetData)` — Register programmatic snippets (`prefix`, `body`, `description`, `include`, `exclude`).
- `languages.registerSymbolProvider(languageId, { provideSymbols })` — Populate Mono Studio's Outline & Breadcrumb symbols with `DocumentSymbol[]` and `SymbolKind`.

## Reference

- [TypeDoc: `languages` namespace](./typedoc/mscode/index.md#mscodeapi)
