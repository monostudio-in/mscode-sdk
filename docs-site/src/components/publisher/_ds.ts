// src/components/publisher/_ds.ts
// ─── Mono Studio Dashboard Design System ─────────────────────────────────────

export const DS = {
  // Surface
  bg:           'var(--ds-bg)',
  surface:      'var(--ds-surface)',
  surface2:     'var(--ds-surface2)',
  surface3:     'var(--ds-surface3)',

  // Borders
  border:       'var(--ds-border)',
  borderBright: 'var(--ds-border-bright)',
  borderHover:  'var(--ds-border-hover)',

  // Text
  textStrong:   'var(--ds-text-strong)',
  text:         'var(--ds-text)',
  textMuted:    'var(--ds-text-muted)',
  textFaint:    'var(--ds-text-faint)',

  // Accent (electric violet)
  accent:       'var(--ds-accent)',
  accentHover:  'var(--ds-accent-hover)',
  accentDim:    'var(--ds-accent-dim)',
  accentGlow:   'var(--ds-accent-glow)',
  accentBorder: 'var(--ds-accent-border)',

  // Semantic
  success:       'var(--ds-success)',
  successDim:    'var(--ds-success-dim)',
  successBorder: 'var(--ds-success-border)',
  danger:        'var(--ds-danger)',
  dangerDim:     'var(--ds-danger-dim)',
  dangerBorder:  'var(--ds-danger-border)',
  warning:       'var(--ds-warning)',
  warningDim:    'var(--ds-warning-dim)',
  warningBorder: 'var(--ds-warning-border)',

  // Publish stage terminal box
  stageBg:      'var(--ds-stage-bg)',
  stageBorder:  'var(--ds-stage-border)',

  // Typography
  fontMono: `'JetBrains Mono', ui-monospace, monospace`,
  fontSans: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,

  // Radii
  radius:  '4px',
  radius2: '8px',
  radius3: '12px',

  // Shadows
  shadow:       'var(--ds-shadow)',
  shadow2:      'var(--ds-shadow2)',
  shadowAccent: 'var(--ds-shadow-accent)',
};

// ─── Global style injection (call once in page-level component) ───────────────
export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  :root {
    --ds-bg: #f8fafc;
    --ds-surface: #ffffff;
    --ds-surface2: #f1f5f9;
    --ds-surface3: #e2e8f0;

    --ds-border: #e2e8f0;
    --ds-border-bright: #cbd5e1;
    --ds-border-hover: #94a3b8;

    --ds-text-strong: #0f172a;
    --ds-text: #1e293b;
    --ds-text-muted: #475569;
    --ds-text-faint: #64748b;

    --ds-accent: #5b4df5;
    --ds-accent-hover: #493ae0;
    --ds-accent-dim: rgba(91, 77, 245, 0.10);
    --ds-accent-glow: rgba(91, 77, 245, 0.18);
    --ds-accent-border: rgba(91, 77, 245, 0.32);

    --ds-success: #059669;
    --ds-success-dim: rgba(5, 150, 105, 0.10);
    --ds-success-border: rgba(5, 150, 105, 0.30);
    --ds-danger: #dc2626;
    --ds-danger-dim: rgba(220, 38, 38, 0.08);
    --ds-danger-border: rgba(220, 38, 38, 0.30);
    --ds-warning: #d97706;
    --ds-warning-dim: rgba(217, 119, 6, 0.10);
    --ds-warning-border: rgba(217, 119, 6, 0.38);

    --ds-stage-bg: #f1f5f9;
    --ds-stage-border: #1e293b;

    --ds-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
    --ds-shadow2: 0 4px 16px rgba(15, 23, 42, 0.10);
    --ds-shadow-accent: 0 6px 24px rgba(91, 77, 245, 0.14);
  }

  html[data-theme='dark'] {
    --ds-bg: #07070e;
    --ds-surface: #0d0d18;
    --ds-surface2: #12121f;
    --ds-surface3: #18182a;

    --ds-border: #1c1c30;
    --ds-border-bright: #28284a;
    --ds-border-hover: #3a3a6a;

    --ds-text-strong: #ffffff;
    --ds-text: #ddddf0;
    --ds-text-muted: #8b8bb8;
    --ds-text-faint: #52527a;

    --ds-accent: #7c6dff;
    --ds-accent-hover: #8f82ff;
    --ds-accent-dim: rgba(124, 109, 255, 0.12);
    --ds-accent-glow: rgba(124, 109, 255, 0.25);
    --ds-accent-border: rgba(124, 109, 255, 0.38);

    --ds-success: #1fd4a8;
    --ds-success-dim: rgba(31, 212, 168, 0.10);
    --ds-success-border: rgba(31, 212, 168, 0.30);
    --ds-danger: #f04560;
    --ds-danger-dim: rgba(240, 69, 96, 0.12);
    --ds-danger-border: rgba(240, 69, 96, 0.35);
    --ds-warning: #f5a623;
    --ds-warning-dim: rgba(245, 166, 35, 0.10);
    --ds-warning-border: rgba(245, 166, 35, 0.42);

    --ds-stage-bg: #0a0b12;
    --ds-stage-border: #252a38;

    --ds-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
    --ds-shadow2: 0 4px 16px rgba(0, 0, 0, 0.6);
    --ds-shadow-accent: 0 0 24px rgba(124, 109, 255, 0.2);
  }

  .ds-page {
    background: ${DS.bg};
    min-height: 100vh;
    color: ${DS.text};
    font-family: ${DS.fontSans};
  }

  .ds-page * {
    box-sizing: border-box;
  }

  .ds-hover-row:hover {
    background: ${DS.surface3} !important;
    border-color: ${DS.borderHover} !important;
  }

  .ds-card-hover {
    transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
  }

  .ds-card-hover:hover {
    border-color: ${DS.accent} !important;
    transform: translateY(-2px);
    box-shadow: ${DS.shadowAccent};
  }

  .ds-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: ${DS.radius};
    font-size: 13px;
    font-weight: 600;
    font-family: ${DS.fontSans};
    cursor: pointer;
    border: 1px solid transparent;
    transition: all 0.15s ease;
    white-space: nowrap;
    text-decoration: none;
  }

  .ds-btn-primary {
    background: ${DS.accent};
    color: #fff;
    border-color: ${DS.accent};
  }

  .ds-btn-primary:hover {
    background: ${DS.accentHover};
    color: #fff;
    text-decoration: none;
  }

  .ds-btn-ghost {
    background: transparent;
    color: ${DS.textMuted};
    border-color: ${DS.border};
  }

  .ds-btn-ghost:hover {
    background: ${DS.surface3};
    color: ${DS.text};
    border-color: ${DS.borderBright};
    text-decoration: none;
  }

  .ds-btn-danger {
    background: ${DS.dangerDim};
    color: ${DS.danger};
    border-color: ${DS.dangerBorder};
  }

  .ds-btn-danger:hover {
    background: ${DS.danger};
    color: #fff;
    text-decoration: none;
  }

  .ds-input {
    background: ${DS.surface};
    border: 1px solid ${DS.border};
    color: ${DS.text};
    padding: 9px 12px;
    border-radius: ${DS.radius};
    font-family: ${DS.fontSans};
    font-size: 13px;
    width: 100%;
    outline: none;
    transition: border-color 0.15s ease;
  }

  .ds-input:focus {
    border-color: ${DS.accent};
  }

  .ds-input::placeholder {
    color: ${DS.textFaint};
  }

  .ds-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${DS.textMuted};
    margin-bottom: 6px;
  }

  .ds-tag {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 3px;
    font-size: 11px;
    font-weight: 600;
    font-family: ${DS.fontMono};
    background: ${DS.surface3};
    color: ${DS.textMuted};
    border: 1px solid ${DS.border};
  }

  .ds-tag-accent {
    background: ${DS.accentDim};
    color: ${DS.accent};
    border-color: ${DS.accentBorder};
  }

  .ds-tag-success {
    background: ${DS.successDim};
    color: ${DS.success};
    border-color: ${DS.successBorder};
  }

  .ds-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }

  .ds-scan-line {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(255,255,255,0.012) 2px,
      rgba(255,255,255,0.012) 4px
    );
    pointer-events: none;
    border-radius: inherit;
  }

  @keyframes ds-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  @keyframes ds-blink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0; }
  }

  @keyframes ds-fade-in {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes ds-slide-in {
    from { opacity: 0; transform: translateX(20px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .ds-animate-in {
    animation: ds-fade-in 0.3s ease forwards;
  }

  .ds-slide-in {
    animation: ds-slide-in 0.25s ease forwards;
  }

  .ds-type-cursor {
    display: inline-block;
    margin-left: 2px;
    animation: ds-blink 0.9s steps(1, end) infinite;
    user-select: none;
  }

  /* ── SaaS Publisher Console Layout & Responsive Grids ── */
  .ms-pub-shell {
    display: grid;
    grid-template-columns: 248px minmax(0, 1fr);
    min-height: calc(100vh - 60px);
    background: ${DS.bg};
  }

  .ms-pub-sidebar {
    background: ${DS.surface};
    border-right: 1px solid ${DS.border};
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 24px;
  }

  .ms-pub-nav-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .ms-pub-nav-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    border-radius: ${DS.radius2};
    border: 1px solid transparent;
    background: transparent;
    color: ${DS.textMuted};
    font-family: ${DS.fontSans};
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    text-align: left;
    transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
  }

  .ms-pub-nav-btn:hover {
    background: ${DS.surface2};
    color: ${DS.text};
  }

  .ms-pub-nav-btn.is-active {
    background: ${DS.accentDim};
    color: ${DS.textStrong};
    border-color: ${DS.accentBorder};
  }

  .ms-pub-main {
    min-width: 0;
    padding: 28px 32px 64px;
    max-width: 1220px;
    width: 100%;
  }

  .ms-kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
  }

  .ms-table-row {
    transition: background 0.12s ease;
  }

  .ms-table-row:hover {
    background: ${DS.surface2};
  }

  .ms-preview-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
  }

  .ms-md-body h1,
  .ms-md-body h2,
  .ms-md-body h3,
  .ms-md-body h4 {
    color: ${DS.textStrong};
    margin-top: 1.25em;
    margin-bottom: 0.5em;
    line-height: 1.3;
  }

  .ms-md-body h1:first-child,
  .ms-md-body h2:first-child,
  .ms-md-body h3:first-child {
    margin-top: 0;
  }

  .ms-md-body p,
  .ms-md-body ul,
  .ms-md-body ol {
    margin-top: 0;
    margin-bottom: 0.9em;
    color: ${DS.text};
  }

  .ms-md-body a {
    color: ${DS.accent};
  }

  .ms-md-body code {
    font-family: ${DS.fontMono};
    font-size: 0.88em;
    background: ${DS.bg};
    border: 1px solid ${DS.border};
    border-radius: 4px;
    padding: 1px 5px;
  }

  .ms-md-body pre {
    background: ${DS.bg};
    border: 1px solid ${DS.border};
    border-radius: ${DS.radius2};
    padding: 14px 16px;
    overflow-x: auto;
    margin-bottom: 1em;
  }

  .ms-md-body pre code {
    border: none;
    background: transparent;
    padding: 0;
  }

  .ms-md-body blockquote {
    margin: 0 0 1em;
    padding: 8px 14px;
    border-left: 2px solid ${DS.borderBright};
    color: ${DS.textMuted};
    background: ${DS.surface2};
  }

  .ms-md-body table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 1em;
    font-size: 13px;
  }

  .ms-md-body th,
  .ms-md-body td {
    border: 1px solid ${DS.border};
    padding: 8px 10px;
    text-align: left;
  }

  .ms-md-body img {
    max-width: 100%;
    height: auto;
    vertical-align: middle;
    border-radius: 6px;
  }

  .ms-md-body p img {
    display: inline-block;
  }

  .ms-md-body [align='center'] {
    text-align: center;
  }

  .ms-md-body [align='right'] {
    text-align: right;
  }

  .ms-md-body [align='left'] {
    text-align: left;
  }

  .ms-md-body hr {
    border: none;
    border-top: 1px solid ${DS.border};
    margin: 1.4em 0;
  }

  .ms-md-body details {
    border: 1px solid ${DS.border};
    border-radius: ${DS.radius2};
    padding: 10px 14px;
    margin-bottom: 1em;
    background: ${DS.bg};
  }

  .ms-md-body summary {
    cursor: pointer;
    font-weight: 600;
    color: ${DS.textStrong};
  }

  @media (max-width: 1024px) {
    .ms-kpi-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .ms-pub-shell {
      grid-template-columns: 1fr;
    }
    .ms-pub-sidebar {
      border-right: none;
      border-bottom: 1px solid ${DS.border};
      padding: 16px;
      gap: 14px;
    }
    .ms-pub-nav-list {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 8px;
    }
    .ms-pub-nav-btn {
      width: auto;
    }
    .ms-pub-sidebar-footer {
      display: none !important;
    }
    .ms-pub-main {
      padding: 20px 16px 48px;
    }
  }

  @media (max-width: 900px) {
    .ms-preview-grid {
      grid-template-columns: 1fr !important;
    }
    .ms-preview-grid > div {
      border-right: none !important;
      border-bottom: 1px solid ${DS.border};
    }
    .ms-keygen-grid,
    .ms-override-grid {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 540px) {
    .ms-kpi-grid {
      grid-template-columns: 1fr;
    }
  }
`;