---
title: Your First Extension (Hello World)
sidebar_label: Hello World
---

Build, package, and install your first Mono Studio extension from scratch in under five minutes.

<Callout type="info" title="Prerequisites">
Install Node.js 18+ on your computer or Termis shell so you can run `npx @monostudio/msce`.
</Callout>

<Steps>
<Step title="Scaffold the starter project">

Run the interactive `msce` CLI generator in any empty directory:

```bash
npx @monostudio/msce
```

Choose:
- **Template**: `Basic Extension (Command + Settings)`
- **Language**: `TypeScript (Recommended)`
- **Publisher ID**: for example `acme`
- **Extension ID slug**: `hello-mono`

This generates your project folder with `manifest.json`, `src/extension.ts`, `package.json`, `tsconfig.json`, and synced `@mscode/api` TypeScript types in `.mscode/types/`.

</Step>
<Step title="Inspect manifest.json">

Open `manifest.json`. Notice Mono Studio uses `"activates"` (not `"activationEvents"`) and points `"source"` / `"main"` to your TypeScript source and compiled bundle:

```json
{
  "id": "acme.hello-mono",
  "name": "Hello Mono",
  "version": "1.0.0",
  "description": "My first Mono Studio extension",
  "main": "./out/extension.js",
  "source": "./src/extension.ts",
  "activates": ["onCommand:helloMono.greet"],
  "contributes": {
    "commands": [
      {
        "id": "helloMono.greet",
        "title": "Hello Mono: Greet"
      }
    ]
  }
}
```

</Step>
<Step title="Write src/extension.ts">

Edit `src/extension.ts` to register your command and show a greeting inside Mono Studio:

<ApiExample title="src/extension.ts" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const disposable = mscode.commands.registerCommand('helloMono.greet', () => {
    const branch = mscode.git.currentBranch;
    const suffix = branch ? \` (branch: \${branch})\` : '';
    mscode.window.showInformationMessage(\`Hello from your extension!\${suffix}\`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {
  // Cleaned up automatically via context.subscriptions
}`} />

</Step>
<Step title="Validate and package into .msxt">

Run validation and package your portable `.msxt` bundle:

```bash
npx @monostudio/msce validate
npx @monostudio/msce package
```

`msce package` compiles `src/extension.ts` with `esbuild`, strips development-only `"source"` from the archive's `manifest.json`, and creates `acme.hello-mono-1.0.0.msxt`.

</Step>
<Step title="Install and run inside Mono Studio">

1. In Mono Studio, open **Extensions** (`Ctrl+Shift+X`).
2. Open the sidebar menu (`...`) → **Install from MSXT...** and select `acme.hello-mono-1.0.0.msxt`.
3. Press `Ctrl+Shift+P` and run **`Hello Mono: Greet`**.

</Step>
</Steps>

## Next Tutorials

- Understand `activate()`, `activates`, and `ExtensionContext`: [Architecture & Lifecycle](/docs/build/architecture-and-lifecycle).
- Add custom explorer/tab icons without writing JS: [File Icon Theme Tutorial](/docs/build/file-icon-theme).
- Publish to the Store: [Build, Package & Publish](/docs/build/build-package-publish).
