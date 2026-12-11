import mscode, { type ExtensionContext } from '@mscode/api';

export function activate(context: ExtensionContext): void {
  const output = mscode.window.createOutputChannel('{{EXT_NAME}} LSP');

  const clientDisposable = mscode.lsp.registerLanguageServer({
    id: '{{EXT_ID}}',
    name: '{{EXT_NAME}}',
    languages: ['python'],
    command: 'pylsp',
    args: [],
  });

  const restartCmd = mscode.commands.registerCommand('{{CMD_PREFIX}}.restartServer', async () => {
    output.appendLine('[LSP] Restarting language server...');
    await mscode.lsp.restartServer('{{EXT_ID}}');
    mscode.window.showInformationMessage('{{EXT_NAME}} language server restarted.');
  });

  context.subscriptions.push(output, clientDisposable, restartCmd);
}

export function deactivate(): void {
  // Handled via subscriptions
}
