import React, { useMemo, useState } from 'react';

const SAMPLE_MANIFEST = `{
  "id": "acme.hello-mono",
  "name": "Hello Mono",
  "publisher": "acme",
  "version": "1.0.0",
  "description": "My first Mono Studio extension",
  "source": "./src/main.ts",
  "main": "./dist/main.js",
  "activates": ["onCommand:helloMono.greet"],
  "contributes": {
    "commands": [
      {
        "id": "helloMono.greet",
        "title": "Hello Mono: Greet",
        "category": "Hello Mono"
      }
    ]
  }
}`;

export function ManifestPlayground({ initialJson = SAMPLE_MANIFEST }: { initialJson?: string }) {
  const [text, setText] = useState(initialJson);

  const report = useMemo(() => {
    const errors: string[] = [];
    const warnings: string[] = [];
    let parsed: Record<string, any> | null = null;

    try {
      const stripped = text
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/,\s*([}\]])/g, '$1');
      parsed = JSON.parse(stripped);
    } catch (err: any) {
      return { valid: false, errors: [`JSON syntax error: ${err?.message || 'Invalid JSON'}`], warnings };
    }

    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, errors: ['Root value must be a JSON object.'], warnings };
    }

    if (!parsed.id || typeof parsed.id !== 'string') {
      errors.push('Missing required "id" string (e.g. "publisher.extension-name").');
    } else if (!/^[a-zA-Z0-9._-]+$/.test(parsed.id)) {
      errors.push('"id" should only contain letters, numbers, dots, underscores, and hyphens.');
    }

    if (!parsed.name || typeof parsed.name !== 'string') {
      errors.push('Missing required "name" string.');
    }

    if (!parsed.version || typeof parsed.version !== 'string') {
      errors.push('Missing required "version" string (e.g. "1.0.0").');
    }

    if ('activationEvents' in parsed) {
      errors.push('Use "activates" instead of "activationEvents" in Mono Studio.');
    }

    if (parsed.source && !parsed.main) {
      warnings.push('"source" is set without "main". MSCE defaults output to "./dist/main.js".');
    }

    if (
      parsed.source &&
      (!Array.isArray(parsed.activates) || parsed.activates.length === 0)
    ) {
      warnings.push('Empty or missing "activates": your extension will activate eagerly at startup.');
    }

    if (Array.isArray(parsed.activates) && !parsed.source && !parsed.main) {
      warnings.push('Pure declarative extensions (themes, icons, snippets) do not need "activates" or "main".');
    }

    return { valid: errors.length === 0, errors, warnings, parsed };
  }, [text]);

  return (
    <div className="ms-playground">
      <div className="ms-playground-head">
        <span>Interactive manifest.json checker</span>
        <button
          type="button"
          className="ms-btn-sm"
          onClick={() => setText(initialJson)}
        >
          Reset Sample
        </button>
      </div>
      <div className="ms-playground-grid">
        <textarea
          className="ms-playground-editor"
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          aria-label="Manifest JSON editor"
        />
        <div className="ms-playground-status">
          <strong>
            {report.valid ? 'Manifest looks valid' : 'Needs fixes before packaging'}
          </strong>
          {report.errors.length > 0 && (
            <ul className="ms-playground-list">
              {report.errors.map((e) => (
                <li key={e} style={{ color: 'var(--ms-doc-danger)' }}>
                  {e}
                </li>
              ))}
            </ul>
          )}
          {report.warnings.length > 0 && (
            <ul className="ms-playground-list">
              {report.warnings.map((w) => (
                <li key={w} style={{ color: 'var(--ms-doc-warning)' }}>
                  {w}
                </li>
              ))}
            </ul>
          )}
          {report.valid && report.errors.length === 0 && report.warnings.length === 0 && (
            <p style={{ marginTop: '0.6rem', color: 'var(--ms-doc-muted)' }}>
              Ready for <code>npx @monostudio/msce validate</code> and <code>npx @monostudio/msce package</code>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
