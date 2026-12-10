---
title: mscode.lsp
sidebar_label: lsp
---

The [`lsp`](./typedoc/mscode/namespaces/lsp.md) namespace manages Language Server Protocol servers across both browser **Web Workers** and native Android / Alpine **`proot` stdio servers**, including automatic dependency prompts, status tracking, and server restarts.

## Methods

| Signature | Description |
| :--- | :--- |
| `lsp.registerServer(languages, config)` | Registers a server for one or more language IDs (returns `Disposable`). |
| `lsp.unregisterServer(languages)` | Unregisters previously registered language IDs. |
| `lsp.restartServer(languageId)` | Restarts the active client/server for `languageId`. |
| `lsp.isServerRunning(languageId)` | Returns `true` if a server is running for `languageId`. |
| `lsp.getServerStatus(languageId)` | Returns `'stopped' \| 'starting' \| 'running' \| 'error' \| 'installing' \| 'stopped_missing'`. |
| `lsp.request(languageId, method, params?)` | Sends a custom LSP JSON-RPC request. |
| `lsp.notify(languageId, method, params?)` | Sends an LSP JSON-RPC notification. |
| `lsp.onDidChangeStatus(handler)` | Fires when any language server's status updates. |

## `LspServerConfig` Quick Reference

| Property | Purpose |
| :--- | :--- |
| `serverCmd` | Stdio launch command (`string \| string[]`) in Termux / Alpine `proot` (e.g. `'pylsp'`). |
| `checkCmd` | Shell check command verifying binary availability before starting. |
| `packages` / `prootPackages` | Android Termux or Alpine `apk` packages installed automatically if missing. |
| `postInstall` | Optional follow-up install command (for example `pip install python-lsp-server` or `composer global require ...`). |
| `installPrompt` | Custom `{ title, message, confirmLabel?, cancelLabel? }` dialog shown before installing. |
| `workerFactory` / `workerCode` / `workerId` | Run a pure-JS LSP server inside a Web Worker with zero shell dependencies. |
| `serverModeSetting` / `defaultMode` | Switch between `'builtin'` (Web Worker) and `'external'` (stdio) via Settings. |
| `resolveOptions` | Customize `initializationOptions` before handshake. |

```ts
const sub = mscode.lsp.registerServer(['python'], {
  checkCmd: 'which pylsp',
  packages: ['python'],
  prootPackages: ['python3', 'py3-pip'],
  postInstall: 'pip install python-lsp-server',
  serverCmd: ['pylsp'],
  installPrompt: {
    title: 'Install Python Language Server?',
    message: 'Required for Python autocomplete, go-to-definition, and diagnostics.',
  },
});
```

See also: [Build an LSP Extension](/docs/build/lsp-extension) · [TypeDoc: `lsp`](./typedoc/mscode/namespaces/lsp.md)
