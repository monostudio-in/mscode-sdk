---
title: Sidebar, Activity Bar, Trees & File Decorations
sidebar_label: Sidebar & Views
---

Build complete sidebar panels with collapsible sections, add Activity Bar icons, render hierarchical Tree Views, and attach Explorer badges (`M`, `U`, `!`).

## `window.activityBar`

Register an Activity Bar button with [`window.activityBar.registerItem(options)`](../typedoc/mscode/namespaces/window/namespaces/activityBar.md):

| Option | Description |
| :--- | :--- |
| `id` | Unique item ID matching your `SidebarPanelDef.activityBarId`. |
| `label` | Tooltip & fallback panel header title. |
| `icon` | Product icon name rendered via `<Icon />`. |
| `position` | `'top' \| 'bottom'` (defaults to `'top'`). |
| `priority` | Sort weight (smaller appears higher). |
| `openSidebarContent` | Set `true` when paired with `window.sidebar.registerPanel`. |
| `when` | Context Key expression controlling visibility. |

Listen for changes with `window.activityBar.onDidChangeItems(handler)`.

## `window.sidebar`

The [`window.sidebar`](../typedoc/mscode/namespaces/window/namespaces/sidebar.md) namespace manages panels, collapsible sections, and section header actions:

- `registerPanel(panelDef)` — Binds a `SidebarPanelDef` (`activityBarId`, `header`, `sections`) to an Activity Bar icon.
- `addSection(activityBarId, sectionDef)` / `removeSection` / `updateSection` / `setSectionVisibility`
- `menuId.header(activityBarId)` & `menuId.section(activityBarId, sectionId)` — Stable target IDs for `addAction(targetMenuId, menuItem)` and `removeAction`.
- `activePanel`, `state` (`'expanded' | 'collapsed' | 'hidden'`), `setState(newState)`, `focusPanel(panelId)`.
- Events: `onDidChangeState`, `onDidChangeActivePanel`, `onDidChangeWidth`.

```ts
const panel = mscode.window.sidebar.registerPanel({
  activityBarId: 'acme.tools',
  header: { title: 'ACME TOOLS' },
  sections: [
    {
      id: 'endpoints',
      title: 'Endpoints',
      fillHeight: true,
      content: MyEndpointsView,
    },
  ],
});
```

## `window.createTreeView(viewId, options)`

Creates a lazy, hierarchical tree backed by a `TreeDataProvider`:

```ts
const tree = mscode.window.createTreeView('acme.schemaTree', {
  title: 'Database Schema',
  treeDataProvider: {
    getChildren: async (el) => {
      if (!el) return [{ id: 'db', label: 'app.sqlite', collapsibleState: 'expanded' }];
      return [{ id: 'users', label: 'users (12 cols)', collapsibleState: 'none', icon: 'table' }];
    },
    onItemClick: (item) => mscode.window.toast.info(`Selected ${item.label}`),
  },
});
```

## `window.fileDecorations`

Attach status letters and folder indicator dots in Explorer via [`window.fileDecorations`](../typedoc/mscode/namespaces/window/namespaces/fileDecorations.md):

- `set(path, { badge, color, tooltip?, propagate? })`
- `setBulk(entries)`
- `clear(path)` / `clearAll()` / `get(path)`

See also: [Sidebar & Views Tutorial](/docs/build/sidebar-and-views)
