import React from 'react';

export function Since({
  version,
  permission,
  runtime,
}: {
  version?: string;
  permission?: string;
  runtime?: string;
}) {
  const parts: string[] = [];
  if (version) parts.push(`Since v${version}`);
  if (permission) parts.push(`Scope: ${permission}`);
  if (runtime) parts.push(`Runtime: ${runtime}`);
  if (parts.length === 0) return null;

  return (
    <div className="ms-since-row">
      {parts.map((part, idx) => (
        <React.Fragment key={part}>
          {idx > 0 && <span className="ms-since-sep" aria-hidden="true">/</span>}
          <span>{part}</span>
        </React.Fragment>
      ))}
    </div>
  );
}
