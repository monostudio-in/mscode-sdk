---
title: TypeScript & JavaScript
sidebar_label: TypeScript / JS (ts-mscode)
---

Full TypeScript, TSX, JavaScript, and JSX language intelligence powered by a built-in **Web Worker LSP** (works offline immediately) or external `typescript-language-server` in Termis/Alpine.

- **Extension ID**: `language-support.typescript`
- **Version**: `1.2.0`
- **Activates**: `typescript`, `typescriptreact`, `javascript`, `javascriptreact`, `json`, `jsonc`

## Features

- Project-aware `tsconfig.json` / `jsconfig.json` indexing
- Completions & auto-imports, hover types, signature help, go-to-definition, find references, rename, code actions, and document formatting
- **Inlay Hints** (parameter names, variable types, property types, function return types, enum values)
- Status bar `{TS}` / `{JS}` quick controls

## Commands

| Title | Command ID |
| --- | --- |
| TypeScript: Language Server Controls | `typescript.lspActions` |
| TypeScript: Start / Stop / Restart TS Server | `typescript.startTsServer`, `typescript.stopTsServer`, `typescript.restartTsServer` |
| TypeScript: Toggle Language Server Mode (Web Worker / Terminal) | `typescript.selectServerMode` |
| TypeScript: Select TypeScript Version | `typescript.selectTypeScriptVersion` |
| TypeScript: Go to Project Configuration | `typescript.goToProjectConfig` |
| TypeScript: Open TS Server Log | `typescript.openTsServerLog` |
| JavaScript: Reload Projects | `javascript.reloadProjects` |

## Key Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `typescript.server.mode` | `"web-worker"` | `"web-worker"` (default built-in) or `"terminal"` |
| `typescript.validate.enable` / `javascript.validate.enable` | `true` | Enable syntax & semantic diagnostics |
| `typescript.suggest.autoImports` / `javascript.suggest.autoImports` | `true` | Auto-import suggestions |
| `typescript.inlayHints.enabled` | `true` | Enable TypeScript inlay hints |
| `typescript.format.enable` / `javascript.format.enable` | `true` | Enable built-in TS/JS formatting |
| `typescript.format.indentSize` | `2` | Spaces per indent level |
| `typescript.updateImportsOnFileMove.enabled` | `"prompt"` | Update relative imports when renaming/moving files |
