/**
 * {{EXT_NAME}} — Custom Editor Tab Template (TypeScript)
 */
import { commands, window, ExtensionContext } from '@mscode/api';
import { CustomTabView } from './components/CustomTabView';

const TAB_TYPE = '{{CMD_PREFIX}}.dashboard';
const TAB_ID = 'mscode://ext/{{EXT_ID}}/dashboard';

export function activate(context: ExtensionContext): void {
  const tabDisposer = window.registerCustomTab(TAB_TYPE, CustomTabView);

  const openCmd = commands.registerCommand('{{CMD_PREFIX}}.openTab', () => {
    window.openTab({
      id: TAB_ID,
      type: TAB_TYPE,
      title: '{{EXT_NAME}}',
      icon: 'window',
      showQuickBar: false,
      showBreadcrumb: false,
    });
  });

  context.subscriptions.push(tabDisposer, openCmd);
}

export function deactivate(): void {}
