---
title: mscode.termis
sidebar_label: termis
---

The [`termis`](./typedoc/mscode/namespaces/termis.md) namespace controls Mono Studio's integrated **Termis** panel container (`'terminal' | 'output' | 'problems'`) across all dockable placements.

## State Properties

| Property | Type | Values |
| :--- | :--- | :--- |
| `termis.isVisible` | `boolean` | Whether Termis is open. |
| `termis.activeView` | `TermisView` | `'terminal' \| 'output' \| 'problems'` |
| `termis.location` | `TermisLocation` | `'tab' \| 'bottom-floating' \| 'bottom-bar' \| 'top-bar' \| 'right-panel'` |
| `termis.isMinimized` | `boolean` | Whether the panel is minimized. |

## Methods

- `termis.openPanel(view?, options?)` — Open Termis to `'terminal' | 'output' | 'problems'` at `{ location: TermisLocation | 'auto' }`.
- `termis.openInTab(view?)`
- `termis.openInBottomFloating(view?)`
- `termis.openInBottomBar(view?)`
- `termis.openInTopBar(view?)`
- `termis.openInRightPanel(view?)`
- `termis.toggleBottomBar(view?)`
- `termis.minimizePanel()` / `termis.restorePanel(view?)` / `termis.closePanel()`
- `termis.setBottomHeight(height)` / `termis.setRightWidth(width)`
- `termis.setActiveView(view, options?)`

## Events

- `termis.onDidOpenTermisPanel(handler)`
- `termis.onDidCloseTermisPanel(handler)`
- `termis.onDidChangeTermisActiveView(handler)`

## Example

```ts
mscode.termis.openPanel('output', { location: 'bottom-bar' });
```

## Reference

- [TypeDoc: `termis` namespace](./typedoc/mscode/namespaces/termis.md)
