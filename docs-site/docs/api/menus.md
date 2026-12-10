---
title: mscode.menus
sidebar_label: menus
---

The [`menus`](./typedoc/mscode/namespaces/menus.md) namespace lets extensions inject buttons, context menu entries, toggles, and nested submenus into Mono Studio's toolbars, title bars, and tree menus.

## Key Behaviors

- **Deep Merge by `id`:** Multiple extensions registering the same `menuPath` and item `id` merge their `children` instead of clobbering one another.
- **Auto-Flattening:** When an item has a single child (or uses `onClick` directly without `children`), it renders as a single flat button. Add a second child and it automatically becomes a dropdown submenu.

## Methods

### `menus.registerItem(menuPath, item)`

Registers a single [`MenuItem`](./typedoc/mscode/index.md#menuitem) at `menuPath`.

```ts
import { menus, commands } from '@mscode/api';

const item = menus.registerItem('editor/title', {
  id: 'acme.runGroup',
  label: 'Run',
  icon: 'play',
  children: [
    {
      id: 'acme.runFile',
      label: 'Run Active File',
      order: 10,
      when: 'editorTextFocus',
      onClick: () => commands.executeCommand('acme.run'),
    },
  ],
});
```

### `menus.registerItems(menuPath, items)`

Batch-registers an array of `MenuItem` entries (including `{ id: 'sep-1', type: 'separator' }`):

```ts
const batch = menus.registerItems('editor/context', [
  { id: 'acme.sep', type: 'separator', order: 90 },
  {
    id: 'acme.formatSection',
    label: 'Format With Acme',
    icon: 'wand',
    order: 95,
    onClick: () => commands.executeCommand('acme.format'),
  },
]);
```

## Reference

- [Menus & Slot Paths Reference](/docs/build/menus-reference)
- [Context Keys Reference](/docs/build/context-keys)
- [TypeDoc: `menus` namespace](./typedoc/mscode/namespaces/menus.md)
