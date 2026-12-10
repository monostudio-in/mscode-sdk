---
title: Context Keys (`when` Clauses)
sidebar_label: Context Keys
---

Context keys let you conditionally enable **keybindings** and show or hide **menu items** or **Activity Bar views** using deterministic `when` expressions (with zero `eval` or arbitrary JS execution).

## Built-in Context Keys

| Key | Value / Type | Meaning |
| --- | --- | --- |
| `hasActiveTab` | `boolean` | `true` when at least one tab is open |
| `activeTabType` | `'code' \| 'termis' \| 'settings' \| 'extension' \| 'browser'` | Type of currently focused tab |
| `hasFilePath` | `boolean` | `true` when active tab backs a real file path |
| `editorTextFocus` | `boolean` | `true` when focused on a `'code'` editor tab |
| `terminalFocus` | `boolean` | `true` when focused on a `'termis'` terminal tab |
| `activeTabExt` | `string` | Active file extension (for example `.ts`, `.php`, `.py`) |
| `activeTabLangId` | `string` | Active language ID (for example `typescript`, `php`, `html`) |
| `isWorkspaceOpen` | `boolean` | `true` when a project folder is open |
| `isMac` / `isWeb` | `boolean` | Platform environment flags |
| `config.<settingKey>` | `any` | Dynamically reads any setting value from `settingsStore` (for example `config.prettier.enable`) |

## Supported Operators in `when`

Precedence order mirrors standard logical expressions:

- Logical OR: `||`
- Logical AND: `&&`
- Comparison: `==`, `===`, `!=`, `!==` (comparing string literals `'foo'`, `"foo"`, `true`, or `false`)
- Unary negation: `!` (for example `!terminalFocus`)
- Direct truthy check: `editorTextFocus`

### Examples

```text
editorTextFocus && activeTabLangId == 'php'
!isWeb && hasActiveTab
config.prettier.enable == true && activeTabType == 'code'
```

## Custom Extension Context Keys

Set custom flags dynamically using the `setContext` command:

```typescript
await mscode.commands.executeCommand('setContext', 'myExt.hasSelection', true);
```
