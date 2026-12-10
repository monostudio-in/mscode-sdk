---
title: LAMP Web Stack (Apache, PHP & MariaDB)
sidebar_label: LAMP Stack (lamp-mscode)
---

One-tap local **Apache HTTP Server + PHP + MariaDB / SQLite** stack manager and Adminer / phpMyAdmin GUI integrated directly with **Mono Browser**.

- **Extension ID**: `mscode-lamp`
- **Version**: `1.0.0`
- **Activates**: `*`, `onView:lamp-panel`, `onCommand:lamp.*`

## Quick Workflow

<Steps>
<Step title="Install the stack">

Open the **LAMP** Activity Bar panel (`lamp-panel`) or run **`Install Apache, PHP & MariaDB Stack`** (`lamp.installStack`) from the Command Palette. The extension sets up user-space non-root config at `~/.mscode/lamp/apache2.conf` (port `8080`) and initializes `~/.mscode/lamp/mysql`.

</Step>
<Step title="Start services and preview PHP">

- Run `lamp.startAll` to boot Apache + MariaDB together (or start each individually).
- Run **`Preview PHP File via Apache in Mono Browser`** (`lamp.previewPhpFile`) or **`Open Apache Server in Mono Browser`** (`lamp.openInBrowser`) to test live pages inside Mono Browser.

</Step>
<Step title="Inspect databases visually">

Run **`Open Database GUI in Mono Browser`** (`lamp.openDbGui`) to open **Adminer** (default on port `8888`) or **phpMyAdmin**, or use `lamp.openSqlClient` / `lamp.runSqlFile`.

</Step>
</Steps>

## Key Commands

- `lamp.installStack` — Install Apache, PHP & MariaDB Stack
- `lamp.startAll` / `lamp.stopAll` — Start / Stop Apache + MariaDB
- `lamp.startApache` / `lamp.stopApache` / `lamp.restartApache`
- `lamp.startMariaDb` / `lamp.stopMariaDb`
- `lamp.openInBrowser` / `lamp.previewPhpFile`
- `lamp.openDbGui` / `lamp.stopDbGui` / `lamp.reinstallDbGui`
- `lamp.openSqlClient` / `lamp.runSqlFile` / `lamp.editApacheConfig`

## Key Settings

| Setting Key | Default | Description |
| --- | --- | --- |
| `lamp.apache.port` | `8080` | User-space Apache HTTP port |
| `lamp.apache.documentRoot` | `"workspace"` | Serve current workspace folder or `custom` root |
| `lamp.apache.modules` | `["rewrite","headers","dir","mime"]` | Enabled Apache modules |
| `lamp.mariadb.port` | `3306` | MariaDB port |
| `lamp.dbGui.provider` | `"adminer"` | `"adminer"` or `"phpmyadmin"` |
| `lamp.dbGui.port` | `8888` | Database GUI server port |
| `lamp.stopOnExit` | `true` | Cleanly shut down stack services when closing IDE |
