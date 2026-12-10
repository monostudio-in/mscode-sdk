---
title: Code Runner
sidebar_label: Code Runner (coderunner_mscode)
---

Execute scripts and compiled files across Python, JavaScript, C, C++, Java, Go, Rust, Ruby, and PHP with one tap.

- **Extension ID**: `code-runner`
- **Version**: `1.0.11`
- **Activates**: `onLanguage:python`, `javascript`, `c`, `cpp`, `java`, `go`, `rust`, `ruby`, `php`
- **Command**: `coderunner.run` (**Run Code**)

## Features

- **Output Panel or Interactive Terminal**: Runs quick scripts in Output by default, or toggle `coderunner.runInTerminal: true` when your program reads interactive `stdin` input.
- **Smart Auto-Setup**: Checks whether the required runtime/compiler is installed in Alpine (`proot`) or native storage (for example `openjdk17`, `build-base`) and offers automated installation.
- **Dual Terminal Priority**: Uses `coderunner.terminalPriority` (defaulting Java to `native` and other runtimes to `proot`) via `mscode.terminalSwitch`.

## Key Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `coderunner.runInTerminal` | `boolean` | `false` | Execute inside Termis terminal instead of Output panel |
| `coderunner.saveFileBeforeRun` | `boolean` | `true` | Save modified file before running |
| `coderunner.clearPreviousOutput` | `boolean` | `true` | Clear previous Output before each run |
| `coderunner.terminalReuse` | `boolean` | `true` | Reuse the `"Code Runner"` terminal session |
| `coderunner.executorMap` | `object` | `{}` | Override run command per language ID |
| `coderunner.executorMapByFileExtension` | `object` | `{}` | Override run command per extension (`.py`, `.c`, etc.) |
| `coderunner.terminalPriority` | `object` | `{ python: "proot", java: "native", ... }` | Preferred backend (`proot` or `native`) per language |
