---
title: mscode.env
sidebar_label: env
---

Environment helpers for safely opening external URLs (Chrome Custom Tab on Android) and reacting when the user returns to Mono Studio (`mscode.env`).

```ts
import { env } from '@mscode/api';
```

## API Methods

### `openExternal(url: string): Promise<boolean>`

Opens an `http://` or `https://` URL in an external browser (Chrome Custom Tab on Android, or a new tab on web). Resolves to `true` when the browser launched successfully.

### `onDidFinishExternalBrowser(handler: () => void): Disposable`

Fires when the user dismisses the external browser / Chrome Custom Tab and returns to the app.

## Example

```ts
import type { ExtensionContext } from '@mscode/api';
import * as mscode from '@mscode/api';

export function activate(context: ExtensionContext) {
  const finishListener = mscode.env.onDidFinishExternalBrowser(() => {
    mscode.window.toast.info('Welcome back to Mono Studio!');
  });

  const openDocs = mscode.commands.registerCommand('acme.openDocs', async () => {
    await mscode.env.openExternal('https://monostudio-code.vercel.app');
  });

  context.subscriptions.push(finishListener, openDocs);
}
```
