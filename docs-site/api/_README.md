# Vercel Serverless Function Budget & API Architecture Guide

> **STOP — READ BEFORE ADDING ANY NEW FILE INSIDE `docs-site/api/`!**
>
> **Vercel Hobby Plan enforces a hard cap of 12 Serverless Functions per deployment.**
> Every `.ts` / `.js` file inside `api/` that does **not** start with an underscore (`_`) counts as a separate Serverless Function. Exceeding 12 files will immediately fail `vercel --prod`.

## Current Function Budget: **7 / 12 used** (5 slots reserved for future expansion)

| # | Serverless Function File | Max Duration | Handled Public Routes (via `vercel.json` rewrites) |
|---|---|---|---|
| 1 | `api/publish.ts` | 30s | `POST /api/publish/init`, `POST /api/publish/finalize`, `GET /api/publish/status`, `GET /api/publish/status/:uploadId`, legacy 410 `/api/publish` & `/api/upload` |
| 2 | `api/publish/callback.ts` | 30s | `POST /api/publish/callback` *(dedicated function because it requires `bodyParser: false` for raw-body HMAC-SHA256 verification)* |
| 3 | `api/manage.ts` | 30s | `GET/POST/DELETE /api/tokens`, `POST /api/extensions/lifecycle`, `GET/POST /api/admin/moderate`, `GET /api/publishers/availability`, `POST /api/publishers/profile` |
| 4 | `api/download.ts` | 60s | `GET /api/download`, `GET /api/download/:id/:version` *(includes streaming CORS relay)* |
| 5 | `api/versions.ts` | 30s | `GET /api/versions`, `GET /api/versions/:id/:version` |
| 6 | `api/health.ts` | 30s | `GET /api/health` |
| 7 | `api/cron/maintenance.ts` | 60s | `GET /api/cron/maintenance` *(daily Vercel Cron job at `02:00 UTC`)* |

## Underscore Directories (NOT counted by Vercel)

- `api/_lib/` — Shared utilities (`server.ts`, `validation.ts`, `hmac.ts`).
- `api/_handlers/` — Modular route handler implementations (`publishInit.ts`, `publishFinalize.ts`, `publishStatus.ts`, `tokens.ts`, `lifecycle.ts`, `moderate.ts`, `publishers.ts`).
- `api/_README.md` — This guide.

## Rules for Contributors

1. **Do NOT create a new top-level `api/<endpoint>.ts` file** unless the endpoint genuinely needs isolated runtime settings (e.g. `bodyParser: false`, dedicated `maxDuration: 60`, or a Vercel Cron trigger).
2. **To add a new API endpoint**:
   - Create a modular handler function inside `api/_handlers/<yourHandler>.ts`.
   - Dispatch to it inside `api/manage.ts` (for authenticated/management endpoints) or `api/publish.ts` (for publish-pipeline endpoints).
   - Add the clean public URL rewrite to `docs-site/vercel.json`.
3. **Never change `vercel.json` `functions` ordering**: specific paths (`api/download.ts`, `api/cron/maintenance.ts`) MUST always appear **above** the `"api/**/*.ts"` wildcard catch-all, otherwise Vercel's first-match scanner consumes them early and rejects the deployment.
4. **Never deploy with more than 12 non-underscore `.ts`/`.js` files under `api/`**. You can verify the active count locally at any time:
   ```bash
   find api -type f \( -name '*.ts' -o -name '*.js' \) ! -path 'api/_*' ! -name '_*' | wc -l
   ```
