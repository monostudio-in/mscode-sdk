/**
 * {{EXT_NAME}} — Secrets & Settings Template (JavaScript)
 */
import { commands, secrets, window, workspace } from '@mscode/api';

const TOKEN_KEY = 'apiToken';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
  const secretWatcher = secrets.onDidChange((e) => {
    if (e.key === TOKEN_KEY) {
      window.toast.info('Secret token updated.');
    }
  });

  const manageCmd = commands.registerCommand('{{CMD_PREFIX}}.manageToken', async () => {
    const existing = await secrets.get(TOKEN_KEY);
    const baseUrl = workspace.getConfiguration('{{CMD_PREFIX}}.apiBaseUrl') || 'https://api.example.com';

    const action = await window.showQuickPick(
      [
        { id: 'save', label: 'Save / Replace Token', description: `Endpoint: ${baseUrl}`, leftIcon: 'key' },
        { id: 'check', label: 'Check Status', description: existing ? 'Token is saved' : 'Not set', leftIcon: 'info' },
        { id: 'delete', label: 'Delete Token', description: 'Remove stored secret', leftIcon: 'trash' },
      ],
      { placeHolder: 'Manage API token…' },
    );
    if (!action) return;

    if (action.id === 'save') {
      const value = await window.showInputBox({ placeHolder: 'Paste your API token…' });
      if (value && value.trim()) {
        await secrets.store(TOKEN_KEY, value.trim());
        window.toast.success('Token saved to extension secrets.');
      }
    } else if (action.id === 'check') {
      window.toast.info(existing ? 'A token is currently stored.' : 'No token stored yet.');
    } else if (action.id === 'delete') {
      await secrets.delete(TOKEN_KEY);
      window.toast.info('Token removed.');
    }
  });

  context.subscriptions.push(secretWatcher, manageCmd);
}

export function deactivate() {}
