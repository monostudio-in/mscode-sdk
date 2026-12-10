---
title: Language Registration & Syntax Support
sidebar_label: Language Support
---

Add support for a new file extension, language ID, comment/bracket rules, and TextMate grammar or inline completions inside **Mono Editor**.

## Registering a Language in `manifest.json`

Declare the language ID, file extensions, aliases, and optional language configuration JSON:

```json
{
  "id": "acme.toml-support",
  "name": "TOML Language Support",
  "version": "1.0.0",
  "contributes": {
    "languages": [
      {
        "id": "toml",
        "aliases": ["TOML", "toml"],
        "extensions": [".toml"],
        "configuration": "./language-configuration.json"
      }
    ],
    "grammars": [
      {
        "language": "toml",
        "scopeName": "source.toml",
        "path": "./syntaxes/toml.tmLanguage.json"
      }
    ]
  }
}
```

## `language-configuration.json`

Controls toggle-comment shortcuts (`Ctrl+/`), auto-closing pairs, and surrounding brackets:

```json
{
  "comments": {
    "lineComment": "#"
  },
  "brackets": [
    ["{", "}"],
    ["[", "]"]
  ],
  "autoClosingPairs": [
    { "open": "{", "close": "}" },
    { "open": "[", "close": "]" },
    { "open": "\"", "close": "\"" }
  ]
}
```

Next steps:
- Connect diagnostics, hover, and completions with an LSP server: [LSP Language Client](/docs/build/lsp-extension).
- Add formatting support: [Formatter Extension](/docs/build/formatter-extension).
