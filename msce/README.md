# Mono Studio Extension Creator (`@monostudio/msce` v2)

The official CLI for scaffolding, validating, building, packaging (`.msxt`), yanking, and publishing extensions for **Mono Studio**.

- Website & Store: [https://monostudio-code.vercel.app](https://monostudio-code.vercel.app)
- Source Repository: [https://github.com/monostudio-in/mscode-sdk](https://github.com/monostudio-in/mscode-sdk)
- Requirements: **Node.js >= 22.0.0** (Node 24 LTS recommended)

## Usage

# First Install Globally MSCE

```bash
 npm i -g @monostudio/msce
```
```bash
# Interactive scaffolder
npx @monostudio/msce

# Validate manifest IDs, SemVer, icon rules, and assets
npx @monostudio/msce validate

# Build & watch
npx @monostudio/msce build
npx @monostudio/msce watch

# Package into a .msxt archive
npx @monostudio/msce package

# Publish via the verified signed-upload pipeline
MSCE_TOKEN="msce_live_..." npx @monostudio/msce publish

# Yank or restore a published release
MSCE_TOKEN="msce_live_..." npx @monostudio/msce yank <publisher.ext-id> <version> --reason "Critical bug fix"
MSCE_TOKEN="msce_live_..." npx @monostudio/msce unyank <publisher.ext-id> <version>
```

## Authentication & Configuration

Create a scoped CLI publish token in [Publisher Console → Settings & Tokens](https://monostudio-code.vercel.app/publisher?tab=settings) and export `MSCE_TOKEN` (or pass `--token`).

Optional environment variables:
- `MSCE_TOKEN` — Server-issued publish token (`msce_live_...`)
- `MSCE_REGISTRY_URL` — Custom registry base URL (defaults to `https://monostudio-code.vercel.app`)

## License

MIT