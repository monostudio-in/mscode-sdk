import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { DS } from './_ds';

export interface ExtensionPreviewData {
  id: string;
  name: string;
  publisher: string;
  publisherDisplayName?: string;
  version: string;
  category?: string;
  description?: string;
  downloads?: number;
  rating?: number;
  zipSize?: string;
  icon?: string;
  readme?: string;
  changelog?: string;
  license?: string;
  activates?: string[];
  tags?: string[];
  contributes?: Record<string, any>;
  fileCount?: number;
  filesPreview?: string[];
  updatedAt?: string;
  isVerified?: boolean;
}

type PreviewTab = 'description' | 'changelog' | 'license' | 'contributions';

export function countContributions(contributes?: Record<string, any>): number {
  if (!contributes || typeof contributes !== 'object') return 0;
  let total = 0;
  for (const val of Object.values(contributes)) {
    if (Array.isArray(val)) total += val.length;
    else if (val && typeof val === 'object') total += Object.keys(val).length;
    else if (val) total += 1;
  }
  return total;
}

export const ExtensionPreviewPane: React.FC<{
  data: ExtensionPreviewData;
  actionSlot?: React.ReactNode;
}> = ({ data, actionSlot }) => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('description');
  const [showRawManifest, setShowRawManifest] = useState(false);

  const hasChangelog = Boolean(data.changelog && data.changelog.trim().length > 0);
  const hasLicense = Boolean(data.license && data.license.trim().length > 0);
  const contribCount = countContributions(data.contributes);

  const markdownStyle: React.CSSProperties = {
    fontSize: '14px',
    lineHeight: 1.7,
    color: DS.text,
  };

  const tabs: Array<{ id: PreviewTab; label: string; count?: number; muted?: boolean }> = [
    { id: 'description', label: 'Description' },
    { id: 'changelog', label: 'Changelog', muted: !hasChangelog },
    { id: 'license', label: 'License', muted: !hasLicense },
    { id: 'contributions', label: 'Contributions', count: contribCount },
  ];

  const contributes = data.contributes || {};
  const languages = Array.isArray(contributes.languages) ? contributes.languages : [];
  const commands = Array.isArray(contributes.commands) ? contributes.commands : [];
  const themes = Array.isArray(contributes.themes) ? contributes.themes : [];
  const iconThemes = Array.isArray(contributes.iconThemes) ? contributes.iconThemes : [];
  const productIconThemes = Array.isArray(contributes.productIconThemes) ? contributes.productIconThemes : [];
  const snippets = Array.isArray(contributes.snippets) ? contributes.snippets : [];
  const keybindings = Array.isArray(contributes.keybindings) ? contributes.keybindings : [];
  const configEntries =
    contributes.configuration && typeof contributes.configuration === 'object' && !Array.isArray(contributes.configuration)
      ? Object.entries(contributes.configuration)
      : [];

  return (
    <div
      style={{
        background: DS.surface,
        border: `1px solid ${DS.border}`,
        borderRadius: DS.radius3,
        overflow: 'hidden',
      }}
    >
      {/* ── Header Banner ── */}
      <div
        style={{
          padding: '24px 28px',
          borderBottom: `1px solid ${DS.border}`,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '20px',
          background: DS.surface2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '18px', minWidth: 0, flex: '1 1 360px' }}>
          {data.icon ? (
            <img
              src={data.icon}
              alt={data.name}
              referrerPolicy="no-referrer"
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '12px',
                objectFit: 'cover',
                border: `1px solid ${DS.borderBright}`,
                background: DS.surface3,
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '12px',
                background: DS.surface3,
                border: `1px solid ${DS.borderBright}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 800,
                color: DS.accent,
                flexShrink: 0,
              }}
            >
              {(data.name || data.id || 'M').charAt(0).toUpperCase()}
            </div>
          )}

          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#fff', lineHeight: 1.25 }}>
                {data.name}
              </h2>
              {data.isVerified && (
                <span style={{ fontSize: '12px', fontWeight: 600, color: DS.success }}>
                  Verified
                </span>
              )}
            </div>

            <div
              style={{
                fontFamily: DS.fontMono,
                fontSize: '12px',
                color: DS.textMuted,
                marginBottom: '10px',
                fontVariantNumeric: 'tabular-nums',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              <span>{data.id}</span>
              <span aria-hidden="true">/</span>
              <span>v{data.version}</span>
              <span aria-hidden="true">/</span>
              <span>{data.publisherDisplayName || data.publisher}</span>
              {data.category && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{data.category}</span>
                </>
              )}
              {data.zipSize && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{data.zipSize}</span>
                </>
              )}
              {typeof data.downloads === 'number' && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>{data.downloads.toLocaleString()} downloads</span>
                </>
              )}
            </div>

            <p style={{ margin: 0, fontSize: '13px', color: DS.text, lineHeight: 1.55 }}>
              {data.description || 'No short summary provided in manifest.json.'}
            </p>
          </div>
        </div>

        {actionSlot ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            {actionSlot}
          </div>
        ) : null}
      </div>

      {/* ── Navigation Tabs: Description | Changelog | License | Contributions ── */}
      <div
        role="tablist"
        aria-label="Extension details tabs"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '0 24px',
          borderBottom: `1px solid ${DS.border}`,
          overflowX: 'auto',
          background: DS.surface,
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: isActive ? `2px solid ${DS.accent}` : '2px solid transparent',
                color: isActive ? '#fff' : tab.muted ? DS.textFaint : DS.textMuted,
                padding: '13px 16px',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'color 0.15s ease',
              }}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span style={{ fontFamily: DS.fontMono, fontSize: '11px', color: DS.textMuted, fontVariantNumeric: 'tabular-nums' }}>
                  {tab.count}
                </span>
              )}
              {tab.id === 'changelog' && !hasChangelog && (
                <span style={{ fontSize: '11px', color: DS.textFaint }}>Empty</span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Tab Content + Right Metadata Rail ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 280px',
          gap: '0',
        }}
        className="ms-preview-grid"
      >
        <div style={{ padding: '26px 28px', minWidth: 0, borderRight: `1px solid ${DS.border}` }}>
          {activeTab === 'description' && (
            <div style={markdownStyle} className="ms-md-body">
              {data.readme && data.readme.trim() ? (
                <ReactMarkdown>{data.readme}</ReactMarkdown>
              ) : (
                <div style={{ color: DS.textMuted, padding: '24px 0' }}>
                  No <code>README.md</code> description was supplied in this package. Summary:{' '}
                  {data.description || 'Not provided.'}
                </div>
              )}
            </div>
          )}

          {activeTab === 'changelog' && (
            <div style={markdownStyle} className="ms-md-body">
              {hasChangelog ? (
                <ReactMarkdown>{data.changelog!}</ReactMarkdown>
              ) : (
                <div style={{ padding: '28px 0', color: DS.textMuted }}>
                  <strong style={{ display: 'block', color: DS.text, marginBottom: '6px' }}>
                    No changelog included
                  </strong>
                  Add a <code>CHANGELOG.md</code> file at the extension root (or declare{' '}
                  <code>"changelog": "CHANGELOG.md"</code> in <code>manifest.json</code>) to show version release notes here.
                </div>
              )}
            </div>
          )}

          {activeTab === 'license' && (
            <div>
              {hasLicense ? (
                <pre
                  style={{
                    margin: 0,
                    padding: '18px',
                    background: DS.bg,
                    border: `1px solid ${DS.border}`,
                    borderRadius: DS.radius2,
                    fontFamily: DS.fontMono,
                    fontSize: '12px',
                    lineHeight: 1.65,
                    color: DS.text,
                    whiteSpace: 'pre-wrap',
                    overflowX: 'auto',
                  }}
                >
                  {data.license}
                </pre>
              ) : (
                <div style={{ padding: '28px 0', color: DS.textMuted }}>
                  <strong style={{ display: 'block', color: DS.text, marginBottom: '6px' }}>
                    No license file detected
                  </strong>
                  Include a <code>LICENSE</code> or <code>LICENSE.txt</code> file, or specify{' '}
                  <code>"license"</code> in <code>manifest.json</code>.
                </div>
              )}
            </div>
          )}

          {activeTab === 'contributions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {contribCount === 0 && (
                <div style={{ padding: '24px 0', color: DS.textMuted }}>
                  This extension has no declarative <code>contributes</code> entries.
                </div>
              )}

              {languages.length > 0 && (
                <section>
                  <h4 style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: 700, color: '#fff' }}>
                    Languages ({languages.length})
                  </h4>
                  <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflow: 'hidden' }}>
                    {languages.map((lang: any, i: number) => (
                      <div
                        key={lang.id || i}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '9px 14px',
                          fontSize: '12px',
                          borderTop: i > 0 ? `1px solid ${DS.border}` : 'none',
                        }}
                      >
                        <span style={{ fontFamily: DS.fontMono, color: '#fff', fontWeight: 600 }}>{lang.id}</span>
                        <span style={{ fontFamily: DS.fontMono, color: DS.textMuted }}>
                          {Array.isArray(lang.extensions) ? lang.extensions.join(', ') : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {commands.length > 0 && (
                <section>
                  <h4 style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: 700, color: '#fff' }}>
                    Commands ({commands.length})
                  </h4>
                  <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflow: 'hidden' }}>
                    {commands.map((cmd: any, i: number) => (
                      <div
                        key={cmd.id || cmd.command || i}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '9px 14px',
                          fontSize: '12px',
                          borderTop: i > 0 ? `1px solid ${DS.border}` : 'none',
                        }}
                      >
                        <span style={{ fontFamily: DS.fontMono, color: DS.accent }}>{cmd.id || cmd.command}</span>
                        <span style={{ color: DS.text }}>{cmd.title}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {configEntries.length > 0 && (
                <section>
                  <h4 style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: 700, color: '#fff' }}>
                    Configuration Settings ({configEntries.length})
                  </h4>
                  <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflow: 'hidden' }}>
                    {configEntries.map(([key, schema]: [string, any], i) => (
                      <div
                        key={key}
                        style={{
                          padding: '10px 14px',
                          fontSize: '12px',
                          borderTop: i > 0 ? `1px solid ${DS.border}` : 'none',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontFamily: DS.fontMono, color: '#fff', fontWeight: 600 }}>{key}</span>
                          <span style={{ fontFamily: DS.fontMono, color: DS.textMuted }}>{schema?.type || 'any'}</span>
                        </div>
                        {schema?.description && (
                          <div style={{ color: DS.textMuted, lineHeight: 1.5 }}>{schema.description}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {(themes.length > 0 || iconThemes.length > 0 || productIconThemes.length > 0 || snippets.length > 0 || keybindings.length > 0) && (
                <section>
                  <h4 style={{ margin: '0 0 10px', fontSize: '13px', fontWeight: 700, color: '#fff' }}>
                    Themes, Snippets & Keybindings
                  </h4>
                  <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '12px 14px', fontSize: '12px', color: DS.textMuted, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {themes.length > 0 && <div>Color Themes: {themes.map((t: any) => t.label || t.id).join(', ')}</div>}
                    {iconThemes.length > 0 && <div>File Icon Themes: {iconThemes.map((t: any) => t.label || t.id).join(', ')}</div>}
                    {productIconThemes.length > 0 && <div>Product Icon Themes: {productIconThemes.map((t: any) => t.label || t.id).join(', ')}</div>}
                    {snippets.length > 0 && <div>Snippets: {snippets.map((s: any) => s.language).join(', ')}</div>}
                    {keybindings.length > 0 && <div>Keybindings: {keybindings.length} shortcuts declared</div>}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* ── Right Sidebar Metadata ── */}
        <aside style={{ padding: '22px 20px', fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <div className="ds-label">Package Metadata</div>
            <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '96px 1fr', rowGap: '8px', columnGap: '8px' }}>
              <dt style={{ color: DS.textMuted }}>Identifier</dt>
              <dd style={{ margin: 0, fontFamily: DS.fontMono, color: DS.text, wordBreak: 'break-all' }}>{data.id}</dd>

              <dt style={{ color: DS.textMuted }}>Version</dt>
              <dd style={{ margin: 0, fontFamily: DS.fontMono, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>{data.version}</dd>

              <dt style={{ color: DS.textMuted }}>Category</dt>
              <dd style={{ margin: 0, color: DS.text }}>{data.category || 'Other'}</dd>

              {data.zipSize && (
                <>
                  <dt style={{ color: DS.textMuted }}>Archive</dt>
                  <dd style={{ margin: 0, fontFamily: DS.fontMono, color: DS.text, fontVariantNumeric: 'tabular-nums' }}>{data.zipSize}</dd>
                </>
              )}

              {typeof data.fileCount === 'number' && (
                <>
                  <dt style={{ color: DS.textMuted }}>Files</dt>
                  <dd style={{ margin: 0, fontFamily: DS.fontMono, color: DS.text, fontVariantNumeric: 'tabular-nums' }}>{data.fileCount}</dd>
                </>
              )}

              {data.updatedAt && (
                <>
                  <dt style={{ color: DS.textMuted }}>Updated</dt>
                  <dd style={{ margin: 0, fontFamily: DS.fontMono, color: DS.text, fontVariantNumeric: 'tabular-nums' }}>
                    {new Date(data.updatedAt).toLocaleDateString()}
                  </dd>
                </>
              )}
            </dl>
          </div>

          {Array.isArray(data.activates) && data.activates.length > 0 && (
            <div style={{ paddingTop: '14px', borderTop: `1px solid ${DS.border}` }}>
              <div className="ds-label">Activation Events</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: DS.fontMono, color: DS.textMuted }}>
                {data.activates.map((ev) => (
                  <span key={ev} style={{ wordBreak: 'break-all' }}>{ev}</span>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(data.tags) && data.tags.length > 0 && (
            <div style={{ paddingTop: '14px', borderTop: `1px solid ${DS.border}` }}>
              <div className="ds-label">Keywords</div>
              <div style={{ color: DS.textMuted, lineHeight: 1.6 }}>
                {data.tags.join(' · ')}
              </div>
            </div>
          )}

          {Array.isArray(data.filesPreview) && data.filesPreview.length > 0 && (
            <div style={{ paddingTop: '14px', borderTop: `1px solid ${DS.border}` }}>
              <button
                type="button"
                onClick={() => setShowRawManifest((v) => !v)}
                className="ds-btn ds-btn-ghost"
                style={{ width: '100%', justifyContent: 'space-between', padding: '7px 10px', fontSize: '12px' }}
              >
                <span>Package Contents ({data.fileCount ?? data.filesPreview.length})</span>
                <span>{showRawManifest ? 'Hide' : 'Show'}</span>
              </button>
              {showRawManifest && (
                <div
                  style={{
                    marginTop: '8px',
                    maxHeight: '180px',
                    overflowY: 'auto',
                    padding: '8px 10px',
                    background: DS.bg,
                    border: `1px solid ${DS.border}`,
                    borderRadius: DS.radius,
                    fontFamily: DS.fontMono,
                    fontSize: '11px',
                    color: DS.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  {data.filesPreview.map((p) => (
                    <div key={p} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
