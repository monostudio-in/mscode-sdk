---
title: mscode.secrets
sidebar_label: secrets
---

Per-extension scoped secret storage API (`mscode.secrets`).

```ts
import { secrets } from '@mscode/api';
```

> **Security note:** Secrets are currently persisted using local obfuscated storage scoped to your extension ID. OS-backed Android Keystore encryption is planned for a future release.

## API Methods

### `get(key: string): Promise<string | undefined>`

Reads a stored secret for the current extension. Returns `undefined` when the key does not exist.

### `store(key: string, value: string): Promise<void>`

Creates or replaces a secret value scoped to the current extension and emits `onDidChange`.

### `delete(key: string): Promise<void>`

Deletes a stored secret for the current extension and emits `onDidChange`.

### `onDidChange(handler: (e: SecretStorageChangeEvent) => void): Disposable`

Fires whenever a secret owned by your extension is stored, updated, or deleted.

```ts
export interface SecretStorageChangeEvent {
  key: string;
}
```

## Example

```ts
import type { ExtensionContext } from '@mscode/api';
import * as mscode from '@mscode/api';

export async function activate(context: ExtensionContext) {
  const disposable = mscode.secrets.onDidChange((e) => {
    console.log('Secret updated:', e.key);
  });
  context.subscriptions.push(disposable);

  await mscode.secrets.store('apiToken', 'example-token');
  const token = await mscode.secrets.get('apiToken');
  if (!token) {
    mscode.window.toast.warning('No API token configured.');
  }
}
```
