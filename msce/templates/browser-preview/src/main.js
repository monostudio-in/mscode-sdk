/**
 * {{EXT_NAME}} — Mono Browser Live Preview Template (JavaScript)
 */
import { commands, window } from '@mscode/api';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
  const widgetDisposer = window.browser.registerHomeWidget({
    id: '{{CMD_PREFIX}}.homeShortcut',
    label: '{{EXT_NAME}}',
    description: 'Open quick preview inside Mono Browser',
    icon: 'globe',
    command: '{{CMD_PREFIX}}.openPreview',
  });

  const openCmd = commands.registerCommand('{{CMD_PREFIX}}.openPreview', async () => {
    const url = await window.showInputBox({
      placeHolder: 'Enter URL (e.g. http://localhost:3000)',
    });
    const targetUrl = (url && url.trim()) || 'https://monostudio-code.vercel.app';

    try {
      const handle = await window.browser.open({
        url: targetUrl,
        title: '{{EXT_NAME}} Preview',
        location: 'tab',
        reuse: 'sameExtension',
      });
      handle.onDidLoad((loadedUrl) => {
        window.toast.success(`Loaded ${loadedUrl}`);
      });
    } catch {
      window.toast.error('Failed to open preview URL.');
    }
  });

  context.subscriptions.push(widgetDisposer, openCmd);
}

export function deactivate() {}
