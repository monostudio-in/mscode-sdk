---
title: Localization, NLS & Language Packs
sidebar_label: Localization (l10n & NLS)
---

Translate your extension's manifest strings, runtime messages, or ship a standalone **Language Pack** for the Mono Studio IDE interface.

## 1. Localizing `manifest.json` (`manifest.nls.json`)

Replace visible strings in `manifest.json` with `%key%` tokens:

```json
{
  "id": "acme.tools",
  "name": "%ext.name%",
  "description": "%ext.desc%",
  "contributes": {
    "commands": [
      { "id": "acme.run", "title": "%cmd.run%" }
    ]
  }
}
```

Then provide `manifest.nls.json` (English default) plus locale files like `manifest.nls.bn.json` or `manifest.nls.hi.json`:

```json
// manifest.nls.json
{
  "ext.name": "Acme Tools",
  "ext.desc": "Helper commands for Mono Studio",
  "cmd.run": "Run Acme Workflow"
}
```

```json
// manifest.nls.hi.json
{
  "ext.name": "एक्मे टूल्स",
  "ext.desc": "मोनो स्टूडियो के लिए हेल्पर कमांड",
  "cmd.run": "एक्मे वर्कफ़्लो चलाएँ"
}
```

## 2. Localizing Runtime Code (`mscode.l10n.t()`)

Add `l10n/bundle.l10n.json` and `l10n/bundle.l10n.<lang>.json` (pointed to by `"l10n": "./l10n"` in `manifest.json`, or detected automatically in `./l10n`), then call `mscode.l10n.t()` in TypeScript:

<ApiExample title="Using mscode.l10n.t() with placeholders" code={`import * as mscode from '@mscode/api';

const msg = mscode.l10n.t('Formatted {0} file(s)', count);
mscode.window.showInformationMessage(msg);

// React to live IDE language changes:
mscode.l10n.onDidChangeLocale((locale) => {
  console.log('Switched locale to:', locale);
});`} />

`msce package` automatically bundles all `manifest.nls*.json` files and the `l10n/` directory inside your `.msxt`.

## 3. Building a Standalone UI Language Pack (`contributes.localizations`)

To translate Mono Studio's core UI strings for a language, scaffold via `npx @monostudio/msce` → **Localization / Language Pack Extension** (`localization`) and declare `contributes.localizations`:

```json
{
  "id": "acme.lang-pack-es",
  "name": "Spanish Language Pack",
  "version": "1.0.0",
  "contributes": {
    "localizations": [
      {
        "languageId": "es",
        "languageName": "Spanish",
        "localizedLanguageName": "Español",
        "translations": [
          {
            "id": "mscode",
            "path": "./translations/es.json"
          }
        ]
      }
    ]
  }
}
```

See [L10n API Reference](/docs/api/l10n) for all helpers.
