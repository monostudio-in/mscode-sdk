---
title: mscode.search
sidebar_label: search
---

The [`search`](./typedoc/mscode/namespaces/search.md) namespace provides full-text workspace search, silent background grep (`search.search`), and multi-file replace (`search.replaceInFiles`).

## Methods

| Method | Signature | Behavior |
| :--- | :--- | :--- |
| `search.findInFiles(opts)` | `Promise<SearchFileResult[]>` | Searches workspace files and updates the **Search Panel** sidebar UI. |
| `search.replaceInFiles(opts)` | `Promise<void>` | Replaces matches across disk (`replacement`, optional `filePath`, optional `matchId`). |
| `search.getResults()` | `SearchFileResult[]` | Reads cached Search Panel results without re-scanning. |
| `search.clearResults()` | `void` | Clears results from the Search Panel UI. |
| `search.search(opts)` | `Promise<SearchFileResult[]>` | **Silent background search** using optional `basePath` without updating the UI. |
| `search.getTotalMatchCount()` | `number` | Returns total individual match count in current results. |
| `search.getResultsForFile(filePath)` | `SearchFileResult \| undefined` | Returns matches recorded for a specific file. |

## Example

```ts
import * as mscode from '@mscode/api';

// Silent search without touching the user's Search sidebar
const todos = await mscode.search.search({
  query: 'TODO:',
  matchCase: true,
  includes: ['src/**/*.ts'],
  excludes: ['node_modules', 'dist'],
});

mscode.window.toast.info(`Found ${todos.length} file(s) with TODO comments`);
```

## Reference

- [TypeDoc: `search` namespace](./typedoc/mscode/namespaces/search.md)
