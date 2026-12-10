---
title: Extension API Cookbook
sidebar_label: Cookbook (30+ Recipes)
---

Copy-pasteable TypeScript recipes covering the most common extension tasks in Mono Studio.

## Commands, Keybindings & Menus

### 1. Register a command in Command Palette
```typescript
context.subscriptions.push(
  mscode.commands.registerCommand('ext.sayHi', () => {
    mscode.window.showInformationMessage('Hi from extension!');
  })
);
```

### 2. Execute another command programmatically
```typescript
await mscode.commands.executeCommand('workbench.action.files.save');
```

### 3. Set a custom `when` context key
```typescript
await mscode.commands.executeCommand('setContext', 'acme.serverRunning', true);
```

### 4. Register a keyboard shortcut at runtime
```typescript
context.subscriptions.push(
  mscode.keybindings.registerKeybinding({
    key: 'ctrl+alt+t',
    command: 'ext.sayHi',
    when: 'editorTextFocus',
  })
);
```

### 5. Add a button to the Editor Title bar
```typescript
context.subscriptions.push(
  mscode.menus.registerItem('editor/title', {
    id: 'ext.runAnchor',
    label: 'Run',
    icon: 'play',
    children: [
      { id: 'ext.runAction', label: 'Run File', icon: 'play', order: 10, onClick: () => mscode.commands.executeCommand('ext.sayHi') },
    ],
  })
);
```

### 6. Add a file-type specific Explorer context menu item
```typescript
context.subscriptions.push(
  mscode.menus.registerItem('explorer/context', {
    id: 'ext.lintSql',
    label: 'Validate SQL',
    when: 'activeTabExt == .sql',
    onClick: () => mscode.commands.executeCommand('sql.formatDocument'),
  })
);
```

## Notifications, Quick Picks, Input & Status Bar

### 7. Show an alert with action buttons
```typescript
const choice = await mscode.window.showWarningMessage('Install server?', 'Install', 'Cancel');
if (choice === 'Install') await installServer();
```

### 8. Prompt the user with Quick Pick
```typescript
const mode = await mscode.window.showQuickPick(['web-worker', 'terminal'], {
  placeHolder: 'Select language server mode',
});
```

### 9. Ask for text or secret input
```typescript
const token = await mscode.window.showInputBox({
  prompt: 'Enter API Token',
  password: true,
});
```

### 10. Create and update a Status Bar item
```typescript
const sb = mscode.window.createStatusBarItem('right', 90);
sb.text = '$(check) Ready';
sb.command = 'ext.sayHi';
sb.show();
context.subscriptions.push(sb);
```

### 11. Write structured logs to Output Panel
```typescript
const out = mscode.window.createOutputChannel('My Extension');
out.appendLine('[boot] Extension active');
context.subscriptions.push(out);
```

### 12. Open a Quick Pick action menu with progress feedback
```typescript
await mscode.window.withProgress({ title: 'Indexing workspace...' }, async (progress) => {
  progress.report({ message: 'Scanning files', increment: 50 });
});
```

## Editor, Documents & Languages

### 13. Read the active document text & language ID
```typescript
const editor = mscode.window.activeTextEditor;
if (editor) {
  console.log(editor.document.languageId, editor.document.getText().length);
}
```

### 14. Listen when the active editor changes
```typescript
context.subscriptions.push(
  mscode.window.onDidChangeActiveTextEditor((ed) => {
    console.log('Active file:', ed?.document.uri);
  })
);
```

### 15. Insert text at the current cursor position
```typescript
const ed = mscode.window.activeTextEditor;
if (ed) {
  await ed.edit((builder) => builder.insert(ed.selection.active, '// inserted\n'));
}
```

### 16. Show a Diff comparison tab
```typescript
await mscode.commands.executeCommand('vscode.diff', leftUri, rightUri, 'Working Changes');
```

### 17. Publish custom diagnostics (squiggles & Problems panel)
```typescript
const col = mscode.languages.createDiagnosticCollection('acme-lint');
col.set(uri, [{ range, message: 'Unused identifier', severity: 1 }]);
context.subscriptions.push(col);
```

### 18. Register a code formatter
```typescript
context.subscriptions.push(
  mscode.languages.registerDocumentFormattingEditProvider('markdown', {
    provideDocumentFormattingEdits: (doc) => [{ range: fullRange(doc), text: doc.getText().trim() + '\n' }],
  })
);
```

### 19. Register dynamic snippets at runtime
```typescript
context.subscriptions.push(
  mscode.languages.registerSnippets('typescript', {
    logVar: { prefix: 'lv', body: ["console.log('$1:', $1);"], description: 'Log labeled value' },
  })
);
```

## Mono Browser, LSP & Terminal Switch

### 20. Open a local server inside Mono Browser
```typescript
const tab = await mscode.window.browser.open({
  url: 'http://127.0.0.1:8080',
  title: 'App Preview',
  location: 'split',
  deviceMode: 'mobile',
});
```

### 21. Reload active browser tabs after saving
```typescript
mscode.workspace.onDidSaveTextDocument(() => {
  for (const tab of mscode.window.browser.list()) {
    mscode.window.browser.get(tab.id)?.reload();
  }
});
```

### 22. Register a stdio LSP server with auto-install prompt
```typescript
context.subscriptions.push(
  mscode.lsp.registerServer(['python'], {
    packages: ['pyright'],
    checkCmd: 'which pyright-langserver',
    serverCmd: 'pyright-langserver --stdio',
  })
);
```

### 23. Register an offline Web Worker LSP server
```typescript
context.subscriptions.push(
  mscode.lsp.registerServer(['sql'], {
    packages: [],
    checkCmd: 'true',
    serverCmd: '',
    defaultMode: 'web-worker',
    workerFactory: () => new Worker(new URL('./sql-worker.js', import.meta.url), { type: 'module' }),
  })
);
```

### 24. Run a background shell command via Tasks
```typescript
const exec = mscode.tasks.runInBackground('php -l index.php', { cwd: mscode.workspace.workspacePath });
const { exitCode } = await exec.result;
```

### 25. Execute via `terminalSwitch` (native vs Alpine proot)
```typescript
const { exitCode } = await mscode.terminalSwitch.run('composer --version', { preferred: 'proot' });
```

### 26. Open the Termis bottom panel on the Output or Problems view
```typescript
mscode.termis.openPanel('output');
```

## Filesystem, Search, Git & Settings

### 27. Read and write workspace files safely via `mscode.fs`
```typescript
const root = mscode.workspace.workspacePath || '';
const content = await mscode.fs.readFile(`${root}/package.json`);
await mscode.fs.writeFile(`${root}/.generated.json`, content);
```

### 28. Run a silent regex workspace search
```typescript
const matches = await mscode.search.search({ query: 'TODO:', useRegex: false });
```

### 29. Check current Git branch & changed files
```typescript
const branch = mscode.git.currentBranch;
const unstaged = mscode.git.unstagedFiles;
```

### 30. Read & react to extension settings
```typescript
const port = mscode.workspace.getConfiguration('acme').get<number>('port', 8080);
context.subscriptions.push(
  mscode.workspace.onDidChangeConfiguration(() => { /* re-read settings */ })
);
```

### 31. Localize text dynamically with `mscode.l10n.t()`
```typescript
const label = mscode.l10n.t('Server started on port {0}', 8080);
```

### 32. Register a runtime File Icon Theme
```typescript
context.subscriptions.push(
  mscode.themes.icon.register({
    id: 'acme-dynamic-icons',
    name: 'Acme Dynamic',
    themeMap: {
      fileExtensions: { log: '_log' },
      iconDefinitions: { _log: { iconPath: './log.svg' } },
    },
  })
);
```
