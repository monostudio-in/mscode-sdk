---
title: Publishing Policy
description: Package limits, namespace rules, immutability guarantees, and moderation policy for the Mono Studio Extension Store.
---

# Publishing Policy

All extensions submitted to the Mono Studio Extension Store must comply with the technical bounds, namespace rules, and content guidelines below.

## Package & Archive Limits

| Limit | Maximum |
| --- | --- |
| Compressed `.msxt` archive size | **50 MB** |
| Uncompressed total size | **200 MB** |
| Files inside archive | **5,000 entries** |
| Compression ratio (anti zip-bomb) | **100:1** |
| Publish rate limit | **20 uploads / hour** per publisher |

## Security & Artifact Restrictions

Packages are automatically inspected by the build pipeline before a release is created. Submissions are rejected if they contain:

- Path traversal entries (`../`), absolute paths, or symbolic links
- SVG extension icons (only PNG, WebP, and JPG icons are accepted and re-encoded to WebP)
- Disallowed native binaries or executable installers (`.exe`, `.msi`, `.dll`, `.bat`, `.cmd`, `.apk`, `.dmg`, `.pkg`)
- Hardcoded secrets, private keys, or cloud credentials detected by automated secret scanning
- Unresolved `%key%` placeholders in resolved `name` or `short_description` fields

## Namespaces & Reserved Prefixes

- Publisher handles must match `^[a-z0-9]+(-[a-z0-9]+)*$` (2–39 characters).
- Official and ecosystem prefixes (`mono`, `mscode`, `monostudio`, `official`, `microsoft`, `vscode`, `ms-python`, `esbenp`, `builtin`, etc.) are reserved and cannot be claimed or imitated by unverified publishers.
- Publishers must own or hold permission to distribute all code, icons, and documentation included in their extension.

## Version Immutability & Lifecycle

- Once a version reaches `published`, its `.msxt` archive and SHA-256 digest are **immutable**.
- To ship fixes, bump `manifest.version` to a strictly higher SemVer release.
- Broken releases may be **yanked** (preventing new installations while displaying the yank notice).
- Removing an extension soft-deletes it from discovery and blocks new installs; removed IDs cannot be hijacked by another publisher.

## Moderation & Reporting

Users may report extensions, reviews, or replies for spam, abuse, impersonation, or security concerns. Reviews or replies that accumulate **5 distinct user reports** are automatically hidden pending moderator review. Administrators may suspend publishers, hide or remove extensions, or revoke tokens in response to policy violations.
