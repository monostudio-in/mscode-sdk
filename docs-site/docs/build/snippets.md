---
title: Code Snippets Extensions
sidebar_label: Snippets
---

Ship reusable tab-stop snippets for any language with a declarative JSON extension—no JavaScript required (or register dynamic snippets via `mscode.languages.registerSnippets`).

## Declarative Snippets (`manifest.json`)

Point `contributes.snippets` to language snippet files:

```json
{
  "id": "acme.react-snippets",
  "name": "React Snippets Pack",
  "version": "1.0.0",
  "contributes": {
    "snippets": [
      {
        "language": "typescriptreact",
        "path": "./snippets/tsx.json"
      },
      {
        "language": "javascriptreact",
        "path": "./snippets/tsx.json"
      }
    ]
  }
}
```

## Snippet File Syntax (`snippets/tsx.json`)

Mono Studio supports standard VS Code placeholders (`$1`, `${1:default}`, `$0` final cursor stop):

```json
{
  "React Functional Component": {
    "prefix": "rfc",
    "body": [
      "import React from 'react';",
      "",
      "export function ${1:ComponentName}() {",
      "  return (",
      "    <div>$0</div>",
      "  );",
      "}"
    ],
    "description": "Create an exported React functional component"
  }
}
```

You can also scaffold a snippet pack in seconds via `npx @monostudio/msce` → **Code Snippets Extension** (`snippets`), or register runtime snippets via [Languages API](/docs/api/languages).
