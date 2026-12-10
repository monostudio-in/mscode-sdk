---
title: Menus Reference & Slot Locations
sidebar_label: Menus Reference
---

Mono Studio's menu registry lets extensions contribute toolbar buttons, editor context actions, explorer actions, and custom popups without overriding one another.

## Deep-Merge & Auto-Flattening Architecture

1. **Deep-Merge**: If two extensions register items with the same `menuPath` and parent `id`, Mono Studio merges their `children` instead of overwriting.
2. **Auto-Flattening**: If a registered anchor item has **exactly one** child in `children`, Mono Studio surfaces that child directly as a clickable toolbar button. Add a second child, and it turns into a dropdown submenu automatically.
3. **Implicit Child Fallback**: If you supply `onClick` directly without `children`, Mono Studio auto-wraps it into a single child internally.

## Common Workbench Menu Slots

| `menuPath` | Where It Appears |
| --- | --- |
| `'editor/title'` | Top-right action toolbar of active editor tabs |
| `'editor/context'` | Editor tap/right-click context menu |
| `'explorer/context'` | File & folder context menu in Explorer sidebar |
| `'scm/title'` | Source Control (Git) panel header actions |
| Custom panel paths (for example `'myext/item/context'`) | Programmatic context menus opened via `menus.openMenu(...)` |

## `MenuItem` Shape

```typescript
interface MenuItem {
  id: string;
  type?: 'item' | 'separator';
  label?: string;
  icon?: string;
  checked?: boolean;
  disabled?: boolean;
  shortcut?: string;
  description?: string;
  when?: string | boolean;
  showOnlyWhenSubOptionAvailable?: boolean;
  children?: MenuItem[];
  onClick?: (data?: unknown) => void;
  data?: unknown;
  order?: number;
  views?: string[];
  flat?: boolean | number;
}
```

Read [Menus API](/docs/api/menus) for `registerItem`, `registerItems`, and `openMenu` signatures.
