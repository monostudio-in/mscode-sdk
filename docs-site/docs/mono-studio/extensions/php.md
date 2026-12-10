---
title: PHP Language Support
sidebar_label: PHP (php-mscode)
---

Full PHP Language Server support, built-in PHP development server preview inside **Mono Browser**, Composer shortcuts, and PHP/HTML snippets.

- **Extension ID**: `language-support.php`
- **Version**: `1.0.0`
- **Activates**: `onLanguage:php`, `onCommand:php.*`
- **Supported LSP Backends**: `intelephense` (default), `phpactor`, or `custom` stdio binary

## Quick Setup

<Steps>
<Step title="Install the PHP extension">

Open **Extensions** (`Ctrl+Shift+X`), search **PHP**, and click **Install**.

</Step>
<Step title="Ensure PHP & Node/server tools are installed on Android">

The PHP language server runs in Termis (`proot` Alpine / Termux `$PREFIX`):

- To run scripts and Composer commands: `php` (for example `apk add php83 composer` in Alpine).
- Run **`PHP: Install / Reinstall PHP Language Server`** from the Command Palette (`Ctrl+Shift+P`) to install the configured LSP backend (`intelephense` via `npm install -g intelephense`, or `phpactor`).

</Step>
<Step title="Open any .php workspace">

Diagnostics, auto `use` imports, go-to-definition (including `vendor/`), signature help, hover docs, and PSR-4 navigation start automatically.

</Step>
</Steps>

## Preview & Run Workflows

- **Preview PHP Website**: Run `PHP: Start PHP Built-in Server in Mono Browser` (`php.startBuiltInServer`) to launch `php -S 127.0.0.1:<port>` (default port `8000`) and open it inside Mono Browser.
- **Run Single Script**: Run `PHP: Run Active PHP File` (`php.runFile`).
- **Composer Shortcuts**: Run `php.composerInstall` or `php.composerDumpAutoload` directly from the Command Palette.
- Need Apache + MariaDB + phpMyAdmin/Adminer too? See [LAMP Stack](/docs/mono-studio/extensions/lamp).

## Key Commands

| Title | Command ID |
| --- | --- |
| PHP: Install / Reinstall PHP Language Server | `php.installServer` |
| PHP: Start / Stop / Restart / Switch Server | `php.startServer`, `php.stopServer`, `php.restartServer`, `php.switchServer` |
| PHP: Run Active PHP File | `php.runFile` |
| PHP: Start / Stop Built-in Server in Mono Browser | `php.startBuiltInServer`, `php.stopBuiltInServer` |
| Composer: Install Dependencies / Dump Autoload | `php.composerInstall`, `php.composerDumpAutoload` |
| Show PHP Language Server Output | `php.showOutput` |

## Important Settings

| Setting Key | Type | Default | Purpose |
| --- | --- | --- | --- |
| `php.server` | `select` | `"intelephense"` | Language server backend (`intelephense`, `phpactor`, `custom`) |
| `php.executablePath` | `string` | `"php"` | Path to PHP CLI binary |
| `php.version` | `select` | `"8.3"` | Target PHP version for stub resolution |
| `php.intelephense.licenceKey` | `string` | `""` | Optional personal Intelephense license key |
| `php.diagnostics.enable` | `boolean` | `true` | Enable/disable PHP diagnostics |
| `php.diagnostics.run` | `select` | `"onType"` | When to validate PHP files |
| `php.completion.insertUseDeclaration` | `boolean` | `true` | Automatically insert `use` imports |
| `php.inlayHints.parameterNames` | `boolean` | `true` | Show parameter name inlay hints |
| `php.builtInServer.port` | `number` | `8000` | Port for built-in PHP server |
| `php.composer.path` | `string` | `"composer"` | Composer executable path |
| `php.trace.server` | `select` | `"off"` | LSP protocol trace level |
