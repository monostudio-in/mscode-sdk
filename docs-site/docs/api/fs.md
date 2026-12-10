---
title: mscode.fs
sidebar_label: fs
---

The [`fs`](./typedoc/mscode/index.md#filesystemapi) API provides cross-platform file and directory operations inside Mono Studio's extension sandbox (works identically in Android WebView/Capacitor and browser preview).

:::note No Node `fs`
Standard Node.js `fs` / `node:fs` modules are not available inside Mono Studio extensions. Always use `mscode.fs`.
:::

## Methods

| Signature | Return Type | Description |
| :--- | :--- | :--- |
| `fs.readDir(path)` | `Promise<FileStat[]>` | Lists directory entries (returns `[]` if path does not exist). |
| `fs.readFile(path)` | `Promise<string>` | Reads UTF-8 text (or Base64 for binary/image files). |
| `fs.readJson<T>(path)` | `Promise<T>` | Reads and parses a JSON file (throws if missing or malformed). |
| `fs.writeFile(path, content, options?)` | `Promise<void>` | Writes file content, creating parent folders automatically (`recursive: true`). |
| `fs.writeJson(path, value, indent?)` | `Promise<void>` | Serializes and writes formatted JSON. |
| `fs.mkdir(path)` | `Promise<void>` | Creates a directory recursively. |
| `fs.rename(oldPath, newPath)` | `Promise<void>` | Moves or renames a file or directory. |
| `fs.copy(fromPath, toPath, options?)` | `Promise<void>` | Recursively copies files or directories (`overwrite?: boolean`). |
| `fs.delete(path)` | `Promise<void>` | Recursively deletes a file or folder (no-op if missing). |
| `fs.exists(path)` | `Promise<boolean>` | Checks whether a path exists. |
| `fs.stat(path)` | `Promise<FileStat \| null>` | Returns `{ name, path, isDirectory }` or `null`. |
| `fs.walk(dirPath)` | `Promise<string[]>` | Recursively returns every file path beneath `dirPath`. |

## Example

```ts
import * as mscode from '@mscode/api';

const root = mscode.workspace.workspacePath;
if (root) {
  const pkgPath = `${root}/package.json`;
  if (await mscode.fs.exists(pkgPath)) {
    const pkg = await mscode.fs.readJson<{ name: string; version: string }>(pkgPath);
    mscode.window.toast.info(`Loaded ${pkg.name}@${pkg.version}`);
  }
}
```

## Reference

- [TypeDoc: `FileSystemAPI`](./typedoc/mscode/index.md#filesystemapi)
