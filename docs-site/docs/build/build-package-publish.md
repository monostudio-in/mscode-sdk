---
title: Build, Package & Publish
description: Package your Mono Studio extension into a .msxt archive and publish via @monostudio/msce v2 or the Publisher Console.
---

# Build, Package & Publish

Mono Studio extensions are distributed as signed, checksum-verified `.msxt` zip archives through the **Mono Studio Extension Registry**.

## 1. Prerequisites

- **Node.js 22+ or 24 LTS**
- `@monostudio/msce` **v2.0.0** or later (`npm install -g @monostudio/msce` or run via `npx @monostudio/msce`)
- A **Mono Studio Publisher** account at [`/publisher`](/publisher)

:::note
Legacy single-request upload endpoints (`/api/publish` and `/api/upload`) have been retired and return HTTP `410 Gone`. Upgrade to `@monostudio/msce >= 2.0.0` to use the signed-upload pipeline.
:::

## 2. Manifest Rules & ID Grammar

Every extension must include a root `manifest.json` (or `manifest.jsonc`) with:

- **`publisher`**: lowercase handle matching `^[a-z0-9]+(-[a-z0-9]+)*$` (2–39 characters)
- **`id`**: 1–3 dot-separated segments matching `[a-z0-9]+(-[a-z0-9]+)*` (for example `code-runner`, `language-support.cpp`, `language-support.dart`)
- **Canonical registry ID**: `<publisher>.<id>` (≤ 100 characters, never doubled if `id` already begins with `<publisher>.`)
- **`version`**: valid SemVer (`MAJOR.MINOR.PATCH`). Published versions are **immutable**—each update must strictly increase `version`.
- **`icon`** (optional): PNG, WebP, or JPG (converted server-side into 128px & 512px WebP assets). **SVG icons are rejected.**
- **Localization (`manifest.nls.json`)**: If your manifest uses `%ext.name%`, `%ext.description%`, or `%command.*%` placeholders, include `manifest.nls.json` (and optional `manifest.nls.<locale>.json` files) at the root of the archive. The build worker extracts and indexes these automatically so Store listings and Contributions tabs always display resolved titles.

## 3. Package & Validate Locally

```bash
# Validate manifest IDs, SemVer, icon format, and archive bounds
npx @monostudio/msce validate

# Build your extension bundle (if using TypeScript/esbuild) and package into .msxt
npx @monostudio/msce package
```

## 4. Generate a CLI Publish Token

1. Sign in to the [Publisher Console](/publisher?tab=settings).
2. Open **Settings & Tokens** → **CLI Publish Tokens**.
3. Give the token a name (e.g. `GitHub Actions CI`), choose scope **`Publish & Lifecycle`**, select an expiration (`30`, `90`, `365` days, or `never`), and click **Generate Token**.
4. Copy the token immediately—it is generated server-side, stored only as a SHA-256 hash, and shown once.

## 5. Publish via CLI or Web Console

### Option A: Publish from CLI / CI

```bash
export MSCE_TOKEN="msce_live_..."
npx @monostudio/msce publish
```

The CLI automatically:
1. Validates the archive locally and calls `POST /api/publish/init` to reserve the version and obtain a short-lived signed upload URL.
2. Uploads the `.msxt` binary directly via `PUT` to isolated private `incoming/` storage (up to **50 MB**).
3. Calls `POST /api/publish/finalize` to trigger the automated verification pipeline.
4. Polls `GET /api/publish/status?uploadId=...` and prints live validation stages until the release is **`published`** (or reports the exact rejection reason).

### Option B: Publish from the Browser

Open [Publisher Console → Publish / Update](/publisher?tab=publish), drag and drop your `.msxt` file, verify the live localized Storefront preview, and click **Publish**.

## 6. Managing Releases (Yank, Unyank & Delete)

Published versions are immutable and cannot be overwritten.

- **Yank a version** (blocks new installs while keeping audit history):
  ```bash
  MSCE_TOKEN="msce_live_..." npx @monostudio/msce yank <publisher.ext-id> <version> --reason "Fix critical bug in v1.2.1"
  ```
  Or manage versions directly from [Publisher Console → Extensions → Manage](/publisher).
- **Unyank / Restore** a previously yanked release from the Publisher Console.
- **Delete an extension** soft-removes it from the Store catalog and triggers automated release cleanup in the registry.
