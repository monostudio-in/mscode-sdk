# Function: resolveWidgetTheme()

> **resolveWidgetTheme**(`editorTheme`, `rawColors?`): [`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)

Defined in: platform/theme/widgetTheme.ts:48

Resolves a consistent dark/light color palette for floating editor widgets
(Find, Hover, Signature Help, Rename, References, Code Actions, Diagnostics)
from the active Mono editor theme + VS Code color keys.

## Parameters

### editorTheme

[`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)

### rawColors?

`Record`\<`string`, `string`\> = `{}`

## Returns

[`ResolvedWidgetTheme`](../interfaces/ResolvedWidgetTheme.md)
