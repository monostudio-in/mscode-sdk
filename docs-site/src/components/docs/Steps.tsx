import React from 'react';

export function Steps({ children }: { children: React.ReactNode }) {
  const items = React.Children.toArray(children);
  return (
    <div className="ms-steps">
      {items.map((child, idx) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ stepNumber?: number }>, {
              stepNumber: idx + 1,
            })
          : child
      )}
    </div>
  );
}

export function Step({
  title,
  stepNumber,
  children,
}: {
  title: string;
  stepNumber?: number;
  children: React.ReactNode;
}) {
  const label = stepNumber ? String(stepNumber).padStart(2, '0') : '01';
  return (
    <section className="ms-step-card">
      <div className="ms-step-index" aria-hidden="true">
        {label}
      </div>
      <div className="ms-step-body">
        <h3 className="ms-step-title">{title}</h3>
        {children}
      </div>
    </section>
  );
}
