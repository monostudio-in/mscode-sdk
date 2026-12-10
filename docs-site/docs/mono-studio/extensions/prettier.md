---
title: Prettier Code Formatter
sidebar_label: Prettier (prettier_mscode)
---

Offline-first code formatting using bundled `prettier/standalone` with lazy-loaded parsers (`babel`, `estree`, `typescript`, `postcss`, `html`, `markdown`, `yaml`, `graphql`, `angular`) plus optional trusted workspace CLI fallback.

- **Extension ID**: `esbenp.prettier-vscode`
- **Version**: `11.0.0`
- **Activates**: `*`

## Config File Support

Prettier automatically resolves formatting rules from your project:

- `.prettierrc`, `.prettierrc.json`, `.prettierrc.json5`, `.prettierrc.yaml`, `.prettierrc.yml`, `.prettierrc.toml`
- `package.json` (`"prettier"` key)
- `.editorconfig`
- `.prettierignore`

Need a config file quickly? Run **`Prettier: Create Configuration File`** from the Command Palette.

## Commands

| Title | Command ID |
| --- | --- |
| Open Prettier Output | `prettier.openOutput` |
| Format Document (Force) | `prettier.forceFormatDocument` |
| Create Configuration File | `prettier.createConfigFile` |

## Key Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `prettier.enable` | `boolean` | `true` | Enable Prettier formatter |
| `prettier.mode` | `select` | `"auto"` | `"auto"` (standalone + trusted CLI) or explicit mode |
| `prettier.requireConfig` | `boolean` | `false` | Require a `.prettierrc` config file before formatting |
| `prettier.useEditorConfig` | `boolean` | `true` | Read `.editorconfig` rules |
| `prettier.printWidth` | `number` | `80` | Max line width |
| `prettier.tabWidth` | `number` | `2` | Spaces per indent level |
| `prettier.useTabs` | `boolean` | `false` | Indent with tabs instead of spaces |
| `prettier.semi` | `boolean` | `true` | Print semicolons |
| `prettier.singleQuote` | `boolean` | `false` | Use single quotes |
| `prettier.trailingComma` | `select` | `"all"` | Print trailing commas where valid |
| `prettier.arrowParens` | `select` | `"always"` | Parentheses around sole arrow-function parameter |
| `prettier.endOfLine` | `select` | `"lf"` | Line ending style |
| `prettier.disableLanguages` | `array` | `[]` | Languages excluded from Prettier formatting |
