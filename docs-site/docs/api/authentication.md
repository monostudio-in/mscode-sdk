---
title: mscode.authentication
sidebar_label: authentication
---

The [`authentication`](./typedoc/mscode/namespaces/authentication.md) namespace gives extensions controlled access to the user's GitHub authentication session and profile.

## Gatekeeper Behavior

Calling `authentication.getSession()` enforces user consent per extension:

1. If the user already granted this extension access, the GitHub token returns immediately.
2. If previously denied, `null` is returned without re-prompting.
3. On first request, Mono Studio prompts the user for permission before releasing the token.

## Methods

| Method | Return Type | Description |
| :--- | :--- | :--- |
| `authentication.getSession()` | `Promise<string \| null>` | Requests the user's GitHub token (prompts if needed). |
| `authentication.hasAccess()` | `boolean` | Silent check: `true` if logged in globally and approved for this extension. |
| `authentication.getUser()` | [`GitHubUser \| null`](./typedoc/mscode/index.md#githubuser) | Returns `login`, `name`, `email`, `avatar_url` when access is granted. |
| `authentication.onDidChangeSessions(handler)` | `Disposable` | Fires with `(accessGranted: boolean)` when login or per-extension permissions change. |

## Example

```ts
import * as mscode from '@mscode/api';

export async function fetchMyRepos() {
  const token = await mscode.authentication.getSession();
  if (!token) {
    mscode.window.showErrorMessage('GitHub access was declined.');
    return [];
  }

  const user = mscode.authentication.getUser();
  const res = await fetch('https://api.github.com/user/repos?per_page=10', {
    headers: { Authorization: `token ${token}` },
  });
  return { user, repos: await res.json() };
}
```

## Reference

- [TypeDoc: `authentication` namespace](./typedoc/mscode/namespaces/authentication.md)
