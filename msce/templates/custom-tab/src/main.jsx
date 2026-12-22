/**
 * {{EXT_NAME}} — Custom Editor Tab Template (JavaScript)
 */
import { commands, window } from '@mscode/api';
import { CustomTabView } from './components/CustomTabView';

const TAB_TYPE = '{{CMD_PREFIX}}.dashboard';
const TAB_ID = 'mscode://ext/{{EXT_ID}}/dashboard';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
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

export function deactivate() {}
