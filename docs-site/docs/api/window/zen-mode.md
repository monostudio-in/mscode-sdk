---
title: Zen Mode API
sidebar_label: Zen Mode
---

Control distraction-free full-screen editing via `mscode.window.zenMode`.

## API Surface

| Member | Description |
| :--- | :--- |
| `window.zenMode.active` | `boolean` indicating whether Zen Mode is currently active. |
| `window.zenMode.set(active)` | Programmatically enter (`true`) or exit (`false`) Zen Mode. |
| `window.zenMode.toggle()` | Toggle Zen Mode on or off. |
| `window.zenMode.onDidChange(handler)` | Fires whenever Zen Mode changes; returns `Disposable`. |

When Zen Mode is active:
- The Sidebar, Activity Bar, Top Bar, Status Bar, and Terminal Panel chrome are hidden so the Editor Stage fills 100% of the viewport.
- A subtle floating **Exit Zen** button appears in the top-right corner, and pressing the Android hardware Back button exits Zen Mode cleanly.
- The `zenMode` context key updates to `true`.

## Example

```ts
import * as mscode from '@mscode/api';

mscode.window.zenMode.set(true);

const sub = mscode.window.zenMode.onDidChange((isZen) => {
  console.log('Zen mode:', isZen);
});
context.subscriptions.push(sub);
```
