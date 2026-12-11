---
title: Privacy Policy
description: How Mono Studio handles account data, reviews, and anonymous download counters.
---

# Privacy Policy

*Last updated: December 2026*

Mono Studio minimizes data collection and avoids invasive tracking across both the IDE and the Extension Store website.

## 1. Data We Collect

- **Publisher & Reviewer Accounts**: When you sign in via GitHub or Google OAuth to publish extensions or submit reviews/replies, we store your account identifier, chosen publisher handle, public display name, and avatar URL in our database to attribute your extensions and reviews.
- **Anonymous Download Counting**: To compute accurate, deduplicated install counts without storing raw IP addresses:
  - Downloads through `/api/download` compute a **daily-salted one-way SHA-256 hash** of the client IP address. The salt rotates every 24 hours, so raw IPs are never stored and cannot be correlated across days.
  - The Mono Studio app generates a random, per-install **anonymous installation UUID** (`device_id`) stored locally on your device to prevent duplicate download counts when reinstalling or updating the same version.
- **Security & Audit Logs**: Administrative actions, token lifecycle events, and publish pipeline events record the actor ID, action type, timestamp, and daily-salted IP hash for abuse prevention and incident response.

## 2. Data We Do Not Collect

- We do **not** sell user data or share personal information with third-party advertisers.
- We do **not** store raw IP addresses in download counters.
- We do **not** store plaintext CLI publish tokens (only SHA-256 hashes).

## 3. Retention & Deletion

- Raw download event rows are automatically rolled up into aggregate counts and pruned after 30 days.
- You may edit or delete your own reviews and replies at any time from the Mono Studio app or web store.
- To request account data deletion, contact `privacy@monostudio.in`.
