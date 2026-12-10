# mscode

## Namespaces

- [keybindings](namespaces/keybindings.md)
- [lsp](namespaces/lsp.md)
- [themes](namespaces/themes/index.md)

## Interfaces

### Disposable

Defined in: core/globals.d.ts:7

Represents a resource handle that releases listeners, UI items, or registrations when disposed.

#### Methods

##### dispose()

> **dispose**(): `unknown`

Defined in: core/globals.d.ts:8

###### Returns

`unknown`

***

### ExtensionColorThemeContribution

Defined in: core/globals.d.ts:17

#### Properties

##### id?

> `optional` **id?**: `string`

Defined in: core/globals.d.ts:18

##### label

> **label**: `string`

Defined in: core/globals.d.ts:19

##### path

> **path**: `string`

Defined in: core/globals.d.ts:21

##### uiTheme?

> `optional` **uiTheme?**: `"vs"` \| `"vs-dark"` \| `"hc-black"` \| `"hc-light"`

Defined in: core/globals.d.ts:20

***

### ExtensionCommandContribution

Defined in: core/globals.d.ts:29

#### Properties

##### category?

> `optional` **category?**: `string`

Defined in: core/globals.d.ts:32

##### icon?

> `optional` **icon?**: `string`

Defined in: core/globals.d.ts:33

##### id

> **id**: `string`

Defined in: core/globals.d.ts:30

##### title

> **title**: `string`

Defined in: core/globals.d.ts:31

***

### ExtensionContext

Defined in: core/globals.d.ts:111

Execution context passed to an extension's `activate(context)` lifecycle hook.

#### Properties

##### extension

> **extension**: [`ExtensionMetadata`](#extensionmetadata)

Defined in: core/globals.d.ts:127

Runtime metadata and parsed manifest for this extension.

##### extensionId

> **extensionId**: `string`

Defined in: core/globals.d.ts:119

Unique identifier of the running extension.

##### extensionPath

> **extensionPath**: `string`

Defined in: core/globals.d.ts:123

Absolute storage or linked directory path of the extension.

##### subscriptions

> **subscriptions**: [`Disposable`](#disposable)[]

Defined in: core/globals.d.ts:115

Disposables automatically cleaned up when the extension is deactivated.

***

### ExtensionContributions

Defined in: core/globals.d.ts:63

#### Indexable

> \[`key`: `string`\]: `unknown`

#### Properties

##### activityBar?

> `optional` **activityBar?**: `string` \| `Record`\<`string`, `unknown`\>[]

Defined in: core/globals.d.ts:73

##### commands?

> `optional` **commands?**: `string` \| [`ExtensionCommandContribution`](#extensioncommandcontribution)[]

Defined in: core/globals.d.ts:64

##### configuration?

> `optional` **configuration?**: `any`

Defined in: core/globals.d.ts:65

##### iconThemes?

> `optional` **iconThemes?**: [`ExtensionIconThemeContribution`](#extensioniconthemecontribution)[]

Defined in: core/globals.d.ts:68

##### keybindings?

> `optional` **keybindings?**: `string` \| [`ExtensionKeybindingContribution`](#extensionkeybindingcontribution)[]

Defined in: core/globals.d.ts:71

##### languages?

> `optional` **languages?**: [`ExtensionLanguageContribution`](#extensionlanguagecontribution)[]

Defined in: core/globals.d.ts:66

##### localizations?

> `optional` **localizations?**: [`ExtensionLocalizationContribution`](#extensionlocalizationcontribution)[]

Defined in: core/globals.d.ts:74

##### menus?

> `optional` **menus?**: `string` \| `Record`\<`string`, `unknown`[]\>

Defined in: core/globals.d.ts:72

##### productIconThemes?

> `optional` **productIconThemes?**: [`ExtensionIconThemeContribution`](#extensioniconthemecontribution)[]

Defined in: core/globals.d.ts:69

##### snippets?

> `optional` **snippets?**: [`ExtensionSnippetContribution`](#extensionsnippetcontribution)[]

Defined in: core/globals.d.ts:70

##### themes?

> `optional` **themes?**: [`ExtensionColorThemeContribution`](#extensioncolorthemecontribution)[]

Defined in: core/globals.d.ts:67

***

### ExtensionIconThemeContribution

Defined in: core/globals.d.ts:11

#### Properties

##### id

> **id**: `string`

Defined in: core/globals.d.ts:12

##### label

> **label**: `string`

Defined in: core/globals.d.ts:13

##### path

> **path**: `string`

Defined in: core/globals.d.ts:14

***

### ExtensionKeybindingContribution

Defined in: core/globals.d.ts:36

#### Properties

##### command

> **command**: `string`

Defined in: core/globals.d.ts:37

##### key

> **key**: `string`

Defined in: core/globals.d.ts:38

##### mac?

> `optional` **mac?**: `string`

Defined in: core/globals.d.ts:39

##### when?

> `optional` **when?**: `string`

Defined in: core/globals.d.ts:40

***

### ExtensionKeybindingInput

Defined in: modules/keybindings/keybindings.d.ts:4

#### Properties

##### args?

> `optional` **args?**: `unknown`

Defined in: modules/keybindings/keybindings.d.ts:12

Optional arguments forwarded to the command handler.

##### command

> **command**: `string`

Defined in: modules/keybindings/keybindings.d.ts:8

Target command identifier to invoke when triggered.

##### key

> **key**: `string`

Defined in: modules/keybindings/keybindings.d.ts:6

Shortcut combination string (e.g. `'ctrl+shift+r'`, `'alt+k ctrl+r'`).

##### when?

> `optional` **when?**: `string`

Defined in: modules/keybindings/keybindings.d.ts:10

Optional Context Key condition expression (e.g. `'editorTextFocus'`).

***

### ExtensionLanguageContribution

Defined in: core/globals.d.ts:55

#### Properties

##### aliases?

> `optional` **aliases?**: `string`[]

Defined in: core/globals.d.ts:58

##### configuration?

> `optional` **configuration?**: `string`

Defined in: core/globals.d.ts:60

##### extensions?

> `optional` **extensions?**: `string`[]

Defined in: core/globals.d.ts:57

##### filenames?

> `optional` **filenames?**: `string`[]

Defined in: core/globals.d.ts:59

##### id

> **id**: `string`

Defined in: core/globals.d.ts:56

***

### ExtensionLocalizationContribution

Defined in: core/globals.d.ts:48

#### Properties

##### languageId

> **languageId**: `string`

Defined in: core/globals.d.ts:49

##### languageName?

> `optional` **languageName?**: `string`

Defined in: core/globals.d.ts:50

##### localizedLanguageName?

> `optional` **localizedLanguageName?**: `string`

Defined in: core/globals.d.ts:51

##### translations

> **translations**: [`ExtensionLocalizationTranslation`](#extensionlocalizationtranslation)[]

Defined in: core/globals.d.ts:52

***

### ExtensionLocalizationTranslation

Defined in: core/globals.d.ts:43

#### Properties

##### id

> **id**: `string`

Defined in: core/globals.d.ts:44

##### path

> **path**: `string`

Defined in: core/globals.d.ts:45

***

### ExtensionManifest

Defined in: core/globals.d.ts:78

#### Indexable

> \[`key`: `string`\]: `unknown`

#### Properties

##### activates?

> `optional` **activates?**: `string`[]

Defined in: core/globals.d.ts:95

##### category?

> `optional` **category?**: `string`

Defined in: core/globals.d.ts:84

##### changelog?

> `optional` **changelog?**: `string`

Defined in: core/globals.d.ts:93

##### contributes?

> `optional` **contributes?**: [`ExtensionContributions`](#extensioncontributions)

Defined in: core/globals.d.ts:97

##### description?

> `optional` **description?**: `string`

Defined in: core/globals.d.ts:83

##### files?

> `optional` **files?**: `string`[]

Defined in: core/globals.d.ts:96

##### icon?

> `optional` **icon?**: `string` \| \{ `dark?`: `string`; `default?`: `string`; `light?`: `string`; \}

Defined in: core/globals.d.ts:86

##### iconColor?

> `optional` **iconColor?**: `string`

Defined in: core/globals.d.ts:87

##### iconLetter?

> `optional` **iconLetter?**: `string`

Defined in: core/globals.d.ts:88

##### id

> **id**: `string`

Defined in: core/globals.d.ts:79

##### l10n?

> `optional` **l10n?**: `string`

Defined in: core/globals.d.ts:91

##### license?

> `optional` **license?**: `string`

Defined in: core/globals.d.ts:94

##### main?

> `optional` **main?**: `string`

Defined in: core/globals.d.ts:90

##### name

> **name**: `string`

Defined in: core/globals.d.ts:80

##### publisher?

> `optional` **publisher?**: `string`

Defined in: core/globals.d.ts:81

##### readme?

> `optional` **readme?**: `string`

Defined in: core/globals.d.ts:92

##### source?

> `optional` **source?**: `string`

Defined in: core/globals.d.ts:89

##### tags?

> `optional` **tags?**: `string`[]

Defined in: core/globals.d.ts:85

##### version

> **version**: `string`

Defined in: core/globals.d.ts:82

***

### ExtensionMetadata

Defined in: core/globals.d.ts:101

#### Properties

##### extensionPath

> **extensionPath**: `string`

Defined in: core/globals.d.ts:103

##### id

> **id**: `string`

Defined in: core/globals.d.ts:102

##### isActive

> **isActive**: `boolean`

Defined in: core/globals.d.ts:105

##### manifestJSON

> **manifestJSON**: [`ExtensionManifest`](#extensionmanifest)

Defined in: core/globals.d.ts:104

***

### ExtensionSnippetContribution

Defined in: core/globals.d.ts:24

#### Properties

##### language

> **language**: `string`

Defined in: core/globals.d.ts:25

##### path

> **path**: `string`

Defined in: core/globals.d.ts:26

***

### IconDefinitionEntry

Defined in: modules/themes/themes.d.ts:114

#### Properties

##### fontCharacter?

> `optional` **fontCharacter?**: `string`

Defined in: modules/themes/themes.d.ts:117

##### fontColor?

> `optional` **fontColor?**: `string`

Defined in: modules/themes/themes.d.ts:118

##### fontId?

> `optional` **fontId?**: `string`

Defined in: modules/themes/themes.d.ts:119

##### fontSize?

> `optional` **fontSize?**: `string`

Defined in: modules/themes/themes.d.ts:120

##### iconPath?

> `optional` **iconPath?**: `string` \| \{ `dark`: `string`; `light`: `string`; \}

Defined in: modules/themes/themes.d.ts:115

##### svg?

> `optional` **svg?**: `string`

Defined in: modules/themes/themes.d.ts:116

***

### IconFontDefinition

Defined in: modules/themes/themes.d.ts:106

#### Properties

##### id

> **id**: `string`

Defined in: modules/themes/themes.d.ts:107

##### size?

> `optional` **size?**: `string`

Defined in: modules/themes/themes.d.ts:111

##### src

> **src**: [`IconFontSource`](#iconfontsource)[]

Defined in: modules/themes/themes.d.ts:108

##### style?

> `optional` **style?**: `string`

Defined in: modules/themes/themes.d.ts:110

##### weight?

> `optional` **weight?**: `string`

Defined in: modules/themes/themes.d.ts:109

***

### IconFontSource

Defined in: modules/themes/themes.d.ts:101

#### Properties

##### format?

> `optional` **format?**: `string`

Defined in: modules/themes/themes.d.ts:103

##### path

> **path**: `string`

Defined in: modules/themes/themes.d.ts:102

***

### IconThemeDefinition

Defined in: modules/themes/themes.d.ts:159

Complete blueprint defining an installable File Icon Theme.

#### Properties

##### id

> **id**: `string`

Defined in: modules/themes/themes.d.ts:161

Universally unique identifier for the theme (e.g., 'my-material-icons').

##### name

> **name**: `string`

Defined in: modules/themes/themes.d.ts:163

Human-readable display name rendered in the Settings UI drop-down.

##### themeMap

> **themeMap**: `Partial`\<[`IconThemeMap`](#iconthememap)\>

Defined in: modules/themes/themes.d.ts:165

The font, iconDefinition, and mapping rules connecting file types to icons.

***

### IconThemeMap

Defined in: modules/themes/themes.d.ts:127

Structure defining font declarations, symbol definitions, and mapping rules
between file names, folders, extensions, and their visual icons.

#### Properties

##### basePath?

> `optional` **basePath?**: `string`

Defined in: modules/themes/themes.d.ts:151

Base path prefix for resolving relative icon/font asset URLs.

##### extensions?

> `optional` **extensions?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:147

Alternative alias for `fileExtensions`.

##### file?

> `optional` **file?**: `string`

Defined in: modules/themes/themes.d.ts:133

Default icon definition ID for files that don't match any specific rule.

##### fileExtensions?

> `optional` **fileExtensions?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:145

Mapping of file extensions to icon definition IDs (e.g., `'ts': 'typescript'`).

##### fileNames?

> `optional` **fileNames?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:143

Mapping of exact lowercase file names to icon definition IDs (e.g., `'package.json': 'npm'`).

##### folder?

> `optional` **folder?**: `string`

Defined in: modules/themes/themes.d.ts:135

Default icon definition ID for closed folders.

##### folderExpanded?

> `optional` **folderExpanded?**: `string`

Defined in: modules/themes/themes.d.ts:137

Default icon definition ID for expanded/open folders.

##### folderNames?

> `optional` **folderNames?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:139

Mapping of explicit folder names to icon definition IDs (e.g., `'node_modules': 'folder-node'`).

##### folderNamesExpanded?

> `optional` **folderNamesExpanded?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:141

Mapping of explicit expanded folder names to icon definition IDs.

##### fonts?

> `optional` **fonts?**: [`IconFontDefinition`](#iconfontdefinition)[]

Defined in: modules/themes/themes.d.ts:129

Font declarations (`@font-face`) for TTF/WOFF/WOFF2 file icon themes.

##### hidesExplorerArrows?

> `optional` **hidesExplorerArrows?**: `boolean`

Defined in: modules/themes/themes.d.ts:153

Hides explorer tree chevrons when set to `true`.

##### iconDefinitions?

> `optional` **iconDefinitions?**: `Record`\<`string`, [`IconDefinitionEntry`](#icondefinitionentry)\>

Defined in: modules/themes/themes.d.ts:131

Catalog mapping icon IDs to SVG/PNG `iconPath`, inline `svg`, or font glyphs.

##### languageIds?

> `optional` **languageIds?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:149

Mapping of programming language IDs to icon definition IDs.

***

### LspServerConfig

Defined in: modules/lsp/lsp.d.ts:4

#### Properties

##### checkCmd

> **checkCmd**: `string`

Defined in: modules/lsp/lsp.d.ts:12

Shell command to check if the server is already installed. Must return exit code 0.

##### defaultMode?

> `optional` **defaultMode?**: `"web-worker"` \| `"terminal"`

Defined in: modules/lsp/lsp.d.ts:24

Default transport mode when setting is unset.

##### installPrompt?

> `optional` **installPrompt?**: `object`

Defined in: modules/lsp/lsp.d.ts:26

Optional prompt displayed before auto-installing external server tools.

###### cancelLabel?

> `optional` **cancelLabel?**: `string`

###### confirmLabel?

> `optional` **confirmLabel?**: `string`

###### message

> **message**: `string`

###### progressTitle?

> `optional` **progressTitle?**: `string`

###### title

> **title**: `string`

##### packages

> **packages**: `string`[]

Defined in: modules/lsp/lsp.d.ts:6

Package names for native (Termux $PREFIX / pkg).

##### postInstall?

> `optional` **postInstall?**: `string`[]

Defined in: modules/lsp/lsp.d.ts:10

Optional shell commands after packages are installed (e.g. 'npm install -g pyright').

##### prootPackages?

> `optional` **prootPackages?**: `string`[]

Defined in: modules/lsp/lsp.d.ts:8

Optional Alpine/apk package names when terminal backend is proot.

##### resolveOptions?

> `optional` **resolveOptions?**: (`settings`) => `Record`\<`string`, `unknown`\>

Defined in: modules/lsp/lsp.d.ts:34

Optional: map workspace settings to LSP initialization/feature options.

###### Parameters

###### settings

`Record`\<`string`, `unknown`\>

###### Returns

`Record`\<`string`, `unknown`\>

##### serverCmd

> **serverCmd**: `string`

Defined in: modules/lsp/lsp.d.ts:14

Shell command that boots the LSP server process using stdio.

##### serverModeSetting?

> `optional` **serverModeSetting?**: `string`

Defined in: modules/lsp/lsp.d.ts:22

Optional setting key controlling 'web-worker' vs 'terminal' mode.

##### workerCode?

> `optional` **workerCode?**: `string`

Defined in: modules/lsp/lsp.d.ts:20

Optional self-contained JSON-RPC 2.0 Web Worker script source bundled inside an extension.

##### workerFactory?

> `optional` **workerFactory?**: () => `Worker`

Defined in: modules/lsp/lsp.d.ts:18

Optional extension-supplied Web Worker factory for custom in-browser LSP engines.

###### Returns

`Worker`

##### workerId?

> `optional` **workerId?**: `string`

Defined in: modules/lsp/lsp.d.ts:16

Optional built-in Web Worker LSP identifier (e.g. 'typescript').

***

### MSCodeAPI

Defined in: core/globals.d.ts:134

Complete typed surface of the Mono Studio Extension Runtime API (`mscode` / `@mscode/api`).
Covers all 21 runtime modules exposed by `createMSCodeAPI()`.

#### Properties

##### analytics

> `readonly` **analytics**: `any`

Defined in: core/globals.d.ts:154

##### app

> `readonly` **app**: `any`

Defined in: core/globals.d.ts:135

##### authentication

> `readonly` **authentication**: `any`

Defined in: core/globals.d.ts:150

##### commands

> `readonly` **commands**: `any`

Defined in: core/globals.d.ts:137

##### extensions

> `readonly` **extensions**: `any`

Defined in: core/globals.d.ts:152

##### fs

> `readonly` **fs**: `FileSystemAPI`

Defined in: core/globals.d.ts:153

##### git

> `readonly` **git**: `any`

Defined in: core/globals.d.ts:151

##### keybindings

> `readonly` **keybindings**: *typeof* [`keybindings`](namespaces/keybindings.md)

Defined in: core/globals.d.ts:138

##### l10n

> `readonly` **l10n**: `any`

Defined in: core/globals.d.ts:155

##### languages

> `readonly` **languages**: `any`

Defined in: core/globals.d.ts:145

##### lsp

> `readonly` **lsp**: *typeof* [`lsp`](namespaces/lsp.md)

Defined in: core/globals.d.ts:136

##### mediaPlayer

> `readonly` **mediaPlayer**: `any`

Defined in: core/globals.d.ts:148

##### menus

> `readonly` **menus**: `any`

Defined in: core/globals.d.ts:146

##### search

> `readonly` **search**: `any`

Defined in: core/globals.d.ts:147

##### tasks

> `readonly` **tasks**: `any`

Defined in: core/globals.d.ts:140

##### terminalSwitch

> `readonly` **terminalSwitch**: `any`

Defined in: core/globals.d.ts:141

##### termis

> `readonly` **termis**: `any`

Defined in: core/globals.d.ts:142

##### themes

> `readonly` **themes**: *typeof* [`themes`](namespaces/themes/index.md)

Defined in: core/globals.d.ts:144

##### ui

> `readonly` **ui**: `any`

Defined in: core/globals.d.ts:149

##### window

> `readonly` **window**: `Window` & *typeof* `globalThis`

Defined in: core/globals.d.ts:143

##### workspace

> `readonly` **workspace**: `any`

Defined in: core/globals.d.ts:139

***

### MSCodeUIColors

Defined in: modules/themes/themes.d.ts:11

Structural interface matching the exact layout variables tracked across the 
document application interface (`theme.css`).

#### Properties

##### ms-accent

> **ms-accent**: `string`

Defined in: modules/themes/themes.d.ts:35

##### ms-activity-hover

> **ms-activity-hover**: `string`

Defined in: modules/themes/themes.d.ts:16

##### ms-bg-activity

> **ms-bg-activity**: `string`

Defined in: modules/themes/themes.d.ts:14

##### ms-bg-main

> **ms-bg-main**: `string`

Defined in: modules/themes/themes.d.ts:12

##### ms-bg-side

> **ms-bg-side**: `string`

Defined in: modules/themes/themes.d.ts:13

##### ms-bg-surface

> **ms-bg-surface**: `string`

Defined in: modules/themes/themes.d.ts:15

##### ms-border-dark

> **ms-border-dark**: `string`

Defined in: modules/themes/themes.d.ts:28

##### ms-border-light

> **ms-border-light**: `string`

Defined in: modules/themes/themes.d.ts:27

##### ms-breadcrumb-border-bottom

> **ms-breadcrumb-border-bottom**: `string`

Defined in: modules/themes/themes.d.ts:32

##### ms-code-bg

> **ms-code-bg**: `string`

Defined in: modules/themes/themes.d.ts:48

##### ms-code-fg

> **ms-code-fg**: `string`

Defined in: modules/themes/themes.d.ts:49

##### ms-icon-hover-bg

> **ms-icon-hover-bg**: `string`

Defined in: modules/themes/themes.d.ts:36

##### ms-input-bg

> **ms-input-bg**: `string`

Defined in: modules/themes/themes.d.ts:44

##### ms-input-border

> **ms-input-border**: `string`

Defined in: modules/themes/themes.d.ts:46

##### ms-input-fg

> **ms-input-fg**: `string`

Defined in: modules/themes/themes.d.ts:45

##### ms-input-focus-border

> **ms-input-focus-border**: `string`

Defined in: modules/themes/themes.d.ts:47

##### ms-menu-border

> **ms-menu-border**: `string`

Defined in: modules/themes/themes.d.ts:29

##### ms-menu-hover-bg

> **ms-menu-hover-bg**: `string`

Defined in: modules/themes/themes.d.ts:37

##### ms-product-icon-fg

> **ms-product-icon-fg**: `string`

Defined in: modules/themes/themes.d.ts:53

##### ms-separator

> **ms-separator**: `string`

Defined in: modules/themes/themes.d.ts:30

##### ms-settings-bg

> **ms-settings-bg**: `string`

Defined in: modules/themes/themes.d.ts:39

##### ms-settings-category-color

> **ms-settings-category-color**: `string`

Defined in: modules/themes/themes.d.ts:40

##### ms-settings-desc-color

> **ms-settings-desc-color**: `string`

Defined in: modules/themes/themes.d.ts:42

##### ms-settings-link-color

> **ms-settings-link-color**: `string`

Defined in: modules/themes/themes.d.ts:43

##### ms-settings-title-color

> **ms-settings-title-color**: `string`

Defined in: modules/themes/themes.d.ts:41

##### ms-shadow

> **ms-shadow**: `string`

Defined in: modules/themes/themes.d.ts:38

##### ms-sidebar-section-header-bg

> **ms-sidebar-section-header-bg**: `string`

Defined in: modules/themes/themes.d.ts:19

##### ms-statusbar-bar-bg

> **ms-statusbar-bar-bg**: `string`

Defined in: modules/themes/themes.d.ts:54

##### ms-statusbar-bar-fg

> **ms-statusbar-bar-fg**: `string`

Defined in: modules/themes/themes.d.ts:55

##### ms-statusbar-bg

> **ms-statusbar-bg**: `string`

Defined in: modules/themes/themes.d.ts:51

##### ms-statusbar-error-fg

> **ms-statusbar-error-fg**: `string`

Defined in: modules/themes/themes.d.ts:57

##### ms-statusbar-item-hover-bg

> **ms-statusbar-item-hover-bg**: `string`

Defined in: modules/themes/themes.d.ts:56

##### ms-statusbar-lsp-brace-fg

> **ms-statusbar-lsp-brace-fg**: `string`

Defined in: modules/themes/themes.d.ts:59

##### ms-statusbar-text

> **ms-statusbar-text**: `string`

Defined in: modules/themes/themes.d.ts:52

##### ms-statusbar-warning-fg

> **ms-statusbar-warning-fg**: `string`

Defined in: modules/themes/themes.d.ts:58

##### ms-tab-active-bg

> **ms-tab-active-bg**: `string`

Defined in: modules/themes/themes.d.ts:18

##### ms-tab-active-border-top

> **ms-tab-active-border-top**: `string`

Defined in: modules/themes/themes.d.ts:33

##### ms-tab-inactive-bg

> **ms-tab-inactive-bg**: `string`

Defined in: modules/themes/themes.d.ts:17

##### ms-text-activity

> **ms-text-activity**: `string`

Defined in: modules/themes/themes.d.ts:23

##### ms-text-bright

> **ms-text-bright**: `string`

Defined in: modules/themes/themes.d.ts:25

##### ms-text-faded

> **ms-text-faded**: `string`

Defined in: modules/themes/themes.d.ts:24

##### ms-text-main

> **ms-text-main**: `string`

Defined in: modules/themes/themes.d.ts:21

##### ms-text-side

> **ms-text-side**: `string`

Defined in: modules/themes/themes.d.ts:22

##### ms-topbar-border-bottom

> **ms-topbar-border-bottom**: `string`

Defined in: modules/themes/themes.d.ts:31

***

### ThemeDefinition

Defined in: modules/themes/themes.d.ts:84

Complete Theme Definition Matrix.
Serves as the public contract interface consumed by extension developer packages.

#### Properties

##### editorColors?

> `optional` **editorColors?**: `Record`\<`string`, `string`\>

Defined in: modules/themes/themes.d.ts:96

Optional specialized overrides mapping parameters inside Mono Editor viewports.

##### id

> **id**: `string`

Defined in: modules/themes/themes.d.ts:86

Unique identifying token. Recommended format: "publisher-namespace.theme-name"

##### name

> **name**: `string`

Defined in: modules/themes/themes.d.ts:88

Public user-facing display label for selectors and option inputs.

##### tokenColors

> **tokenColors**: [`TokenColor`](#tokencolor)[]

Defined in: modules/themes/themes.d.ts:94

Mono Editor syntax tokenizer rules.

##### type

> **type**: `"dark"` \| `"light"` \| `"high-contrast"`

Defined in: modules/themes/themes.d.ts:90

Primary systemic styling base architecture.

##### uiColors

> **uiColors**: `Partial`\<[`MSCodeUIColors`](#mscodeuicolors)\>

Defined in: modules/themes/themes.d.ts:92

Application UI layout maps.

***

### TokenColor

Defined in: modules/themes/themes.d.ts:66

Token compilation rule modeling standard syntax categorization parameters
mirroring VS Code and TextMate grammars.

#### Properties

##### scope

> **scope**: `string` \| `string`[]

Defined in: modules/themes/themes.d.ts:68

Target text parsing descriptor string or sequence of matching context scopes.

##### settings

> **settings**: `object`

Defined in: modules/themes/themes.d.ts:70

Applied lexical parsing style attributes.

###### background?

> `optional` **background?**: `string`

Background box highlight tracking single token entities.

###### fontStyle?

> `optional` **fontStyle?**: `string`

Typographical style flags: "bold" | "italic" | "underline" | "bold italic" | ""

###### foreground?

> `optional` **foreground?**: `string`

Target Hex color identifier tracking token typography layouts.

## Type Aliases

### ResolvedIcon

> **ResolvedIcon** = \{ `character`: `string`; `color?`: `string`; `fontFamily`: `string`; `fontSize?`: `string`; `fontStyle?`: `string`; `fontWeight?`: `string`; `type`: `"font"`; \} \| \{ `type`: `"image"` \| `"svg"` \| `"class"`; `value`: `string`; \}

Defined in: modules/themes/themes.d.ts:171

Represents a resolved icon asset ready for UI rendering.

## Variables

### default

> `const` **default**: [`MSCodeAPI`](#mscodeapi)

Defined in: core/globals.d.ts:158
