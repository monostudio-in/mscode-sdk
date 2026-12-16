# Debug API Overview (`mscode.debug`)

Mono Studio implements a full **Debug Adapter Protocol (DAP)** client and workbench, allowing any language extension to provide interactive debugging across Android phones, tablets, and desktop browsers.

## Required Permission

Declare `"debug"` in your extension's `manifest.json`:

```json
{
  "permissions": ["debug"],
  "activates": ["onDebug:my-lang", "onDebugResolve:my-lang"],
  "contributes": {
    "debuggers": [
      {
        "type": "my-lang",
        "label": "My Language Debugger",
        "languages": ["mylang"]
      }
    ],
    "breakpoints": [
      { "language": "mylang" }
    ]
  }
}
```

## Core Capabilities

- **Descriptor Factories** (`registerDebugAdapterDescriptorFactory`): launch stdio executables, connect to loopback TCP (`127.0.0.1`) adapters, or run in-process `DebugAdapterInlineImplementation`.
- **Configuration Providers** (`registerDebugConfigurationProvider`): generate starter `launch.json` configs and resolve dynamic launch attributes.
- **Protocol Trackers** (`registerDebugAdapterTrackerFactory`): observe or log DAP traffic.
- **Session Control** (`startDebugging`, `stopDebugging`, `activeDebugSession`, `activeDebugConsole`).
