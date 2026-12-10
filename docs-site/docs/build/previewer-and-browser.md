---
title: Previewer & Mono Browser Integration
sidebar_label: Previewer & Browser
---

<Since version="2.0" module="mscode.window.browser" />

**Mono Browser** is Mono Studio's built-in preview engine. Extensions like **Live Server**, **PHP**, and **LAMP Stack** use `mscode.window.browser` to open live websites, PHP pages, Adminer/phpMyAdmin dashboards, or custom dev servers right inside IDE tabs or split panes.

## Opening a URL Inside Mono Browser

<ApiExample title="Opening a tab or split-pane preview" code={`import * as mscode from '@mscode/api';

export async function openLocalPreview(port = 8000) {
  const handle = await mscode.window.browser.open({
    url: \`http://127.0.0.1:\${port}\`,
    title: 'Local PHP Server',
    location: 'split', // 'tab' | 'split' | 'split-right' | 'split-bottom' | 'overlay' | 'external'
    deviceMode: 'mobile',
    zoom: 1,
    focus: true,
  });

  // Reload later when files change:
  // handle.reload();
}`} />

## Controlling Existing Browser Tabs

From any extension holding a `BrowserHandle` or inspecting open tabs:

- `handle.navigate(url)` — Navigate the preview tab to a new URL.
- `handle.reload()` — Refresh the preview frame.
- `handle.focus()` / `handle.close()` — Focus or close that browser tab.
- `handle.onDidNavigate` / `handle.onDidLoad` / `handle.onConsole` — Subscribe to live navigation and page console events.
- `mscode.window.browser.get(id)` / `mscode.window.browser.list()` — Inspect open browser tabs.
- `mscode.window.browser.registerFileServerProvider(provider)` — Map local files directly to local preview server URLs automatically.

Read every option and event on the [Mono Browser API Reference](/docs/api/window/browser).
