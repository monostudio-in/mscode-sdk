---
title: Dart & Flutter Language Support
sidebar_label: Dart (dart-mscode)
---

Full Dart & Flutter language server featuring a built-in Web Worker analyzer and optional external `dart language-server --lsp` terminal support.

- **Extension ID**: `language-support.dart`
- **Version**: `1.0.0`
- **Activates**: `dart`

## Features

- Static diagnostics for delimiters, semicolons, unused imports, unused variables, and missing returns
- Type-aware & Flutter widget IntelliSense completions, signature help, inlay hints, go-to-definition, references, rename, and formatting

## Commands

| Title | Command ID |
| --- | --- |
| Dart: Language Server Controls | `dart.lspActions` |
| Dart: Start / Stop / Restart Server | `dart.startServer`, `dart.stopServer`, `dart.restartServer` |
| Dart: Switch Server Mode (Web Worker / Terminal) | `dart.selectServerMode` |
| Dart: Organize Imports | `dart.organizeImports` |
| Dart: Format Document | `dart.formatDocument` |
| Dart: Run Active File | `dart.runFile` |

## Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `lsp.dart.enabled` | `true` | Enable Dart language server |
| `dart.server.mode` | `"web-worker"` | `"web-worker"` or `"terminal"` |
| `dart.diagnostics.unusedImports` / `unusedVariables` / `missingReturn` | `true` | Diagnostic checks |
| `dart.flutter.suggestWidgets` | `true` | Suggest Flutter widget completions |
| `dart.inlayHints.parameterNames` / `variableTypes` | `true` | Inline type and parameter hints |
| `dart.format.tabSize` | `2` | Formatting indentation size |
