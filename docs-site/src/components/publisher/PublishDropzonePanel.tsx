import React, { useEffect, useRef, useState } from 'react';
import semver from 'semver';
import { DS } from './_ds';
import { parseMsxtArchive, type ParsedMsxtPackage } from './msxtParser';
import { ExtensionPreviewPane } from './ExtensionPreviewPane';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';

export interface PublisherExtensionRow {
  id: string;
  name: string;
  publisher: string;
  publisher_id?: string;
  version: string;
  category?: string;
  description?: string;
  downloads?: number;
  rating?: number;
  zip_size?: string;
  file_url?: string;
  icon?: string;
  readme?: string;
  changelog?: string;
  license?: string;
  contributes?: Record<string, any>;
  activates?: string[];
  tags?: string[];
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
}

interface PublishDropzonePanelProps {
  publisherHandle: string;
  publisherDisplayName: string;
  existingExtensions: PublisherExtensionRow[];
  initialUpdateTargetId?: string | null;
  onPublishedSuccess: (extensionId: string) => void;
  onCancel?: () => void;
}

const CATEGORIES = [
  'Language Support',
  'Themes',
  'Formatters',
  'Linters',
  'Snippets',
  'AI',
  'Other',
];

export const PublishDropzonePanel: React.FC<PublishDropzonePanelProps> = ({
  publisherHandle,
  publisherDisplayName,
  existingExtensions,
  initialUpdateTargetId,
  onPublishedSuccess,
  onCancel,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [mode, setMode] = useState<'new' | 'update'>(initialUpdateTargetId ? 'update' : 'new');
  const [targetId, setTargetId] = useState<string>(initialUpdateTargetId || (existingExtensions[0]?.id ?? ''));
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedMsxtPackage | null>(null);

  const [categoryOverride, setCategoryOverride] = useState<string>('Other');
  const [changelogNotes, setChangelogNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (initialUpdateTargetId) {
      setMode('update');
      setTargetId(initialUpdateTargetId);
    }
  }, [initialUpdateTargetId]);

  const selectedExisting = existingExtensions.find((e) => e.id === targetId) || null;
  const strictSemver =
    typeof window === 'undefined' ? true : window.localStorage.getItem('mono_pub_strict_semver') !== 'false';

  const handleFileSelected = async (file: File | undefined | null) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.msxt') && !lower.endsWith('.zip')) {
      setParseError('Only .msxt or .zip extension packages are supported.');
      return;
    }

    setParsing(true);
    setParseError(null);
    setSubmitFeedback(null);
    try {
      const result = await parseMsxtArchive(file);
      setParsed(result);
      setCategoryOverride(CATEGORIES.includes(result.category) ? result.category : 'Other');
      setChangelogNotes(result.changelog || '');

      // Auto-detect update mode if extension ID already exists in publisher portfolio
      const matchingExisting = existingExtensions.find((e) => e.id === result.id);
      if (matchingExisting && mode === 'new') {
        setMode('update');
        setTargetId(matchingExisting.id);
      }
    } catch (err: any) {
      setParsed(null);
      setParseError(err?.message || 'Could not inspect the selected .msxt archive.');
    } finally {
      setParsing(false);
    }
  };

  const versionMismatchError = (() => {
    if (!parsed) return null;
    if (mode === 'update' && selectedExisting) {
      if (parsed.id !== selectedExisting.id) {
        return `Manifest ID "${parsed.id}" does not match target extension "${selectedExisting.id}".`;
      }
      if (strictSemver && semver.valid(parsed.version) && semver.valid(selectedExisting.version)) {
        if (!semver.gt(parsed.version, selectedExisting.version)) {
          return `New version (${parsed.version}) must be higher than currently published version (${selectedExisting.version}).`;
        }
      }
    }
    return null;
  })();

  const allErrors = [
    ...(parsed?.validationErrors || []),
    ...(versionMismatchError ? [versionMismatchError] : []),
  ];

  const handlePublish = async () => {
    if (!parsed || allErrors.length > 0 || !isSupabaseConfigured) return;

    setSubmitting(true);
    setSubmitFeedback(null);
    try {
      const resolvedId = mode === 'update' && selectedExisting ? selectedExisting.id : parsed.id;
      const resolvedPublisher = publisherHandle || parsed.publisher || 'mono';
      const storagePath = `${resolvedId}/${resolvedId}-${parsed.version}.msxt`;

      const { error: uploadError } = await supabase.storage
        .from('extensions')
        .upload(storagePath, parsed.file, {
          contentType: 'application/octet-stream',
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const recordPayload: Record<string, any> = {
        id: resolvedId,
        name: parsed.name,
        publisher: resolvedPublisher,
        version: parsed.version,
        category: categoryOverride,
        description: parsed.description,
        main: parsed.main || selectedExisting?.main || null,
        readme: parsed.readme || `# ${parsed.name}\n\n${parsed.description || ''}`,
        changelog: changelogNotes.trim() || parsed.changelog || null,
        license: parsed.license || null,
        contributes: parsed.contributes || {},
        activates: parsed.activates || [],
        tags: parsed.tags || [],
        zip_size: parsed.sizeFormatted,
        file_url: storagePath,
        updated_at: new Date().toISOString(),
      };

      if (parsed.iconDataUrl) {
        recordPayload.icon = parsed.iconDataUrl;
      } else if (selectedExisting?.icon) {
        recordPayload.icon = selectedExisting.icon;
      }

      if (mode === 'new') {
        recordPayload.downloads = 0;
        recordPayload.rating = 0;
      }

      const { error: dbError } = await supabase
        .from('extensions')
        .upsert(recordPayload, { onConflict: 'id' });

      if (dbError) throw dbError;

      setSubmitFeedback({
        type: 'ok',
        text: `${resolvedId} v${parsed.version} ${mode === 'update' ? 'updated' : 'published'} successfully.`,
      });
      onPublishedSuccess(resolvedId);
    } catch (err: any) {
      setSubmitFeedback({
        type: 'err',
        text: err?.message || 'Publish failed. Verify Supabase storage & extensions table policies.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* ── Mode Selector + Dropzone Container ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: 700, color: '#fff' }}>
              {mode === 'update' ? 'Push Extension Update' : 'Publish New Extension'}
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
              Drop your packaged <code>.msxt</code> archive to validate manifest metadata and preview Description, Changelog, and License tabs before release.
            </p>
          </div>

          <div
            role="group"
            aria-label="Publish workflow mode"
            style={{
              display: 'inline-flex',
              padding: '4px',
              background: DS.bg,
              border: `1px solid ${DS.border}`,
              borderRadius: DS.radius2,
              gap: '4px',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('new')}
              style={{
                padding: '7px 14px',
                borderRadius: DS.radius,
                border: 'none',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                background: mode === 'new' ? DS.accent : 'transparent',
                color: mode === 'new' ? '#fff' : DS.textMuted,
              }}
            >
              New Extension
            </button>
            <button
              type="button"
              disabled={existingExtensions.length === 0}
              onClick={() => {
                setMode('update');
                if (!targetId && existingExtensions[0]) setTargetId(existingExtensions[0].id);
              }}
              style={{
                padding: '7px 14px',
                borderRadius: DS.radius,
                border: 'none',
                fontSize: '12px',
                fontWeight: 600,
                cursor: existingExtensions.length === 0 ? 'not-allowed' : 'pointer',
                opacity: existingExtensions.length === 0 ? 0.45 : 1,
                whiteSpace: 'nowrap',
                background: mode === 'update' ? DS.accent : 'transparent',
                color: mode === 'update' ? '#fff' : DS.textMuted,
              }}
            >
              Update Existing
            </button>
          </div>
        </div>

        {/* Target extension selector when updating */}
        {mode === 'update' && existingExtensions.length > 0 && (
          <div style={{ marginBottom: '18px', maxWidth: '460px' }}>
            <label className="ds-label" htmlFor="update-target-select">Target Published Extension</label>
            <select
              id="update-target-select"
              className="ds-input"
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
            >
              {existingExtensions.map((ext) => (
                <option key={ext.id} value={ext.id}>
                  {ext.name} ({ext.id} — v{ext.version})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Drag & Drop Zone */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".msxt,.zip"
          style={{ display: 'none' }}
          onChange={(e) => handleFileSelected(e.target.files?.[0])}
        />

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            handleFileSelected(e.dataTransfer.files?.[0]);
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          style={{
            border: `2px dashed ${dragActive ? DS.accent : parsed ? DS.success : DS.borderBright}`,
            background: dragActive ? DS.accentDim : DS.bg,
            borderRadius: DS.radius3,
            padding: '38px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'border-color 0.16s ease, background 0.16s ease',
          }}
        >
          <div style={{ marginBottom: '10px', color: dragActive ? DS.accent : DS.textMuted }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          {parsing ? (
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>
              Inspecting archive contents...
            </div>
          ) : parsed ? (
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                {parsed.fileName}
              </div>
              <div style={{ fontSize: '12px', fontFamily: DS.fontMono, color: DS.textMuted, fontVariantNumeric: 'tabular-nums' }}>
                {parsed.id} · v{parsed.version} · {parsed.sizeFormatted} · {parsed.fileCount} files — Click or drop another package to replace
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
                Drag & drop your <code>.msxt</code> package here, or click to select
              </div>
              <div style={{ fontSize: '13px', color: DS.textMuted }}>
                Generated with <code>npx @monostudio/msce package</code>. Inspects <code>manifest.json</code>, <code>README.md</code>, <code>CHANGELOG.md</code>, and <code>LICENSE</code>.
              </div>
            </div>
          )}
        </div>

        {parseError && (
          <div
            style={{
              marginTop: '14px',
              padding: '12px 16px',
              background: DS.dangerDim,
              border: `1px solid ${DS.danger}`,
              borderRadius: DS.radius2,
              color: DS.danger,
              fontSize: '13px',
            }}
          >
            {parseError}
          </div>
        )}
      </section>

      {/* ── Validation Checks & Release Options ── */}
      {parsed && (
        <section
          style={{
            background: DS.surface,
            border: `1px solid ${DS.border}`,
            borderRadius: DS.radius3,
            padding: '22px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#fff' }}>
              Preflight Verification & Store Listing Overrides
            </h3>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: allErrors.length === 0 ? DS.success : DS.danger,
              }}
            >
              {allErrors.length === 0 ? 'Ready to publish' : `${allErrors.length} blocking issue(s)`}
            </span>
          </div>

          {allErrors.length > 0 && (
            <div
              style={{
                padding: '12px 16px',
                background: DS.dangerDim,
                border: `1px solid ${DS.danger}`,
                borderRadius: DS.radius2,
                color: DS.danger,
                fontSize: '13px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {allErrors.map((err) => (
                <div key={err}>• {err}</div>
              ))}
            </div>
          )}

          {parsed.validationWarnings.length > 0 && (
            <div
              style={{
                padding: '12px 16px',
                background: DS.warningDim,
                border: `1px solid ${DS.warning}60`,
                borderRadius: DS.radius2,
                color: DS.warning,
                fontSize: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {parsed.validationWarnings.map((w) => (
                <div key={w}>• {w}</div>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 260px) 1fr', gap: '16px' }} className="ms-override-grid">
            <div>
              <label className="ds-label" htmlFor="override-category">Store Category</label>
              <select
                id="override-category"
                className="ds-input"
                value={categoryOverride}
                onChange={(e) => setCategoryOverride(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="ds-label" htmlFor="override-changelog">
                Release Changelog Notes (Markdown)
              </label>
              <textarea
                id="override-changelog"
                className="ds-input"
                rows={3}
                value={changelogNotes}
                onChange={(e) => setChangelogNotes(e.target.value)}
                placeholder={`## v${parsed.version}\n- Added new features and bug fixes`}
                style={{ fontFamily: DS.fontMono, fontSize: '12px', resize: 'vertical' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '6px' }}>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              {submitFeedback && (
                <span style={{ color: submitFeedback.type === 'ok' ? DS.success : DS.danger, fontWeight: 600 }}>
                  {submitFeedback.text}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              {onCancel && (
                <button type="button" onClick={onCancel} className="ds-btn ds-btn-ghost">
                  Cancel
                </button>
              )}
              <button
                type="button"
                disabled={submitting || allErrors.length > 0 || !isSupabaseConfigured}
                onClick={handlePublish}
                className="ds-btn ds-btn-primary"
                style={{ opacity: submitting || allErrors.length > 0 ? 0.55 : 1 }}
              >
                {submitting
                  ? 'Uploading Package...'
                  : mode === 'update'
                    ? `Publish Update v${parsed.version}`
                    : `Publish ${parsed.name} v${parsed.version}`}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── Live Storefront Preview (Description | Changelog | License | Contributions) ── */}
      {parsed && (
        <div>
          <div className="ds-label" style={{ marginBottom: '10px' }}>
            Live Storefront Preview
          </div>
          <ExtensionPreviewPane
            data={{
              id: parsed.id,
              name: parsed.name,
              publisher: publisherHandle || parsed.publisher,
              publisherDisplayName: publisherDisplayName,
              version: parsed.version,
              category: categoryOverride,
              description: parsed.description,
              downloads: selectedExisting?.downloads ?? 0,
              rating: selectedExisting?.rating ?? 0,
              zipSize: parsed.sizeFormatted,
              icon: parsed.iconDataUrl || selectedExisting?.icon,
              readme: parsed.readme,
              changelog: changelogNotes,
              license: parsed.license,
              activates: parsed.activates,
              tags: parsed.tags,
              contributes: parsed.contributes,
              fileCount: parsed.fileCount,
              filesPreview: parsed.filesPreview,
              updatedAt: new Date().toISOString(),
            }}
          />
        </div>
      )}
    </div>
  );
};
