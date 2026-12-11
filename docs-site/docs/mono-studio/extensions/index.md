---
title: Official Extensions Overview
sidebar_label: Overview
---

Mono Studio's official `monostudio-in` extensions bring full desktop-grade language intelligence, formatting, live preview servers, local web stacks, and runners to mobile and web workspaces.

## Featured Languages & Formatters

| Extension | ID | Engine / Backend | Guide |
| --- | --- | --- | --- |
| **PHP** | `language-support.php` | Intelephense / Phpactor / Custom stdio | [PHP Guide](/docs/mono-studio/extensions/php) |
| **Python** | `ms-python.python` | Pyright LSP + `python3 -u` | [Python Guide](/docs/mono-studio/extensions/python) |
| **Java** | `language-support.java` | Eclipse JDT.LS (OpenJDK 17/21) | [Java Guide](/docs/mono-studio/extensions/java) |
| **Prettier** | `esbenp.prettier-vscode` | Bundled `prettier/standalone` + CLI fallback | [Prettier Guide](/docs/mono-studio/extensions/prettier) |
| **HTML & CSS + Live Server** | `language-support.html` & `mono-live-server` | Web Worker / Terminal + Mono Browser | [HTML & Live Server Guide](/docs/mono-studio/extensions/html-and-live-server) |

## All Other Official Extensions

| Extension | ID | Highlights | Guide |
| --- | --- | --- | --- |
| **TypeScript / JavaScript** | `language-support.typescript` | Web Worker LSP (default) + `typescript-language-server` | [TS / JS Guide](/docs/mono-studio/extensions/typescript-javascript) |
| **JSON / JSONC** | `language-support.json` | Offline schema validation, sorting, minifying | [JSON Guide](/docs/mono-studio/extensions/json) |
| **Dart / Flutter** | `language-support.dart` | Web Worker analyzer + `dart language-server` | [Dart Guide](/docs/mono-studio/extensions/dart) |
| **C / C++** | `language-support.cpp` | `clangd` LSP + formatting | [C / C++ Guide](/docs/mono-studio/extensions/cpp) |
| **SQL** | `language-support.sql` | PostgreSQL, MySQL, SQLite, ANSI Web Worker LSP | [SQL Guide](/docs/mono-studio/extensions/sql) |
| **LAMP Stack** | `mscode-lamp` | Apache, PHP, MariaDB, Adminer / phpMyAdmin | [LAMP Guide](/docs/mono-studio/extensions/lamp) |
| **Code Runner** | `code-runner` | Instant one-tap runner with Alpine auto-setup | [Code Runner Guide](/docs/mono-studio/extensions/code-runner) |
| **Using Icon Themes** | — | Installing & switching File / Product Icon packs | [Icon Themes](/docs/mono-studio/extensions/icon-themes) |
| **Using Color Themes** | — | Installing & switching Editor & UI Color Themes | [Color Themes](/docs/mono-studio/extensions/color-themes) |

Want to build your own extension like these? Start with [Build Extensions](/docs/build/).
