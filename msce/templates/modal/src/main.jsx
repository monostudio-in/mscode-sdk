/**
 * {{EXT_NAME}} — Modal UI Extension Template (JavaScript)
 */
import * as React from 'react';
import { commands, window } from '@mscode/api';
import { SettingsModal } from './components/SettingsModal';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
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

export function deactivate() {
  // Subscriptions are disposed automatically
}
