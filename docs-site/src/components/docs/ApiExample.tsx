import React from 'react';
import CodeBlock from '@theme/CodeBlock';

export function ApiExample({
  title,
  language = 'typescript',
  code,
}: {
  title: string;
  language?: string;
  code: string;
}) {
  return (
    <div className="ms-api-example">
      <div className="ms-api-example-head">
        <span>{title}</span>
      </div>
      <CodeBlock language={language}>{code.trim()}</CodeBlock>
    </div>
  );
}
