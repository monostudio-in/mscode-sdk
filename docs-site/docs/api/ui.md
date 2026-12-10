---
title: mscode.ui & @mscode/ui
sidebar_label: ui (@mscode/ui)
---

Mono Studio exports its native workbench React component primitives through both `mscode.ui.components` and the externalized `@mscode/ui` package. Using `@mscode/ui` guarantees automatic theme adherence, touch targets, and small bundle sizes.

## Components

| Component | Purpose | Key Props |
| :--- | :--- | :--- |
| `Button` | Primary (`variant="type1"`), secondary (`variant="type2"`), or multi-split action button | `variant`, `icon`, `fullWidth`, `narrow`, `splits`, `disabled` |
| `SplitButton` | Primary button paired with a dropdown `options` menu | `label`, `onClick`, `options: { label, onClick, disabled }[]`, `fullWidth` |
| `Collapsible` | Sidebar-style expandable section with sticky headers and overflow actions | `title`, `defaultExpanded`, `expanded`, `onToggle`, `fillHeight`, `actions`, `makeSticky` |
| `Icon` | Renders Mono Studio product icons matching the active Product Icon Theme | `name`, `size`, `color`, `onClick`, `title` |
| `InputBox` | Theme-styled input with optional inside/outside icon slots | `value`, `onChange`, `placeholder`, `leftInsideIcon`, `rightInsideIcons`, `disabled` |
| `Modal` | Workbench modal container with header icon and footer buttons | `isOpen`, `title`, `iconName`, `onClose`, `footerActions`, `children` |
| `Select` | Accessible dropdown selector matching IDE Settings & sidebar pickers | `options`, `value`, `onChange`, `placement`, `wrapOptions`, `disabled` |
| `RichText` | Safe inline text & link renderer | `text`, `onLinkClick`, `className` |

## `@mscode/ui` Example

```tsx
import React, { useState } from 'react';
import { Button, Collapsible, Icon, InputBox, Select } from '@mscode/ui';

export function QueryPanel() {
  const [query, setQuery] = useState('');
  const [env, setEnv] = useState('local');

  return (
    <Collapsible title="Connection" defaultExpanded>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 8 }}>
        <Select
          value={env}
          onChange={setEnv}
          options={[
            { value: 'local', label: 'Local Alpine' },
            { value: 'staging', label: 'Staging' },
          ]}
        />
        <InputBox
          value={query}
          onChange={setQuery}
          placeholder="Filter tables..."
          leftInsideIcon={<Icon name="search" size={14} />}
        />
        <Button variant="type1" onClick={() => console.log(env, query)}>
          Connect
        </Button>
      </div>
    </Collapsible>
  );
}
```

## Custom Tab Helper

`@mscode/ui` also exports `tabs.registerTab(type, component)` (or use [`mscode.window.registerCustomTab`](./window/editor.md)).

## Reference

- [TypeDoc: `ui` namespace](./typedoc/mscode/namespaces/ui/index.md)
