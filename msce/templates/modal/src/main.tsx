/**
 * {{EXT_NAME}} — Modal UI Extension Template (TypeScript)
 */
import * as React from 'react';
import { commands, window, ExtensionContext } from '@mscode/api';
import { SettingsModal } from './components/SettingsModal';

export function activate(context: ExtensionContext): void {
  const cPrefix = '{{CMD_PREFIX}}';
  const activityBarId = `${cPrefix}-sidebar-panel`;

  const sectionDisposer = window.sidebar.addSection(activityBarId, {
    id: `${cPrefix}.settingsSection`,
    title: 'Extension Control Panel',
    defaultExpanded: true,
    fillHeight: true,
    content: () => <SettingsModal />,
  });

  const focusCmd = commands.registerCommand(`${cPrefix}.focusPanel`, () => {
    window.sidebar.focusPanel(activityBarId);
    window.sidebar.setState('expanded');
  });

  context.subscriptions.push(sectionDisposer, focusCmd);
}

export function deactivate(): void {
  // Subscriptions are disposed automatically
}
