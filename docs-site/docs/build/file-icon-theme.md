---
title: Create a File Icon Theme (Beginner Step-by-Step)
sidebar_label: File Icon Theme
---

A **File Icon Theme** gives files and folders in the Explorer tree and editor tabs custom icons based on file extension, exact filename, language ID, or folder name.

Mono Studio supports **two** asset styles out of the box—no JavaScript required:

1. **Option A — SVG / PNG Image Icons**: Drop `.svg` or `.png` files into your `icons/` folder. Easiest for beginners and multi-color packs, and supports separate `{ "light": "...", "dark": "..." }` variants.
2. **Option B — Icon Fonts (`.ttf`, `.woff`, `.woff2`)**: Ship a glyph font like Seti or Material Symbols with `fonts` and `fontCharacter` codepoints.

<Steps>
<Step title="Create the extension folder structure">

Either run `npx @monostudio/msce` → pick **File Icon Theme Extension** (`icon-theme`), or create this folder layout manually:

```text
my-file-icons/
├── manifest.json
├── themes/
│   └── file-icons.json
└── icons/
    ├── default-file.svg
    ├── folder.svg
    ├── folder-open.svg
    ├── ts.svg
    ├── php.svg
    ├── python.svg
    └── json.svg
```

<Callout type="info" title="Pure declarative extensions need no main/source">
Leave out `"main"`, `"source"`, and `"activates"` in `manifest.json`. Mono Studio reads `contributes.iconThemes` automatically on boot!
</Callout>

</Step>
<Step title="Declare the theme in manifest.json">

Create `manifest.json` in the project root:

```json
{
  "id": "acme.clean-file-icons",
  "name": "Clean File Icons",
  "version": "1.0.0",
  "description": "Crisp file and folder icons for Mono Studio",
  "contributes": {
    "iconThemes": [
      {
        "id": "acme-clean-icons",
        "label": "Acme Clean Icons",
        "path": "./themes/file-icons.json"
      }
    ]
  }
}
```

</Step>
<Step title="Write themes/file-icons.json (Option A: SVG/PNG Images)">

Define every icon once inside `"iconDefinitions"`, then map extensions, exact filenames, folders, and defaults to those IDs:

```json
{
  "hidesExplorerArrows": false,
  "iconDefinitions": {
    "_file": { "iconPath": "../icons/default-file.svg" },
    "_folder": { "iconPath": "../icons/folder.svg" },
    "_folder_open": { "iconPath": "../icons/folder-open.svg" },
    "_folder_src": { "iconPath": "../icons/folder-src.svg" },
    "_ts": { "iconPath": "../icons/ts.svg" },
    "_php": { "iconPath": "../icons/php.svg" },
    "_py": { "iconPath": "../icons/python.svg" },
    "_json": {
      "iconPath": {
        "light": "../icons/json-light.svg",
        "dark": "../icons/json-dark.svg"
      }
    }
  },
  "file": "_file",
  "folder": "_folder",
  "folderExpanded": "_folder_open",
  "folderNames": {
    "src": "_folder_src"
  },
  "folderNamesExpanded": {
    "src": "_folder_open"
  },
  "fileNames": {
    "package.json": "_json",
    "manifest.json": "_json",
    "tsconfig.json": "_json"
  },
  "fileExtensions": {
    "ts": "_ts",
    "tsx": "_ts",
    "d.ts": "_ts",
    "php": "_php",
    "py": "_py",
    "json": "_json"
  },
  "languageIds": {
    "typescript": "_ts",
    "php": "_php",
    "python": "_py",
    "json": "_json"
  }
}
```

### Path Resolution Tip

Paths inside `file-icons.json` (like `"../icons/ts.svg"`) are resolved relative to the `themes/` folder (or `"./icons/ts.svg"` if your JSON sits in the root). `msce validate` checks the JSON theme file and `msce package` traces every referenced `.svg`, `.png`, `.ttf`, and `.woff2` automatically into the `.msxt` archive!

</Step>
<Step title="(Alternative Option B) Use a TTF / WOFF2 Icon Font">

If you are porting a glyph font theme (such as Seti UI), declare `fonts` plus `fontCharacter` and optional `fontColor` inside `iconDefinitions`:

```json
{
  "fonts": [
    {
      "id": "acme-icon-font",
      "src": [{ "path": "../fonts/acme-icons.woff2", "format": "woff2" }],
      "weight": "normal",
      "style": "normal",
      "size": "16px"
    }
  ],
  "iconDefinitions": {
    "_file": { "fontId": "acme-icon-font", "fontCharacter": "\\e001", "fontColor": "#94a3b8" },
    "_php": { "fontId": "acme-icon-font", "fontCharacter": "\\e020", "fontColor": "#a78bfa" },
    "_py": { "fontId": "acme-icon-font", "fontCharacter": "\\e021", "fontColor": "#38bdf8" }
  },
  "file": "_file",
  "fileExtensions": {
    "php": "_php",
    "py": "_py"
  }
}
```

Notice `fontCharacter` supports escaped Unicode hex like `"\\e020"` or `"\\ue020"`. Mono Studio converts extension font paths cleanly into `@font-face` rules at runtime.

</Step>
<Step title="Validate, package & test in Mono Studio">

Run:

```bash
npx @monostudio/msce validate
npx @monostudio/msce package
```

1. Open Mono Studio → **Extensions** (`Ctrl+Shift+X`) → **`...` menu** → **Install from MSXT...** → pick your `.msxt` file.
2. Open the Command Palette (`Ctrl+Shift+P`) → run **`Preferences: File Icon Theme`** → select **Acme Clean Icons**.
3. Check the Explorer sidebar and open `.php`, `.py`, `.ts`, and `package.json` tabs to verify your icons render cleanly.

</Step>
</Steps>

## How Mono Studio Matches File & Folder Icons

Knowing the exact lookup order helps you handle compound extensions (like `.d.ts` vs `.ts`) and fallbacks accurately:

1. **Folders (`isDirectory`)**: `folderNamesExpanded[lowerName]` (when expanded) → `folderNames[lowerName]` → `folderExpanded` / `folder` defaults.
2. **Exact filenames (`fileNames`)**: case-insensitive match such as `dockerfile`, `package.json`, `.gitignore`.
3. **Multi-dot & single-dot extensions (`fileExtensions` or `extensions`)**: checks last two segments first (for example `d.ts`, `test.ts`), then single extension (`ts` or `.ts`).
4. **Language IDs (`languageIds`)**: checks direct extension as language ID (`py`) or smart canonical mapping (`py` → `python`, `ts` → `typescript`, `sh` → `shellscript`).
5. **Direct icon key match & default fallback**: falls back to `"file"` definition if no specific match is found.

## Common Beginner Mistakes (Checklist)

| Mistake | Symptom | Fix |
| --- | --- | --- |
| Icon key missing from `"iconDefinitions"` | Broken or default file icon appears | Make sure every string value inside `fileExtensions`, `fileNames`, `folderNames`, and `file`/`folder` matches a key in `"iconDefinitions"`. |
| Using `"extensions"` with dots inconsistently | Works for `ts` if `"ts"`, check `"d.ts"` | Write keys without leading dot (`"ts"`, `"php"`, `"d.ts"`); compound keys like `"d.ts"` do not need a leading dot. |
| Assets not bundled when copying manually | Extension installs cleanly in desktop dev but shows broken images on Android | Always build your archive with `npx @monostudio/msce package` so every asset in `iconDefinitions` is traced into the `.msxt` zip. |
| Large unoptimized PNG icons (`> 512px`) | Slow Explorer scrolling on Android | Keep SVG icons clean (24×24 or 16×16 viewBox) or export PNGs at `32×32` / `48×48`. |
