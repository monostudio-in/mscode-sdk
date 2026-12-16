# Debug Console & REPL

`mscode.debug.activeDebugConsole` writes directly to Mono Studio's **Debug Console** tab in Termis (and the Console tab of the Phone Debug Bottom Sheet on compact screens).

```ts
mscode.debug.activeDebugConsole.appendLine('Attached to Node inspector on 127.0.0.1:9229');
```

Users can type expressions at the `>` prompt while paused (evaluated via DAP `evaluate` with `context: "repl"`), inspect expandable structured objects (`variablesReference > 0`), filter output, and navigate clickable `file:line` stack links.
