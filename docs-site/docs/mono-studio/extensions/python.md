---
title: Python Language Support
sidebar_label: Python (python-mscode)
---

Python IntelliSense, Pyright type checking, auto-imports, signature help, snippets, and unbuffered execution (`python3 -u`) for Mono Studio.

- **Extension ID**: `ms-python.python`
- **Version**: `1.0.3`
- **Activates**: `python`, `py` (`.py`, `.pyw`, `.pyi`)

## Quick Setup

<Steps>
<Step title="Install the Python Language extension">

Open **Extensions** (`Ctrl+Shift+X`), search **Python Language**, and install `ms-python.python`.

</Step>
<Step title="Verify Python & Pyright in Termis">

Pyright and `python.runFile` use `python3` / Node in your Linux environment:

```bash
python3 --version
```

If Python 3 or Pyright is not installed yet in Alpine Linux (`proot`), install `python3` and `pyright` via `apk` / `npm`.

</Step>
<Step title="Open any .py file">

The extension starts Pyright automatically, providing semantic completions, hover type info, signature help, and inline diagnostics.

</Step>
</Steps>

## Commands

| Title | Command ID |
| --- | --- |
| Python: Language Server Controls | `python.lspActions` |
| Python: Start Language Server | `python.startServer` |
| Python: Stop Language Server | `python.stopServer` |
| Python: Restart Language Server | `python.restartServer` |
| Python: Run Active File | `python.runFile` |

## Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `lsp.python.enabled` | `boolean` | `true` | Enable Python language features |
| `lsp.python.signatureHelp` | `boolean` | `true` | Show function signature hints |
| `lsp.python.typeCheckingMode` | `select` | `"basic"` | Pyright type-checking strictness |
| `lsp.python.autoImport` | `boolean` | `true` | Offer automatic import completions |
