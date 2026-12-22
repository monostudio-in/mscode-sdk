import { secrets, window, workspace } from '@mscode/api';

const TOKEN_KEY = 'mixApiToken';
let sharedOutput: ReturnType<typeof window.createOutputChannel> | null = null;

export function getOutputChannel() {
  if (!sharedOutput) {
    sharedOutput = window.createOutputChannel('{{EXT_NAME}}');
  }
  return sharedOutput;
}

export function logLine(message: string): void {
  const ch = getOutputChannel();
  ch.appendLine(`[${new Date().toLocaleTimeString()}] ${message}`);
}

export async function loadSavedToken(): Promise<string> {
  return (await secrets.get(TOKEN_KEY)) ?? '';
}

export async function saveToken(value: string): Promise<void> {
  const trimmed = value.trim();
  if (!trimmed) {
    await secrets.delete(TOKEN_KEY);
    logLine('Cleared saved API token.');
    return;
  }
  await secrets.store(TOKEN_KEY, trimmed);
  logLine('Saved API token to extension secrets.');
}

export function getWorkspaceSummary() {
  return {
    name: workspace.name || 'No Workspace',
    path: workspace.workspacePath || 'Open a folder to inspect files',
    env: String(workspace.getConfiguration('{{CMD_PREFIX}}.environment') || 'development'),
  };
}
