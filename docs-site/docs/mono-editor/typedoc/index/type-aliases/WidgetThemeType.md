# Type Alias: WidgetThemeType

> **WidgetThemeType** = `"dark"` \| `"light"`

Defined in: platform/theme/widgetPalette.ts:12

Shared popup palette + VS Code symbol-icon colours.

One source of truth for the completion list, the breadcrumb picker and any
other list-style popup, so symbol icons are coloured the same everywhere and
follow the active colour theme (`symbolIcon.*Foreground`, `editorSuggestWidget.*`).
Pure data + string maths: no DOM.
