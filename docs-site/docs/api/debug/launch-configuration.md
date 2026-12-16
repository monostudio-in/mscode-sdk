# Launch Configurations (`launch.json`)

Mono Studio reads both `.mscode/launch.json` and `.vscode/launch.json` (JSONC with comments and trailing commas). When both exist, `.mscode/launch.json` overrides `.vscode/launch.json` entries with matching `name`.

## Supported Variables

- `${workspaceFolder}`, `${workspaceFolderBasename}`
- `${file}`, `${relativeFile}`, `${relativeFileDirname}`, `${fileBasename}`, `${fileBasenameNoExtension}`, `${fileDirname}`, `${fileExtname}`
- `${lineNumber}`, `${selectedText}`, `${pathSeparator}`
- `${env:NAME}`, `${config:setting.key}`, `${command:command.id}`, `${input:inputId}`

## Dynamic Resolution

```ts
mscode.debug.registerDebugConfigurationProvider('node', {
  resolveDebugConfiguration(folder, config) {
    if (!config.program) {
      config.program = '${file}';
    }
    return config;
  },
});
```
