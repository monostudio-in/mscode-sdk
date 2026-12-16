# Registering a Debug Adapter

Use `mscode.debug.registerDebugAdapterDescriptorFactory` to tell Mono Studio how to connect to your DAP server.

## 1. Stdio Executable (`DebugAdapterExecutable`)

```ts
import mscode, { DebugAdapterExecutable } from '@mscode/api';

context.subscriptions.push(
  mscode.debug.registerDebugAdapterDescriptorFactory('node', {
    createDebugAdapterDescriptor(session) {
      return new DebugAdapterExecutable(
        'node',
        [`${context.extensionPath}/adapters/debug-adapter.mjs`],
        { cwd: session.workspaceFolder, execType: 'proot' },
      );
    },
  }),
);
```

## 2. Loopback TCP Server (`DebugAdapterServer`)

For security, Mono Studio enforces **loopback-only** connections (`127.0.0.1`, `localhost`, `::1`). Non-loopback hosts are rejected.

```ts
import { DebugAdapterServer } from '@mscode/api';

return new DebugAdapterServer(4711, '127.0.0.1');
```

## 3. In-Process Adapter (`DebugAdapterInlineImplementation`)

Useful for browser-native runtimes, simulators, or automated tests without spawning a subprocess.
