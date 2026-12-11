---
title: mscode.extensions
sidebar_label: extensions
---

The [`extensions`](./typedoc/mscode/index.md#mscodeapi) namespace inspects installed extensions, integrates extension packs with the Cloud Marketplace, and listens for extension state changes.

## Methods

| Signature | Return Type | Description |
| :--- | :--- | :--- |
| `extensions.all()` | `ExtensionInfo[]` | All built-in and user-installed extensions. |
| `extensions.getExtension(extensionId)` | `ExtensionInfo \| undefined` | Look up one extension by full ID (`publisher.name`). |
| `extensions.installExtension(extensionId)` | `Promise<boolean>` | Download and install an extension from the marketplace. |
| `extensions.showMarketplace(searchQuery?)` | `void` | Open the Extensions sidebar view, optionally pre-filtered. |
| `extensions.onDidChange(handler)` | `Disposable` | Fires when extensions are installed, uninstalled, enabled, or disabled. |

## Example

```ts
import * as mscode from '@mscode/api';

export async function ensureCompanionExtension() {
  const prettier = mscode.extensions.getExtension('monostudio-in.prettier-mscode');
  if (!prettier) {
    const installed = await mscode.extensions.installExtension('monostudio-in.prettier-mscode');
    if (installed) {
      mscode.window.toast.success('Prettier helper installed');
    }
  }
}
```

## Reference

- [TypeDoc: `extensions` namespace](./typedoc/mscode/index.md#mscodeapi)
