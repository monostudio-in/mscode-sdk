---
title: Java Language Support
sidebar_label: Java (java-mscode)
---

Full Java language support powered by **Eclipse JDT Language Server (JDT LS)** on native bionic (`$PREFIX`) and Alpine `proot`.

- **Extension ID**: `language-support.java`
- **Activates**: `.java` files

## First-Run Automatic Setup

On the first `.java` file you open, the extension automatically:

1. Detects your JDK under `$PREFIX/lib/jvm` (`openjdk-21` preferred, or `openjdk-17`).
2. Downloads the matching **Eclipse JDT LS** build (`~40–50 MB`, requires internet on first run):
   - **Java 17** → Milestone `1.36.0`
   - **Java 21+** → Latest snapshot
3. Generates launcher wrapper `$PREFIX/bin/jdtls-mscode` (executing via `elf` / `$MSCODE_LINKER` on Android so app-private ELFs run cleanly).
4. Starts JDT LS over stdio.

<Callout type="tip" title="Memory Tip for Mobile">
Keep `-Xmx` inside `java.jdt.ls.vmargs` modest on Android (default `-Xmx768m -Xms64m`, or lower to `-Xmx512m` on 4 GB RAM devices) and set `java.server.launchMode` to `"LightWeight"` for faster startup on quick edits.
</Callout>

## Commands

| Title | Command ID |
| --- | --- |
| Java: Language Server Actions | `java.lspActions` |
| Java: Start Language Server | `java.startServer` |
| Java: Stop Language Server | `java.stopServer` |
| Java: Restart Language Server | `java.restartServer` / `java.restartLanguageServer` |
| Java: Clean Language Server Workspace | `java.cleanWorkspace` |
| Java: Open Language Server Log | `java.openServerLog` |

## Key Settings

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `java.enabled` | `boolean` | `true` | Master switch for Java language features |
| `lsp.java.enabled` | `boolean` | `true` | Enable Java LSP connection |
| `java.jdt.ls.java.home` | `string` | `""` | Explicit JDK path (empty auto-detects `$PREFIX/lib/jvm`) |
| `java.jdt.ls.vmargs` | `string` | `"-XX:+UseParallelGC ... -Xmx768m -Xms64m"` | JVM flags passed to JDT LS |
| `java.server.launchMode` | `select` | `"Standard"` | `"Standard"` or `"LightWeight"` |
| `java.inlayHints.enabled` | `boolean` | `true` | Show Java inlay hints (`literals`, `all`, `none`) |
| `java.format.enabled` | `boolean` | `true` | Enable JDT LS document formatting |
| `java.saveActions.organizeImports` | `boolean` | `false` | Organize imports automatically on save |
| `java.import.maven.enabled` | `boolean` | `true` | Import `pom.xml` Maven projects |
| `java.import.gradle.enabled` | `boolean` | `true` | Import Gradle projects |
| `java.jdt.ls.lombokSupport.enabled` | `boolean` | `true` | Enable Lombok support when `lombok.jar` is present |
| `java.trace.server` | `select` | `"off"` | Protocol tracing for **Output → LSP: Java** |

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `UnsupportedClassVersionError: class file version 65.0` | Latest JDT LS requires Java 21 while running Java 17 | Install `openjdk-21` or clean `$PREFIX/share/jdtls` and reopen a `.java` file so the extension installs milestone `1.36.0`. |
| `javac: inaccessible` / `Permission denied` | Direct binary execution blocked in app storage | Run via **Code Runner** or invoke `$PREFIX/lib/jvm/...` through `elf`. |
| Clean corrupted project index | Stale JDT LS cache | Run **`Java: Clean Language Server Workspace`** (`~/.cache/jdtls-workspace`). |
