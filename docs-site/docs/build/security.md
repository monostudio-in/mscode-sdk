---
title: Security & Package Integrity
description: How Mono Studio verifies package checksums, secures publish tokens, and protects developers and users.
---

# Security & Package Integrity

Mono Studio is designed so every extension installed by users is cryptographically verified before extraction, and publish credentials follow least-privilege isolation.

## End-to-End Integrity Verification

1. **Deterministic SHA-256 Hashing**: During automated publishing on `monostudio-in/extension-registry`, the build worker computes the exact SHA-256 digest and byte size of the verified `.msxt` archive and commits them to the immutable `extension_versions` record via a signed HMAC callback.
2. **Metadata-First Downloads**: Before downloading any extension, Mono Studio fetches authoritative version metadata (`sha256`, `size_bytes`, `min_app_version`, `status`) directly over HTTPS.
3. **Pre-Extraction Checksum Verification**: After downloading the `.msxt` archive, Mono Studio computes the SHA-256 digest using Web Crypto and compares it against the authoritative hash **before** opening or extracting the archive.
4. **Hard Refusal**: Mono Studio refuses to install packages with a checksum mismatch, a `yanked` or `removed` status, or an incompatible `minAppVersion`.

## Publish Pipeline Isolation

- **No Direct Registry Writes from Browsers**: Clients never upload directly to public storage or write directly to catalog tables.
- **Short-Lived Signed Incoming Uploads**: Publishers upload `.msxt` archives to an isolated private `incoming/` bucket using a 10-minute signed URL. Unfinished uploads are purged automatically.
- **Least-Privilege Credentials**:
  - The API gateway holds a fine-grained GitHub token scoped solely to dispatching workflows on `monostudio-in/extension-registry`.
  - The GitHub Actions worker holds **no** database service-role key; it reports results back using a timestamped, nonce-bound HMAC-SHA256 webhook verified with constant-time comparison and a 5-minute replay window.
- **Hashed Publisher Tokens**: CLI tokens (`msce_live_...`) are generated strictly server-side, displayed once, and stored only as SHA-256 hashes with expiration and instant revocation.

## Extension Runtime Permissions & Sandboxed Custom Modals

- **Declared Manifest Permissions**: Privileged APIs require explicit `"permissions"` entries in `manifest.json` (for example `"ui.customModal"` for `window.showCustomModal()`, `"debug"` for `mscode.debug`, `"processes.spawn"` for `processes.spawnManaged()`, and `"processes.listAll"` for cross-extension process inspection).
- **Command Security Approval & Session Caching**: Shell commands executed through `tasks.execute()`, `tasks.runInBackground()`, and `processes.spawnManaged()` are evaluated by the terminal risk parser before execution. Passing `reason` and `groupKey` explains intent in the permission modal and scopes non-critical `"Allow this session"` approvals cleanly (critical destructive commands always prompt individually).
- **Loopback-Only Modal URLs**: `window.showCustomModal({ url })` enforces strict URL validation so only local loopback HTTP endpoints (`http://127.0.0.1:<port>/...` or `http://localhost:<port>/...` with an explicit port) or sandboxed inline `html` (`srcdoc`) can load, blocking external origins, `file://`, and private LAN targets.
- **Scoped Frame Isolation & Verified Messaging**: Custom modal iframes render in sandboxed frames with CSP (`sandbox="allow-scripts allow-forms allow-downloads allow-popups allow-modals"`) and nonce-verified `postMessage` channels.

## Reporting a Vulnerability

If you discover a security vulnerability in Mono Studio, the Extension Store, or a published extension, please report it promptly:

- Email: `security@monostudio.in`
- Or open a private security advisory on [`monostudio-in/mscode`](https://github.com/monostudio-in/mscode/security)

Please do not disclose unpatched vulnerabilities publicly before we have had an opportunity to investigate and remediate them.
