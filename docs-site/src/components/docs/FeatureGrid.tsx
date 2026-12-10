import React from 'react';
import features from '@site/src/data/features.json';

export function FeatureGrid() {
  return (
    <div className="ms-feature-grid">
      {features.map((feat) => (
        <article key={feat.id} className="ms-feature-card">
          <div className="ms-since-row" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
            <span>{feat.category}</span>
          </div>
          <h3 className="ms-feature-card-title">{feat.title}</h3>
          <p className="ms-feature-card-desc">{feat.summary}</p>
        </article>
      ))}
    </div>
  );
}
