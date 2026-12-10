---
title: Build, Package & Publish (.msxt)
sidebar_label: Build, Package & Publish
---

Everything you need to know about **`@monostudio/msce`**, Mono Studio's official CLI for extension scaffolding, type syncing, validation, bundling, `.msxt` packaging, and publishing.

## CLI Command Reference

| Command | Purpose |
| --- | --- |
| `npx @monostudio/msce` | Interactive scaffolder offering 10 project templates (`basic`, `sidebar`, `menu-option`, `formatter`, `lsp`, `color-theme`, `icon-theme`, `product-icon-theme`, `snippets`, `localization`) |
| `npx @monostudio/msce init` / `sync-types` | Sync the latest `@mscode/api` `.d.ts` definitions into `.mscode/types` |
| `npx @monostudio/msce validate` | Validate `manifest.json(c)`, asset paths, and forbidden Node built-in imports |
| `npx @monostudio/msce build [--dev]` | Compile `manifest.source` via `esbuild` to `manifest.main` and run declarative `msce.copy` rules |
| `npx @monostudio/msce watch [--dev]` | Watch source files and incrementally rebuild on change |
| `npx @monostudio/msce package [--out <file.msxt>]` | Validate, build, trace theme/icon/NLS/l10n assets, strip `source`, and output `<id>-<version>.msxt` |
| `npx @monostudio/msce publish [--token <token>]` | Package `.msxt` and upload to the Mono Studio Registry (`MSCE_TOKEN` env var or `--token`) |

## Custom `package.json` Bundler Options (`msce`)

You can customize `esbuild` and asset copies in `package.json`:

```json
{
  "msce": {
    "platform": "browser",
    "target": ["es2020"],
    "minify": true,
    "external": [],
    "copy": [
      { "from": "assets", "to": "dist/assets" }
    ],
    "files": ["CHANGELOG.md"]
  }
}
```

## Archive Packaging Rules

When running `npx @monostudio/msce package`:

1. `manifest.jsonc` or `manifest.json` is stripped of comments and trailing commas, `"source"` is removed, and clean `manifest.json` is written to the archive root.
2. Any icon referenced in `contributes.iconThemes` or `contributes.productIconThemes` (including `iconPath`, `svgPath`, and `fonts[].src[].path`) is automatically traced and packed into the `.msxt` zip.
3. All `manifest.nls*.json` files and the `l10n/` directory are automatically included.
4. `README.md`, `CHANGELOG.md`, `LICENSE`, `LICENSE.txt`, and `manifest.icon` are packed automatically if present.

## Testing Locally Before Publishing

<Steps>
<Step title="Build and inspect output">

```bash
npx @monostudio/msce validate
npx @monostudio/msce package
```

</Step>
<Step title="Sideload in Mono Studio">

In Mono Studio → **Extensions** (`Ctrl+Shift+X`) → **`...`** → **Install from MSXT...**, select `<id>-<version>.msxt`.

</Step>
<Step title="Publish to the Extension Store">

Sign in on the [Publisher Dashboard](/publisher), generate or copy your publisher token, and publish:

```bash
MSCE_TOKEN=your_token npx @monostudio/msce publish
```

</Step>
</Steps>
