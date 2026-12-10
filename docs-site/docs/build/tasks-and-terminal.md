---
title: Tasks, Commands & Dual Terminal Switch
sidebar_label: Tasks & Terminal
---

Run compilers, package managers, dev servers, and shell commands from extensions—automatically routing between Android native binaries and Alpine Linux (`proot`) via **`mscode.terminalSwitch`**.

## Running Background Tasks (`mscode.tasks`)

Use `mscode.tasks.runInBackground()` when you want structured exit codes, streaming output in the **Output** panel, or a `TaskExecution` handle you can terminate cleanly:

<ApiExample title="Running a background command with mscode.tasks" code={`import * as mscode from '@mscode/api';

export async function runBuild() {
  const exec = mscode.tasks.runInBackground('npm run build', {
    cwd: mscode.workspace.workspacePath,
    outputChannel: 'Acme Builder',
    preferred: 'proot',
  });

  const { exitCode } = await exec.result;
  if (exitCode === 0) {
    mscode.window.showInformationMessage('Build finished successfully!');
  } else {
    mscode.window.showErrorMessage(\`Build failed (exit \${exitCode})\`);
  }
}`} />

## Routing Native vs Alpine (`mscode.terminalSwitch`)

<Since version="2.0" module="mscode.terminalSwitch" />

Tools behave differently across Android environments: Java (`openjdk`) often runs via the **native** linker runtime, whereas `python3`, `php`, `composer`, and `clang` usually live inside **Alpine `proot`**. Let Mono Studio handle backend resolution cleanly:

<ApiExample title="Executing via terminalSwitch without custom confirmation dialogs" code={`import * as mscode from '@mscode/api';

export async function verifyToolchain() {
  const { backend } = await mscode.terminalSwitch.requestBackend({
    preferred: 'proot',
    message: 'PHP tools run inside the Alpine Linux terminal environment.',
  });

  const { exitCode } = await mscode.terminalSwitch.run('php -v', {
    preferred: backend,
  });

  console.log('php -v exited with', exitCode);
}`} />

## Opening Interactive Terminal Tabs (`mscode.window.createTerminal`)

When the user needs an interactive TTY shell (for example entering `stdin` input or running a live REPL), create a terminal tab:

```typescript
const term = mscode.window.createTerminal({ name: 'Acme CLI', cwd: mscode.workspace.workspacePath });
term.show();
term.sendText('node --version');
```

See [Tasks API](/docs/api/tasks), [Terminal Switch API](/docs/api/terminal-switch), and [Termis API](/docs/api/termis).
