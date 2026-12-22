/**
 * {{EXT_NAME}} — Tasks & Dual Terminal Template (JavaScript)
 */
import { commands, terminalSwitch, window } from '@mscode/api';

/** @param {import('@mscode/api').ExtensionContext} context */
export function activate(context) {
  const output = window.createOutputChannel('{{EXT_NAME}}');

  const runCmd = commands.registerCommand('{{CMD_PREFIX}}.runCommand', async () => {
    const command = await window.showInputBox({
      placeHolder: 'Enter command to run (e.g. uname -a)',
    });
    if (!command || !command.trim()) return;

    const backendChoice = await window.showQuickPick(
      [
        { id: 'native', label: 'Android Native Terminal', leftIcon: 'device-mobile' },
        { id: 'proot', label: 'Alpine Linux (proot)', leftIcon: 'terminal-linux' },
      ],
      { placeHolder: 'Select terminal backend…' },
    );
    if (!backendChoice) return;

    output.show();
    output.appendLine(`> [${backendChoice.id}] ${command.trim()}`);

    try {
      const result = await terminalSwitch.run(command.trim(), {
        preferred: backendChoice.id === 'proot' ? 'proot' : 'native',
        onData: (chunk) => output.append(chunk),
      });
      output.appendLine(`\n[Done] exitCode=${result.exitCode} (backend: ${result.backend})`);
      window.toast.success(`Finished (exit ${result.exitCode})`);
    } catch (err) {
      output.appendLine(`\n[Error] ${String(err)}`);
      window.toast.error('Command failed. Check Output channel.');
    }
  });

  context.subscriptions.push(output, runCmd);
}

export function deactivate() {}
