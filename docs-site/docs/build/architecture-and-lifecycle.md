---
title: Architecture & Lifecycle
sidebar_label: Architecture & Lifecycle
---

Every extension consists of a declarative `manifest.json` (read by Mono Studio on startup) and an optional CommonJS JavaScript bundle (`main`) loaded lazily when triggered.

## Declarative vs Code Extensions

| Type | Entry Point Needed? | Examples |
| --- | --- | --- |
| **Pure Declarative** | No (`main`, `source`, `activates` omitted) | Color Themes, File Icon Themes, Product Icon Themes, Snippets, Language Packs |
| **Code Extension** | Yes (`main` + optional `source` + `activates`) | Commands, Sidebar panels, LSP servers, Formatters, Tasks, Browser tools |

Pure declarative extensions cost zero JavaScript evaluation time on startup—Mono Studio registers their JSON files directly from `manifest.json`.

## Activation Triggers (`activates`)

For code extensions, `"activates"` tells Mono Studio **when** to load `main` and call `activate(context)`:

| Pattern | Fires when... |
| --- | --- |
| `"*"` | IDE finishes booting (use sparingly—prefer specific triggers!) |
| `"onLanguage:php"` or `"php"` | A file matching language ID `php` opens |
| `"onCommand:my.cmd"` or `"onCommand:lamp.*"` | A matching command executes |
| `"onView:my-sidebar-id"` | The user opens your Sidebar view |
| `[]` / omitted (with `source`) | Treated as eager startup activation when `source` exists |

<Callout type="warning" title="Use 'activates', not 'activationEvents'">
Mono Studio manifests expect `"activates"`. Using VS Code's `"activationEvents"` key will not trigger lazy activation rules unless mapped to `"activates"`.
</Callout>

## Entrypoint Contract: `activate` & `deactivate`

Mono Studio invokes `activate(context)` with an `ExtensionContext`:

```typescript
import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  console.log('Extension folder:', context.extensionPath);
  console.log('Extension ID:', context.extensionId);

  const cmd = mscode.commands.registerCommand('demo.hello', () => {
    mscode.window.showInformationMessage('Activated!');
  });

  // Push every Disposable onto context.subscriptions
  context.subscriptions.push(cmd);
}

export function deactivate() {
  // Optional async or sync teardown
}
```

When an extension is disabled or uninstalled, Mono Studio iterates `context.subscriptions` and calls `.dispose()` on every registered command, menu item, keybinding, sidebar view, output channel, or listener before invoking `deactivate()`.
