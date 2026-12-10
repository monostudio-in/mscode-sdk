---
title: Status Bar, Notifications & Output Channels
sidebar_label: Status Bar & Notifications
---

Surface real-time extension state cleanly without cluttering the user's screen.

## Status Bar Items

Use `mscode.window.createStatusBarItem()` to add clickable indicators along the bottom status bar (ideal for `{PHP}`, `Prettier`, server port indicators, or build status):

<ApiExample title="Creating an interactive status bar item" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const item = mscode.window.createStatusBarItem('right', 100);
  item.text = '$(globe) Preview: 8000';
  item.tooltip = 'Click to toggle preview server';
  item.command = 'acme.toggleServer';
  item.show();

  context.subscriptions.push(item);
}`} />

## Notifications & Quick Picks

Prompt users only when needed using native modal/toast dialogs:

- `mscode.window.showInformationMessage('Build succeeded', 'Open Output', 'Dismiss')`
- `mscode.window.showWarningMessage('Missing config file')`
- `mscode.window.showErrorMessage('Server exited with code 1')`
- `await mscode.window.showQuickPick(['Option A', 'Option B'], { placeHolder: 'Select target' })`
- `await mscode.window.showInputBox({ prompt: 'Enter server port', value: '8000' })`

## Output Channels

Always stream long logs to a dedicated **Output** channel instead of spamming toast notifications:

```typescript
const out = mscode.window.createOutputChannel('Acme Language Server');
out.appendLine('[info] Worker initialized');
out.show(true); // preserveFocus = true
context.subscriptions.push(out);
```

See [Window UI Feedback API](/docs/api/window/ui-feedback) for every method signature.
