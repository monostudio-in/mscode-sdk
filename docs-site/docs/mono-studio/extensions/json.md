---
title: JSON & JSONC Language Support
sidebar_label: JSON (json-mscode)
---

High-precision RFC 8259 & JSONC language server packaged offline with zero external dependencies.

- **Extension ID**: `language-support.json`
- **Version**: `1.0.0`
- **Activates**: `json`, `jsonc`

## Built-in Schemas & Features

- Validates syntax, trailing commas, comments policy (`auto` allows comments in `.jsonc` / `tsconfig.json`), and duplicate keys
- Built-in schema autocomplete and hover docs for `package.json`, `tsconfig.json`, `jsconfig.json`, `manifest.json`, and `.prettierrc`
- Key sorting (`json.sortKeys`) and minifying (`json.minifyDocument`)

## Commands

| Title | Command ID |
| --- | --- |
| JSON: Language Server Controls | `json.lspActions` |
| JSON: Start / Stop / Restart Server | `json.startServer`, `json.stopServer`, `json.restartServer` |
| JSON: Format Document | `json.formatDocument` |
| JSON: Sort Object Keys | `json.sortKeys` |
| JSON: Minify Document | `json.minifyDocument` |

## Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `lsp.json.enabled` / `lsp.jsonc.enabled` | `true` | Enable JSON/JSONC language server |
| `json.validate.enable` | `true` | Syntax validation |
| `json.comments.policy` | `"auto"` | Allow/reject comments (`auto`, `allow`, `error`) |
| `json.trailingCommas.policy` | `"auto"` | Trailing comma policy |
| `json.duplicateKeys.severity` | `"warning"` | Severity when an object repeats keys |
| `json.schema.validate` | `true` | Validate against built-in JSON schemas |
| `json.format.indentSize` | `2` | Indentation width |
