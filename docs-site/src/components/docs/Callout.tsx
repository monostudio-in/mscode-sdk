import React from 'react';

type CalloutType = 'info' | 'tip' | 'warning' | 'danger';

const DEFAULT_TITLES: Record<CalloutType, string> = {
  info: 'Note',
  tip: 'Tip',
  warning: 'Heads up',
  danger: 'Important constraint',
};

export function Callout({
  type = 'info',
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className={`ms-callout ms-callout--${type}`} role="note">
      <div className="ms-callout-head">{title || DEFAULT_TITLES[type]}</div>
      <div className="ms-callout-body">{children}</div>
    </aside>
  );
}
