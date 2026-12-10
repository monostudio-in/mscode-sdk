---
title: C / C++ Language Support
sidebar_label: C / C++ (cpp_mscode)
---

C and C++ IntelliSense, diagnostics, navigation, and code formatting powered by **`clangd`**.

- **Extension ID**: `language-support.cpp`
- **Version**: `1.0.4`
- **Activates**: `c`, `cpp`

## Setup on Android

Install `clang` / `clang-tools-extra` (`clangd`) in Alpine Linux (`proot`) or Termux so `clangd` is on `PATH`. If your workspace uses CMake, generate a `compile_commands.json` file or set `lsp.cpp.clangdCompileCommands` to its directory.

## Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `lsp.c.enabled` | `boolean` | `true` | Enable clangd for C files |
| `lsp.cpp.enabled` | `boolean` | `true` | Enable clangd for C++ files |
| `lsp.cpp.signatureHelp` | `boolean` | `true` | Enable function parameter signature hints |
| `lsp.cpp.clangdBackgroundIndex` | `boolean` | `true` | Enable background project indexing |
| `lsp.cpp.clangdCompileCommands` | `string` | `""` | Custom directory containing `compile_commands.json` |
