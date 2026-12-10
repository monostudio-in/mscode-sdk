---
title: Settings & Persistent State
sidebar_label: Settings & Storage
---

Register user-configurable settings under Mono Studio's Settings UI and read or update them at runtime using `mscode.workspace`.

## Step 1: Contribute Settings Schema

You can declare `contributes.configuration` inline inside `manifest.json` or point to an external JSON file (`"./settings.json"`):

```json
{
  "contributes": {
    "configuration": {
      "title": "Acme Formatter",
      "properties": {
        "acme.tabWidth": {
          "type": "number",
          "default": 2,
          "title": "Tab Width",
          "description": "Number of spaces per indentation level."
        },
        "acme.mode": {
          "type": "select",
          "default": "fast",
          "enum": ["fast", "strict"],
          "title": "Formatting Mode",
          "description": "Choose speed vs full AST verification."
        },
        "acme.formatOnSave": {
          "type": "boolean",
          "default": false,
          "title": "Format On Save",
          "description": "Format document automatically when saving."
        }
      }
    }
  }
}
```

## Step 2: Read, React & Update at Runtime

<ApiExample title="Reading and reacting to configuration changes" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const cfg = mscode.workspace.getConfiguration('acme');
  const tabWidth = cfg.get<number>('tabWidth', 2);
  console.log('Current tab width:', tabWidth);

  const sub = mscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration('acme.tabWidth')) {
      const updated = mscode.workspace.getConfiguration('acme').get('tabWidth', 2);
      mscode.window.showInformationMessage(\`Tab width updated to \${updated}\`);
    }
  });

  context.subscriptions.push(sub);
}`} />

## Workspace Files & Diagnostics Reading

Use `mscode.workspace` together with `mscode.fs` for persisting extension files:

- Read current workspace path via `mscode.workspace.workspacePath` or `mscode.workspace.workspaceFolders`.
- Write config/cache files inside workspace or extension storage using `mscode.fs.writeFile()` and `mscode.fs.mkdir()`.

Never hardcode API keys or secrets inside `manifest.json` or extension source code—ask the user via a command input box (`window.showInputBox({ password: true })`) or setting.
