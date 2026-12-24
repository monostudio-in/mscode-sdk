---
title: Getting Started & React
sidebar_label: Getting Started & React
---

Mount **Mono Editor** in plain TypeScript/DOM apps via `createMonoEditor` or `editor.create`, share models across editors, intercept cross-file navigation via `editor.registerEditorOpener`, or drop `<MonoEditor />` directly into a React tree.

TypeDoc entries: [`createMonoEditor`](./typedoc/index/functions/createMonoEditor.md) · [`editor`](./typedoc/index/variables/editor.md) · [`MonoEditor` (class)](./typedoc/index/classes/MonoEditor.md) · [`MonoEditor` (React)](./typedoc/react/MonoEditor/functions/MonoEditor.md) · [`MonoEditorProps`](./typedoc/react/MonoEditor/interfaces/MonoEditorProps.md)

## Quick Start (Vanilla TypeScript / DOM)

```ts
import { createMonoEditor, editor, languages, Uri } from '@monostudio/editor';

// Register built-in languages & themes automatically on createMonoEditor / editor.create
const host = document.getElementById('editor-root')!;

const instance = createMonoEditor(host, {
  value: `function greet(name: string) {\n  return \`Hello, \${name}!\`;\n}\n`,
  language: 'typescript',
  uri: Uri.file('/workspace/src/greet.ts'),
  theme: {
    background: '#1e1e1e',
    foreground: '#d4d4d4',
  },
  fontSize: 14,
  lineNumbers: 'on',
  wordWrap: 'on',
  folding: true,
  stickyScroll: { enabled: true },
});

const sub = instance.onDidChangeModelContent((ev) => {
  console.log('Version:', ev.versionId, 'Content:', ev.value);
});

// Clean up when unmounting
// sub.dispose();
// instance.dispose();
```

`createMonoEditor(host, options?)` ensures all 26 built-in editor contributions, default languages, and the 20 built-in themes are registered idempotently before instantiating [`MonoEditor`](./typedoc/index/classes/MonoEditor.md). Note that you must give the host `HTMLElement` an explicit width and height (the editor root uses `width: 100%; height: 100%` and observes size changes with `ResizeObserver`).

---

## The Global `editor` Namespace

Imported from `@monostudio/editor`, [`editor`](./typedoc/index/variables/editor.md) provides a Monaco-compatible top-level facade:

### Attached Enum Constants

- `editor.EndOfLineSequence` (`LF: 0`, `CRLF: 1`)
- `editor.TrackedRangeStickiness` (`0..3`)
- `editor.ScrollType` (`Smooth: 0`, `Immediate: 1`)
- `editor.MouseTargetType` (`0..13`)
- `editor.ContentWidgetPositionPreference` (`EXACT: 0`, `ABOVE: 1`, `BELOW: 2`)
- `editor.OverlayWidgetPositionPreference` (`TOP_RIGHT_CORNER: 0`, `BOTTOM_RIGHT_CORNER: 1`, `TOP_CENTER: 2`)

### Instance Factory & Discovery Methods

| Method | Signature | Description |
| --- | --- | --- |
| `editor.create` | `(domElement: HTMLElement, options?: MonoEditorOptions) => IMonoEditor` | Creates a `MonoEditor` instance in `domElement`. |
| `editor.createDiffEditor` | `(domElement: HTMLElement, options?: MonoDiffEditorOptions) => IMonoDiffEditor` | Creates a side-by-side or inline [`MonoDiffEditor`](./typedoc/index/classes/MonoDiffEditor.md). |
| `editor.createDiffNavigator` | `(diffEditor: IMonoDiffEditor, opts?: IDiffNavigatorOptions) => IDiffNavigator` | Creates a hunk navigator bound to `diffEditor`. |
| `editor.getEditors` | `() => IMonoEditor[]` | Returns all currently live non-peek `MonoEditor` instances (same as [`getActiveMonoEditors`](./typedoc/index/functions/getActiveMonoEditors.md)). |
| `editor.onDidCreateEditor` | `(listener: (editor: IMonoEditor) => void) => MonoDisposable` | Subscribes to newly constructed standalone `MonoEditor` instances. |
| `editor.onDidCreateDiffEditor` | `(listener: (diffEditor: IMonoDiffEditor) => void) => MonoDisposable` | Subscribes to newly constructed `MonoDiffEditor` instances (also exported as [`onDidCreateMonoDiffEditor`](./typedoc/index/functions/onDidCreateMonoDiffEditor.md)). |
| `editor.registerEditorOpener` | `(opener: ICodeEditorOpener) => MonoDisposable` | Intercepts cross-file Go-To-Definition / link / peek jumps targeting another URI. |

### `ICodeEditorOpener`

When a user triggers Go-To-Definition or clicks a reference whose `resource` differs from the active model's URI, Mono Editor delegates to registered openers before falling back:

```ts
export interface ICodeEditorOpener {
  openCodeEditor(
    source: IMonoEditor,
    resource: Uri,
    selectionOrPosition?: IRange | IPosition,
  ): boolean | Promise<boolean>;
}
```

Return `true` (or a Promise resolving to `true`) once your host application opens the target file tab and moves focus/selection.

### Theme, Model, Tokenization & Marker Methods on `editor`

- **Themes**: `editor.defineTheme(themeName, themeData)`, `editor.setTheme(themeName)`
- **Models**: `editor.createModel(value, language?, uri?)`, `editor.getModels()`, `editor.getModel(uri)`, `editor.setModelLanguage(model, languageId)`, `editor.onDidCreateModel(listener)`, `editor.onWillDisposeModel(listener)`, `editor.onDidChangeModelLanguage(listener)`
- **Tokenization & Colorizing**: `editor.tokenize(text, languageId)`, `editor.colorize(text, languageId)`, `editor.colorizeElement(domNode, options?)`
- **Markers**: `editor.setModelMarkers(modelOrEditor, owner, markers)`, `editor.getModelMarkers(filter?)`, `editor.onDidChangeMarkers(listener)`

See [Text Model & Editing](./text-model-and-editing.md), [Markers & Decorations](./markers-and-decorations.md), and [Themes & Colors](./themes-colors-and-brackets.md) for full details on those groups.

---

## React Component (`@monostudio/editor/react`)

Import `<MonoEditor />` from `@monostudio/editor/react` (optional peer dependency: `react >= 18`):

```tsx
import { useState } from 'react';
import { MonoEditor } from '@monostudio/editor/react';

export function CodePane() {
  const [code, setCode] = useState('console.log("Mono Editor");');

  return (
    <MonoEditor
      value={code}
      onChange={setCode}
      language="typescript"
      fontSize={14}
      lineNumbers="on"
      wordWrap="on"
      folding
      stickyScroll={{ enabled: true, maxLineCount: 4 }}
      style={{ height: 420 }}
    />
  );
}
```

### `MonoEditorProps`

[`MonoEditorProps`](./typedoc/react/MonoEditor/interfaces/MonoEditorProps.md) extends `Omit<MonoEditorOptions, 'value'>` and adds:

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Controlled text content (`''` default). Updates the live editor only when `ed.getValue() !== value`. |
| `onChange` | `(value: string) => void` | Invoked inside `editor.onDidChangeModelContent((e) => onChange(e.value))`. |
| `className` | `string` | Optional CSS class applied to the wrapper `<div data-engine="mono-editor">`. |
| `style` | `React.CSSProperties` | Merged with `{ width: '100%', height: '100%', minHeight: 120 }`. |

#### Wrapper Lifecycle Notes

- The wrapper initializes `createMonoEditor(host, options)` on mount (`[]` deps) and disposes both the subscription and editor instance on unmount.
- Prop updates for `value` and `language` sync reactively via `ed.setValue(value)` and `ed.setLanguageId(language ?? 'plaintext')`.
- The underlying DOM node sets `data-engine="mono-editor"` for easy testing and styling.
- If you need direct imperative methods (`executeCommand`, `setModelMarkers`, `addAction`, `saveViewState`), use `createMonoEditor` inside your own `useEffect` ref or pair with `editor.onDidCreateEditor`.

---

## Bundler / Workspace Aliases (Direct Source Imports)

If consuming `packages/mono-editor/src` directly inside a Vite workspace rather than a prebuilt bundle, ensure TypeScript/Vite resolves the package internal path aliases defined in `packages/mono-editor/tsconfig.json`:

- `@common/*` → `./src/common/*`
- `@platform/*` → `./src/platform/*`
- `@browser/*` → `./src/browser/*`
- `@contrib/*` → `./src/contrib/*`
- `@api/*` → `./src/api/*`
