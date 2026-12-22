/**
 * {{EXT_NAME}} — Status Bar & Quick Pick Template (JavaScript)
 */
import { commands, window } from '@mscode/api';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
  const cPrefix = '{{CMD_PREFIX}}';
  let currentMode = 'Ready';

  const statusItem = window.statusBar.registerItem({
    id: `${cPrefix}.status`,
    alignment: 'right',
    priority: 100,
    icon: 'zap',
    label: currentMode,
    tooltip: 'Click to open {{EXT_NAME}} menu',
    onClick: () => {
      void commands.executeCommand(`${cPrefix}.openMenu`);
    },
  });

  const openMenuCmd = commands.registerCommand(`${cPrefix}.openMenu`, async () => {
    const choice = await window.showQuickPick(
      [
        { id: 'ready', label: 'Set Ready', description: 'Normal idle state', leftIcon: 'check' },
        { id: 'busy', label: 'Set Working', description: 'Shows spinning status icon', leftIcon: 'sync' },
        { id: 'note', label: 'Custom Label…', description: 'Type your own status text', leftIcon: 'edit' },
      ],
      { placeHolder: 'Update status bar item…' },
    );

    if (!choice) return;

    if (choice.id === 'ready') {
      currentMode = 'Ready';
      statusItem.update({ label: currentMode, icon: 'check', spin: false });
      window.toast.success('Status set to Ready.');
    } else if (choice.id === 'busy') {
      currentMode = 'Working...';
      statusItem.update({ label: currentMode, icon: 'sync', spin: true });
      window.toast.info('Status set to Working.');
    } else if (choice.id === 'note') {
      const text = await window.showInputBox({ placeHolder: 'Enter custom status text…' });
      if (text && text.trim()) {
        currentMode = text.trim();
        statusItem.update({ label: currentMode, icon: 'comment', spin: false });
      }
    }
  });

  context.subscriptions.push(statusItem, openMenuCmd);
}

export function deactivate() {}
