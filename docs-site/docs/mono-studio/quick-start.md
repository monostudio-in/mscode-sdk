---
title: Quick Start
sidebar_label: Quick Start
---

Get up and running in Mono Studio in a few minutes on Android or Web Preview.

<Steps>
<Step title="Open or create a workspace">

Use **File → Open Folder** from the Activity Bar **Explorer** view (or the Welcome shortcuts) to pick a project directory.

- On **Android**, Mono Studio reads and writes directly inside your selected folder via the native storage bridge.
- On **Web Preview**, Mono Studio provides an IndexedDB virtual workspace for UI testing, theme development, and in-browser Web Worker language servers.

</Step>
<Step title="Edit comfortably with Mono Editor">

Tap any file in the Explorer tree to open it in a tab. Mono Studio uses **Mono Editor**, our custom canvas-rendered editor designed for touchscreen scrolling, hardware keyboard shortcuts, diagnostics underlines, multi-cursor editing, sticky headers, and side-by-side diff previews.

- Press `Ctrl+Shift+P` (or tap the command palette button in the top bar) to search any command by name.
- Press `Ctrl+S` to save, or enable Auto Save in **Settings**.

</Step>
<Step title="Install language & formatter extensions">

Open the **Extensions** view from the Activity Bar (`Ctrl+Shift+X`), browse or search for official extensions such as [PHP](/docs/mono-studio/extensions/php), [Python](/docs/mono-studio/extensions/python), [Java](/docs/mono-studio/extensions/java), [Prettier](/docs/mono-studio/extensions/prettier), or [HTML & CSS](/docs/mono-studio/extensions/html-and-live-server), and click **Install**.

You can also install `.msxt` extension packages locally from [Extension Management](/docs/mono-studio/extensions-for-users).

</Step>
<Step title="Run code or preview your site">

- Open the **Termis** integrated terminal (`Ctrl+\``) to run compilers, Node.js scripts, Composer, pip, Git CLI commands, or Alpine Linux (`proot`) tools.
- Use **Mono Browser** (for example via [Live Server](/docs/mono-studio/extensions/html-and-live-server) or [LAMP Stack](/docs/mono-studio/extensions/lamp)) to preview web apps inside IDE tabs or side-by-side splits.

</Step>
</Steps>

## Next Steps

- Learn shortcuts, panels, Git, and search in [Using the IDE](/docs/mono-studio/using-the-ide).
- Check out our [Official Extension Guides](/docs/mono-studio/extensions/).
- Want to customize icons or build your own plugin? Read [Hello World Extension](/docs/build/hello-world).
