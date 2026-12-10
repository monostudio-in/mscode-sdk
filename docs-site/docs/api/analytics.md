---
title: mscode.analytics
sidebar_label: analytics
---

The [`analytics`](./typedoc/mscode/namespaces/analytics.md) namespace provides **opt-in, local-only** IndexedDB coding telemetry queries (disabled by default until the user turns analytics on in Settings). Use it to build project activity dashboards, LOC breakdowns, and Git/diagnostic trend panels without sending any data off-device.

## Signal Check Methods

- `analytics.isEnabled()` — Returns whether the global analytics toggle is enabled.
- `analytics.isSignalEnabled(signal)` — Checks one of `'activity' | 'projectMetrics' | 'diagnostics' | 'git' | 'terminal' | 'fileMetadata'`.

## Query & Storage Methods

| Method | Signature | Description |
| :--- | :--- | :--- |
| `getProjectSummary(projectKey?, days?)` | `Promise<Record<string, unknown>>` | High-level summary for the active or specified project. |
| `getActivityTimeSeries(projectKey?, days?)` | `Promise<Array<Record<string, unknown>>>` | Daily active milliseconds, edits, saves, hourly activity, and languages. |
| `getLanguageBreakdown(projectKey?)` | `Promise<Record<string, unknown> \| null>` | File count, LOC, and byte totals per language. |
| `getDiagnosticsTrend(projectKey?, days?)` | `Promise<Array<Record<string, unknown>>>` | Error and warning trends over time. |
| `getGitVelocity(projectKey?, days?)` | `Promise<Array<Record<string, unknown>>>` | Commit velocity and diff stats. |
| `getTerminalCommandStats(projectKey?, days?)` | `Promise<Array<Record<string, unknown>>>` | Terminal command frequency & runtime breakdown. |
| `getFullProjectReport(projectKey?, days?)` | `Promise<Record<string, unknown>>` | Combined dashboard payload. |
| `scanProjectMetrics(workspacePath?)` | `Promise<Record<string, unknown> \| null>` | Trigger a fresh workspace LOC & structure scan. |
| `getFileStats(limit?)` | `Promise<Array<Record<string, unknown>>>` | Open/edit metadata per file. |
| `getStorageUsage(projectKey?)` | `Promise<Record<string, unknown>>` | Local IndexedDB bytes & record counts. |
| `clearAnalytics(options)` | `Promise<void>` | Clear `{ scope: 'lastDays' \| 'project' \| 'all', days?, projectKey? }`. |

## Reference

- [TypeDoc: `analytics` namespace](./typedoc/mscode/namespaces/analytics.md)
