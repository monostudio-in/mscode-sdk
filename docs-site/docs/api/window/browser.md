---
title: mscode.window.browser
sidebar_label: Mono Browser
---

The `window.browser` API lets extensions open live URLs, preview local files, inspect console output, and register custom home widgets, error recovery actions, and file-server URL resolvers inside Mono Studio's built-in Mono Browser.

## Opening Previews

### `window.browser.open(input)`

Accepts either a URL string or a `BrowserOpenOptions` object and returns a `BrowserHandle`.

| Option | Type | Description |
| :--- | :--- | :--- |
| `url` | `string` | Target HTTP/HTTPS/file URL. |
| `title` | `string` (optional) | Tab title override. |
| `location` | `'tab' \| 'split' \| 'split-right' \| 'split-bottom' \| 'overlay' \| 'external'` | Where the browser surface opens. |
| `reuse` | `boolean \| 'sameOrigin' \| 'sameExtension' \| 'never'` | Controls reusing an existing browser tab. |
| `deviceMode` | `BrowserDeviceModeOptions` \| `string` | Emulate mobile viewport width/height/DPR (`'mobile'`, preset ID, or explicit options). |
| `zoom` | `number` | Initial zoom factor. |
| `focus` | `boolean` | Focus the browser panel after opening. |
| `sourceFilePath` | `string` | Link browser session to a workspace file path. |

```ts
const handle = await mscode.window.browser.open({
  url: 'http://localhost:8000',
  title: 'PHP Server',
  location: 'split-right',
  reuse: 'sameOrigin',
  deviceMode: { enabled: true, width: 390, height: 844 },
});

handle.onConsole((entry) => {
  console.log(`[Browser ${entry.level}]`, entry.args.join(' '));
});
```

### `window.browser.openFile(filePath, opts?)`

Opens a workspace file using matching `FileServerProvider` resolvers (for example LAMP / Live Server) and falls back cleanly if none are registered.

## Managing Active Browser Tabs

- `window.browser.list()` -> `BrowserTabInfo[]`
- `window.browser.get(id)` -> `BrowserHandle | undefined`
- `window.browser.close(id)`
- `window.browser.closeAll({ ownedOnly?: boolean })`
- `window.browser.onDidOpen(listener)` / `window.browser.onDidCloseAny(listener)`

## Extending Mono Browser Home & Recovery

- `window.browser.registerHomeWidget(widget)` — Adds a quick-launch card on the Mono Browser start page.
- `window.browser.registerErrorAction(action)` — Adds an action button when a load error matches `string | RegExp` (for example "Start PHP Server").
- `window.browser.registerFileServerProvider(provider)` — Maps workspace file paths (such as `.php` or `.html`) to dev server URLs:

```ts
const provider = mscode.window.browser.registerFileServerProvider({
  id: 'acme.live-server',
  priority: 100,
  resolveUrl: (filePath, workspacePath) => {
    if (!workspacePath || !filePath.startsWith(workspacePath)) return null;
    const rel = filePath.slice(workspacePath.length).replace(/^\/+/, '');
    return `http://127.0.0.1:5500/${rel}`;
  },
});
```

See also: [Previewer & Browser Guide](/docs/build/previewer-and-browser)
