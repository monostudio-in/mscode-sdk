---
title: Build a Code Formatter Extension
sidebar_label: Formatter Extension
---

Register document and range formatting providers integrated with Mono Studio's **Format Document** action (`Shift+Alt+F` / Editor context menu).

<Steps>
<Step title="Declare language activation in manifest.json">

Activate only when relevant languages open (or on format commands) to keep IDE startup instant:

```json
{
  "id": "acme.tidy-formatter",
  "name": "Acme Tidy Formatter",
  "version": "1.0.0",
  "main": "./out/extension.js",
  "source": "./src/extension.ts",
  "activates": ["onLanguage:json", "onLanguage:markdown"]
}
```

</Step>
<Step title="Register DocumentFormattingEditProvider">

<ApiExample title="Registering a document formatter via mscode.languages" code={`import * as mscode from '@mscode/api';

export function activate(context: mscode.ExtensionContext) {
  const provider = mscode.languages.registerDocumentFormattingEditProvider(
    ['json', 'markdown'],
    {
      async provideDocumentFormattingEdits(document) {
        const text = document.getText();
        const formatted = text
          .split('\n')
          .map((line) => line.trimEnd())
          .join('\n');

        return [
          {
            range: {
              startLineNumber: 1,
              startColumn: 1,
              endLineNumber: document.lineCount + 1,
              endColumn: 1,
            },
            text: formatted,
          },
        ];
      },
    }
  );

  context.subscriptions.push(provider);
}`} />

</Step>
</Steps>

For partial selection formatting, use `mscode.languages.registerDocumentRangeFormattingEditProvider()`. See [Languages API](/docs/api/languages).
