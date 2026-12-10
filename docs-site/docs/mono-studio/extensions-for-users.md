---
title: Managing Extensions
sidebar_label: Managing Extensions
---

Extensions add programming language intelligence (LSP), code formatters, code runners, web/database stacks, file icon packs, product icon packs, and color themes to Mono Studio.

## Installing from the Store

<Steps>
<Step title="Open the Extensions sidebar">

Tap the **Extensions** icon in the Activity Bar or press `Ctrl+Shift+X`.

</Step>
<Step title="Search and install">

Search by extension name, ID, or category (for example `php`, `python`, `prettier`, `icons`, `theme`). Tap **Install** and wait for extraction to finish.

</Step>
<Step title="Verify activation">

- **Theme & Icon Packs** appear immediately in theme pickers (`Preferences: Color Theme`, `Preferences: File Icon Theme`, `Preferences: Product Icon Theme`).
- **Language Extensions** activate automatically when you open matching files (for example `.php`, `.py`, `.java`, `.ts`, `.html`).

</Step>
</Steps>

## Installing a Local `.msxt` File

If you packaged an extension locally using `msce package` or downloaded an `.msxt` archive from a release:

1. Open the **Extensions** sidebar.
2. Open the sidebar menu (`...`) and select **Install from MSXT...** (or run `Extensions: Install from VSIX/MSXT` from the Command Palette).
3. Select the `.msxt` file from device storage. Mono Studio validates `manifest.json`, extracts the bundle into your extensions folder, and activates it.

## Disabling, Updating & Uninstalling

From any installed extension card in the **Extensions** view:

- **Disable / Enable**: Temporarily turn off an extension without deleting its files or configuration.
- **Extension Settings**: Jump straight to settings registered by that extension.
- **Uninstall**: Remove the extension folder cleanly (your user `settings.json` overrides stay preserved).

## Checking Extension Logs

When a language server or extension fails to start:

1. Open the **Output** tab in the bottom panel.
2. Select the extension's channel (such as `LSP: php`, `Prettier`, or `Extension Host`) from the channel switcher.
3. Check error messages—common causes on Android are missing Alpine/Termux packages (`php`, `openjdk-21`, `python3`, `nodejs`) or no internet connection during the first server download.
