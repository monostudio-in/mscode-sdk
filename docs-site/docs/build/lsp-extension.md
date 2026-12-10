---
title: Build an LSP Language Client Extension
sidebar_label: LSP Extension
---

<Since version="2.0" module="mscode.lsp" />

Connect any Language Server Protocol server to Mono Editor using **two supported transports**:

1. **Web Worker Transport** (`workerFactory` or `workerCode`): Runs offline inside the browser/WebView (used by Mono Studio's official `ts-mscode`, `html-mscode`, `json-mscode`, `sql-mscode`, and `dart-mscode`).
2. **Stdio CLI Transport** (`packages`, `checkCmd`, `serverCmd`, and optional `installPrompt`): Launches Linux/Termux binaries over stdio in Termis (used by `php-mscode`, `python-mscode`, `java-mscode`, and `cpp_mscode`).

## Example A: Stdio Server Extension (Android / Alpine)

<ApiExample title="Registering a stdio LSP server with auto-install prompt" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const lspDisposable = mscode.lsp.registerServer(['python'], {
    packages: ['pyright'],
    prootPackages: ['nodejs', 'npm'],
    postInstall: ['npm install -g pyright'],
    checkCmd: 'which pyright-langserver',
    serverCmd: 'pyright-langserver --stdio',
    installPrompt: {
      title: 'Install Python Language Server',
      message: 'Pyright is required for Python IntelliSense and type diagnostics.',
    },
  });

  context.subscriptions.push(lspDisposable);
}`} />

## Example B: Web Worker Server Extension (Zero CLI Setup)

<ApiExample title="Registering an offline Web Worker LSP server" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const disposable = mscode.lsp.registerServer(['mydsl'], {
    packages: [],
    checkCmd: 'true',
    serverCmd: '',
    defaultMode: 'web-worker',
    workerFactory: () => new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }),
  });

  context.subscriptions.push(disposable);
}`} />

See [LSP API Reference](/docs/api/lsp) for initialization options and server lifecycle controls.
