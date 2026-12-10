---
title: Using the IDE
sidebar_label: Using the IDE
---

This guide covers the core workbench areas and everyday workflows inside Mono Studio.

## Workbench Layout

| Region | Purpose | Tips |
| --- | --- | --- |
| **Activity Bar** | Switch sidebar views (`Explorer`, `Search`, `Source Control`, `Extensions`, plus custom extension views) | Tap the active icon again to collapse or expand the sidebar. |
| **Tabs & Editor** | Edit multiple files with **Mono Editor** | Long-press and drag tabs horizontally to reorder open tabs smoothly. |
| **Bottom Panel** | Access **Termis** terminals, **Output** logs, **Problems**, and **Tasks** | Use Output channel dropdown (`LSP: ...`, `Git`, extension logs) to diagnose tools. |
| **Status Bar** | Shows Git branch, errors/warnings, cursor line/col, indentation, encoding, language mode, and extension controls (such as `{TS}`, `{PHP}`, `{HTML}`) | Tap status items to switch language mode, indent settings, or inspect LSP actions. |
| **Mono Browser** | Built-in preview pane/tab | Open local HTML/PHP servers inside the IDE with responsive viewport presets. |

## Mono Editor Essentials

- **Command Palette**: `Ctrl+Shift+P` (or Command button in top bar) lists every IDE and extension command, even before opening a file.
- **Line Left-Delete Shortcut**: `Alt+Backspace` deletes text from the cursor position to the start of the current line.
- **Diff Editor**: Open any modified file from Source Control to review added/removed lines side-by-side or inline.
- **Sticky Headers**: Keeps the enclosing function, class, or block header visible while scrolling long files.

## Search & Replace

Open **Search** from the Activity Bar (`Ctrl+Shift+F`) to scan files across your workspace:

- Toggle case sensitivity, whole-word matching, and RegEx mode.
- Filter by include/exclude glob patterns (`*.ts`, `!node_modules/**`).
- Tap any match to jump straight to its line and column in Mono Editor.

## Source Control (Git)

Open **Source Control** from the Activity Bar to work with Git repositories:

- **Stage / Unstage**: Prepare individual files or all modified changes for commit.
- **Diff Preview**: Tap a changed file to compare working tree changes against `HEAD`.
- **Commit Actions**: Commit staged changes or open the commit action menu for amend/stage-and-commit shortcuts.
- **Branches & Stash**: Switch branches, create new branches, stash WIP changes, pull, and push.

## Termis Terminal & Dual Backend Mode

Mono Studio supports running commands in two environments depending on platform capabilities:

- **Android Native**: Fast direct execution using built-in tools and `$PREFIX` binaries.
- **Alpine Linux (`proot`)**: Full Linux userland for `apk`, Node.js, Python, PHP, OpenJDK, Clang, Composer, and language servers.

You can switch default behavior under **Settings → Terminal** (`terminal.backend`: `auto`, `native`, or `proot`).

## Settings Workbench

Open **Settings** from the menu or Command Palette (`Preferences: Open Settings`):

- Browse categorized settings or filter by keyword (for example `editor.fontSize`, `php.`, `prettier.`).
- Extensions automatically contribute their settings under dedicated sections when installed.
- Click the JSON icon to inspect or edit `settings.json` directly.
