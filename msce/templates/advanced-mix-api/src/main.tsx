/**
 * {{EXT_NAME}} — Advanced Mix API Template (TypeScript)
 *
 * Modular architecture:
 *   src/main.tsx                  — wires commands, sidebar, status bar, and custom tab
 *   src/services/appService.ts    — wraps workspace, secrets, and output channel
 *   src/components/ControlPanel   — sidebar UI (Select, InputBox, Button, Collapsible)
 *   src/components/ConfigModal    — modal form saved with mscode.secrets
 *   src/components/SummaryTab     — custom editor tab with RichText & Mono Browser
 */
import * as React from 'react';
import { commands, window, ExtensionContext } from '@mscode/api';
import { ControlPanel } from './components/ControlPanel';
import { SummaryTab } from './components/SummaryTab';
import { getOutputChannel, logLine } from './services/appService';

const TAB_TYPE = '{{CMD_PREFIX}}.summary';
const TAB_ID = 'mscode://ext/{{EXT_ID}}/summary';

export function activate(context: ExtensionContext): void {
  const cPrefix = '{{CMD_PREFIX}}';
  const activityBarId = `${cPrefix}-panel`;
  const output = getOutputChannel();

  const statusItem = window.statusBar.registerItem({
    id: `${cPrefix}.envStatus`,
    alignment: 'right',
    priority: 90,
    icon: 'sparkle',
    label: 'DEV',
    tooltip: '{{EXT_NAME}} — Click to open Summary tab',
    onClick: () => void commands.executeCommand(`${cPrefix}.openSummary`),
  });

  const openSummary = () => {
    window.openTab({
      id: TAB_ID,
      type: TAB_TYPE,
      title: '{{EXT_NAME}} Summary',
      icon: 'window',
      showQuickBar: false,
      showBreadcrumb: false,
    });
  };

  const tabDisposer = window.registerCustomTab(TAB_TYPE, SummaryTab);

  const sectionDisposer = window.sidebar.addSection(activityBarId, {
    id: `${cPrefix}.controlSection`,
    title: 'Control Center',
    defaultExpanded: true,
    fillHeight: true,
    content: () => (
      <ControlPanel
        onOpenSummary={openSummary}
        onEnvChange={(env) => statusItem.update({ label: env.slice(0, 4).toUpperCase() })}
      />
    ),
  });

  const focusCmd = commands.registerCommand(`${cPrefix}.focusPanel`, () => {
    window.sidebar.focusPanel(activityBarId);
    window.sidebar.setState('expanded');
  });

  const summaryCmd = commands.registerCommand(`${cPrefix}.openSummary`, openSummary);

  logLine('Extension activated.');
  context.subscriptions.push(output, statusItem, tabDisposer, sectionDisposer, focusCmd, summaryCmd);
}

export function deactivate(): void {}
