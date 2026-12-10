---
title: ExtensionContext & Manifest Types
sidebar_label: Context & Manifest
---

When Mono Studio activates your extension, it passes an [`ExtensionContext`](./typedoc/mscode/index.md#extensioncontext) instance into `activate(context)`.

## `ExtensionContext` Members

| Property | Type | Description |
| :--- | :--- | :--- |
| `subscriptions` | `Disposable[]` | Push every registered command, listener, view, and status item here so Mono Studio disposes them automatically on disable/uninstall. |
| `extensionId` | `string` | Unique identifier of the running extension. |
| `extensionPath` | `string` | Absolute runtime path where the extension assets live. |
| `extension` | [`ExtensionMetadata`](./typedoc/mscode/index.md#extensionmetadata) | Contains `id`, `extensionPath`, `isActive`, and parsed `manifestJSON`. |

## `Disposable` Contract

Every registration method (`commands.registerCommand`, `languages.registerSnippets`, `window.sidebar.registerPanel`, event listeners, etc.) returns:

```ts
export interface Disposable {
  dispose(): unknown;
}
```

Push disposables into `context.subscriptions` immediately on creation:

```ts
export function activate(context: mscode.ExtensionContext) {
  context.subscriptions.push(
    mscode.commands.registerCommand('acme.inspect', () => {
      console.log('Extension path:', context.extensionPath);
      console.log('Manifest version:', context.extension.manifestJSON.version);
    }),
    mscode.workspace.onDidSaveTextDocument((filePath) => {
      console.log('Saved:', filePath);
    }),
  );
}
```

## `ExtensionManifest` (`manifest.json`)

The [`ExtensionManifest`](./typedoc/mscode/index.md#extensionmanifest) interface mirrors what `msce validate` checks at build time:

| Field | Required | Purpose |
| :--- | :--- | :--- |
| `id` | Yes | Unique extension ID (for example `publisher.extension-name`). |
| `name` | Yes | Display name in the Extensions sidebar & Store. |
| `version` | Yes | SemVer string such as `1.0.0`. |
| `publisher` | Recommended | Publisher identifier matching your store namespace. |
| `main` | If code exists | Path to built bundle (typically `dist/extension.js`). |
| `activates` | Optional | Activation events (`"*"`, `"onLanguage:php"`, `"onCommand:..."`, `"onView:..."`). |
| `contributes` | Optional | Declarative commands, menus, keybindings, settings, themes, icons, snippets, languages, and localizations. |

For interactive validation and JSON examples, see the [Manifest Reference](/docs/build/manifest-reference).
