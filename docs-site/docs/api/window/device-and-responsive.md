---
title: Device, Size Classes & Responsive Workbench
sidebar_label: Device & Responsive
---

Build extensions that feel native across Android phones, foldables, tablets, and desktop screens using `mscode.window.device` and `mscode.window.sizeClass`.

## Size Classes

Mono Studio classifies the editor stage width using **±24dp hysteresis** so rotating or toggling a drawer never causes UI flapping:

| `sizeClass` | Stage Width | Default Split Behavior |
| :--- | :--- | :--- |
| `'compact'` | `< 600dp` | Up to 2 stacked rows (or Paged mode); collapses secondary groups to 36dp strip while soft keyboard is open. |
| `'medium'` | `600dp – 840dp` | Up to 2 columns × 2 rows side-by-side or stacked splits. |
| `'expanded'` | `> 840dp` | Full nested VS Code split grid (up to 4 columns × 3 rows). |

## `window.device` Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| `sizeClass` | `'compact' \| 'medium' \| 'expanded'` | Active responsive breakpoint (also available at `window.sizeClass`). |
| `formFactor` | `'phone' \| 'tablet' \| 'foldable' \| 'desktop'` | Inferred device form factor. |
| `orientation` | `'portrait' \| 'landscape'` | Current viewport orientation. |
| `pointer` | `'touch' \| 'mouse' \| 'pen'` | Most recent active input pointer. |
| `hasHardwareKeyboard` | `boolean` | `true` when physical keyboard shortcuts or desktop input are detected. |
| `posture` | `'flat' \| 'half-open' \| 'folded' \| undefined` | Foldable screen posture when supported by the runtime. |
| `safeArea` | `{ top, right, bottom, left }` | System notch / gesture bar insets in px. |
| `keyboard` | `{ visible, height }` | On-screen soft keyboard visibility and height. |
| `onDidChange(handler)` | `Disposable` | Coalesced (rAF) change event including `previousSizeClass` and `changedKeys`. |

## Example: Responsive Custom Tab

```tsx
const sub = mscode.window.device.onDidChange((ev) => {
  if (ev.changedKeys.includes('sizeClass')) {
    console.log(`Size class changed: ${ev.previousSizeClass} -> ${ev.sizeClass}`);
  }
});
context.subscriptions.push(sub);
```
