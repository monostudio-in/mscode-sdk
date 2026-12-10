---
title: mscode.app
sidebar_label: app
---

The [`app`](./typedoc/mscode/index.md#mscodeapi) namespace provides native Android hardware-navigation and application lifecycle hooks.

## Methods

### `app.onBackButton(callback)`

Intercepts the Android hardware back button or system back gesture.

- Return `true` (or a Promise resolving to `true`) if your extension consumed the back press (for example, closing an open overlay or modal).
- Return `false` to let the back event bubble up to the default IDE handler or exit prompt.

```ts
import * as mscode from '@mscode/api';

let modalVisible = false;

export function activate(context: mscode.ExtensionContext) {
  const sub = mscode.app.onBackButton(() => {
    if (modalVisible) {
      modalVisible = false;
      return true; // Back press handled
    }
    return false; // Let Mono Studio handle it
  });

  context.subscriptions.push(sub);
}
```

### `app.exitApp()`

Triggers Mono Studio's exit confirmation sequence (`workbench.action.quit`).

```ts
mscode.app.exitApp();
```

## Reference

- [TypeDoc: `app` namespace](./typedoc/mscode/index.md#mscodeapi)
