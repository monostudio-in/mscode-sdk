import mscode, { type ExtensionContext, type TextEdit } from '@mscode/api';

function formatSource(text: string, trimTrailing: boolean): string {
  const lines = text.split('\n').map((line) => (trimTrailing ? line.replace(/[ \t]+$/g, '') : line));
  const joined = lines.join('\n');
  return joined.endsWith('\n') ? joined : `${joined}\n`;
}

export function activate(context: ExtensionContext): void {
  const selector = ['javascript', 'typescript', 'json'];

  const statusItem = mscode.window.statusBar.registerItem({
    id: '{{CMD_PREFIX}}.status',
    text: '{{EXT_NAME}}',
    tooltip: 'Active formatter: {{EXT_NAME}}',
    alignment: 'right',
    priority: 100,
  });

  const provider = mscode.languages.registerDocumentFormattingEditProvider(selector, {
    provideDocumentFormattingEdits(model) {
      const cfg = mscode.workspace.getConfiguration('{{CMD_PREFIX}}');
      const trimTrailing = cfg.get<boolean>('trimTrailingWhitespace', true);
      const original = model.getValue();
      const formatted = formatSource(original, trimTrailing);
      if (formatted === original) return [];

      const lineCount = model.getLineCount();
      const lastLineLength = model.getLineMaxColumn(lineCount);
      const edit: TextEdit = {
        range: {
          startLineNumber: 1,
          startColumn: 1,
          endLineNumber: lineCount,
          endColumn: lastLineLength,
        },
        text: formatted,
      };
      return [edit];
    },
  });

  const cmd = mscode.commands.registerCommand('{{CMD_PREFIX}}.formatDocument', async () => {
    await mscode.commands.executeCommand('editor.action.formatDocument');
  });

  context.subscriptions.push(statusItem, provider, cmd);
}

export function deactivate(): void {
  // Subscriptions are automatically disposed by Mono Studio
}
