# Class: MonoThemeService

Defined in: platform/theme/ThemeService.ts:23

Monaco-level theme registry for mono-editor.

API mirror:
  monaco.editor.defineTheme(id, data)
  monaco.editor.setTheme(id)
  onDidChangeColorTheme

Scalable: extensions / app call defineTheme at runtime; all mounted
MonoEditor instances subscribe and re-paint.

## Constructors

### Constructor

> **new MonoThemeService**(): `MonoThemeService`

#### Returns

`MonoThemeService`

## Methods

### defineFromVSCodeTheme()

> **defineFromVSCodeTheme**(`id`, `def`): `void`

Defined in: platform/theme/ThemeService.ts:57

Accept app `ThemeDefinition`-shaped objects without importing app types.

#### Parameters

##### id

`string`

##### def

###### editorColors?

`Record`\<`string`, `string`\>

###### name?

`string`

###### tokenColors?

`object`[]

###### type?

`"dark"` \| `"light"` \| `"high-contrast"`

#### Returns

`void`

***

### defineTheme()

> **defineTheme**(`id`, `data`, `meta?`): `void`

Defined in: platform/theme/ThemeService.ts:28

#### Parameters

##### id

`string`

##### data

[`MonoStandaloneThemeData`](../interfaces/MonoStandaloneThemeData.md)

##### meta?

###### label?

`string`

###### type?

`"dark"` \| `"light"` \| `"high-contrast"`

#### Returns

`void`

***

### getActiveThemeId()

> **getActiveThemeId**(): `string`

Defined in: platform/theme/ThemeService.ts:131

#### Returns

`string`

***

### getColorTheme()

> **getColorTheme**(): [`MonoColorTheme`](../interfaces/MonoColorTheme.md)

Defined in: platform/theme/ThemeService.ts:120

#### Returns

[`MonoColorTheme`](../interfaces/MonoColorTheme.md)

***

### getTheme()

> **getTheme**(`id?`): [`MonoColorTheme`](../interfaces/MonoColorTheme.md)

Defined in: platform/theme/ThemeService.ts:116

#### Parameters

##### id?

`string`

#### Returns

[`MonoColorTheme`](../interfaces/MonoColorTheme.md)

***

### listThemes()

> **listThemes**(): `object`[]

Defined in: platform/theme/ThemeService.ts:135

#### Returns

`object`[]

***

### onDidChangeColorTheme()

> **onDidChangeColorTheme**(`listener`): `object`

Defined in: platform/theme/ThemeService.ts:143

#### Parameters

##### listener

`MonoThemeChangeListener`

#### Returns

`object`

##### dispose

> **dispose**: () => `void`

###### Returns

`void`

***

### resolve()

> **resolve**(`id?`): [`ResolvedMonoEditorTheme`](../interfaces/ResolvedMonoEditorTheme.md)

Defined in: platform/theme/ThemeService.ts:153

Resolve to canvas MonoEditorTheme + tokenColors + raw colors

#### Parameters

##### id?

`string`

#### Returns

[`ResolvedMonoEditorTheme`](../interfaces/ResolvedMonoEditorTheme.md)

***

### setTheme()

> **setTheme**(`id`): `void`

Defined in: platform/theme/ThemeService.ts:100

#### Parameters

##### id

`string`

#### Returns

`void`

***

### toPartialEditorTheme()

> **toPartialEditorTheme**(`id?`): `Partial`\<[`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)\>

Defined in: platform/theme/ThemeService.ts:227

#### Parameters

##### id?

`string`

#### Returns

`Partial`\<[`MonoEditorTheme`](../interfaces/MonoEditorTheme.md)\>
