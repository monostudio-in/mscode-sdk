---
title: SQL Language Support
sidebar_label: SQL (sql-mscode)
---

Dialect-aware SQL language server (**PostgreSQL**, **MySQL**, **SQLite**, **ANSI**) with multi-file DDL schema indexing (`CREATE TABLE`, `ALTER TABLE`, `CREATE VIEW`, `WITH` CTEs) running in a Web Worker.

- **Extension ID**: `language-support.sql`
- **Version**: `1.0.0`
- **Activates**: `sql`

## Features

- Schema-aware table and `alias.column` completions across `.sql` files in your workspace
- Safety diagnostics (`UPDATE`/`DELETE` missing `WHERE`, `SELECT *` warning, unknown columns)
- Signature help, hover docs, quick fixes, formatting with uppercase keywords, and column type inlay hints

## Commands

| Title | Command ID |
| --- | --- |
| SQL: Language Server Controls | `sql.lspActions` |
| SQL: Start / Stop / Restart Server | `sql.startServer`, `sql.stopServer`, `sql.restartServer` |
| SQL: Switch Server Mode | `sql.selectServerMode` |
| SQL: Select Dialect | `sql.selectDialect` |
| SQL: Format Document | `sql.formatDocument` |

## Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `lsp.sql.enabled` | `true` | Enable SQL language server |
| `sql.dialect` | `"postgresql"` | Target SQL dialect (`postgresql`, `mysql`, `sqlite`, `ansi`) |
| `sql.lint.requireWhereOnWrite` | `true` | Warn when `UPDATE` or `DELETE` omits `WHERE` |
| `sql.lint.warnSelectStar` | `true` | Flag `SELECT *` usage |
| `sql.lint.checkSchema` | `true` | Validate column/table names against parsed DDL |
| `sql.format.keywordCase` | `"upper"` | Keyword casing during format |
| `sql.format.indentSize` | `2` | Indent spaces |
| `sql.inlayHints.columnTypes` | `true` | Show inferred column type hints |
