import React, { useEffect, useRef, useState } from 'react';
import semver from 'semver';
import { DS } from './_ds';
import { parseMsxtArchive, type ParsedMsxtPackage } from './msxtParser';
import { ExtensionPreviewPane, type ExtensionVersionSummary } from './ExtensionPreviewPane';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';

export interface PublisherExtensionRow {
  id: string;
  name: string;
  publisher: string;
  owner_id?: string;
  latest_version?: string;
  status?: string;
  category?: string;
  short_description?: string;
  downloads_total?: number;
  rating_avg?: number;
  rating_count?: number;
  icon_url?: string;
  icon_url_large?: string;
  is_verified?: boolean;
  tags?: string[];
  created_at?: string;
  updated_at?: string;
  latest?: {
    version: string;
    status: string;
    sha256?: string | null;
    size_bytes?: number | null;
    min_app_version?: string | null;
    yanked_reason?: string | null;
    readme?: string | null;
    changelog?: string | null;
    license?: string | null;
    manifest?: Record<string, any> | null;
    manifest_nls?: Record<string, any> | null;
    published_at?: string | null;
    release_tag?: string | null;
  };
  versions?: ExtensionVersionSummary[];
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
  'Debuggers',
  'Other',
];

type PublishStage =
  | 'idle'
  | 'initializing'
  | 'uploading'
  | 'finalizing'
  | 'processing'
  | 'published'
  | 'pending_review'
  | 'failed';

export const PublishDropzonePanel: React.FC<PublishDropzonePanelProps> = ({
  publisherHandle,
  publisherDisplayName,
  existingExtensions,
  initialUpdateTargetId,
  onPublishedSuccess,
  onCancel,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pollTimerRef = useRef<number | null>(null);

  const [mode, setMode] = useState<'new' | 'update'>(initialUpdateTargetId ? 'update' : 'new');
  const [targetId, setTargetId] = useState<string>(initialUpdateTargetId || (existingExtensions[0]?.id ?? ''));
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedMsxtPackage | null>(null);

  const [categoryOverride, setCategoryOverride] = useState<string>('Other');
  const [changelogNotes, setChangelogNotes] = useState<string>('');
  const [stage, setStage] = useState<PublishStage>('idle');
  const [stageDetail, setStageDetail] = useState<string>('');
  const [submitFeedback, setSubmitFeedback] = useState<{ type: 'ok' | 'err' | 'info'; text: string } | null>(null);

  useEffect(() => {
    if (initialUpdateTargetId) {
      setMode('update');
      setTargetId(initialUpdateTargetId);
    }
  }, [initialUpdateTargetId]);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) window.clearTimeout(pollTimerRef.current);
    };
  }, []);

  const selectedExisting = existingExtensions.find((e) => e.id === targetId) || null;
  const submitting = stage === 'initializing' || stage === 'uploading' || stage === 'finalizing' || stage === 'processing';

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
    setStage('idle');
    setStageDetail('');
    try {
      const result = await parseMsxtArchive(file);
      setParsed(result);
      setCategoryOverride(CATEGORIES.includes(result.category) ? result.category : 'Other');
      setChangelogNotes(result.changelog || '');

      const candidateRegistryId = result.id.startsWith(`${publisherHandle}.`)
        ? result.id
        : `${publisherHandle}.${result.id}`;
      const matchingExisting = existingExtensions.find((e) => e.id === result.id || e.id === candidateRegistryId);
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
      const candidateRegistryId = parsed.id.startsWith(`${publisherHandle}.`)
        ? parsed.id
        : `${publisherHandle}.${parsed.id}`;
      if (parsed.id !== selectedExisting.id && candidateRegistryId !== selectedExisting.id) {
        return `Manifest ID "${parsed.id}" does not match target extension "${selectedExisting.id}".`;
      }
      const existingVer = selectedExisting.latest_version;
      if (existingVer && semver.valid(parsed.version) && semver.valid(existingVer)) {
        if (!semver.gt(parsed.version, existingVer)) {
          return `New version (${parsed.version}) must be strictly greater than currently published version (${existingVer}).`;
        }
      }
    }
    return null;
  })();

  const allErrors = [
    ...(parsed?.validationErrors || []),
    ...(versionMismatchError ? [versionMismatchError] : []),
  ];

  const pollStatus = async (uploadId: string, registryId: string, attempt = 0) => {
    if (attempt > 60) {
      setStage('failed');
      setSubmitFeedback({
        type: 'info',
        text: `Processing is still running in the background (uploadId: ${uploadId}). Refresh your Extensions list in a moment.`,
      });
      return;
    }

    try {
      const res = await fetch(`/api/publish/status?uploadId=${encodeURIComponent(uploadId)}`);
      const statusJson = await res.json();
      if (!res.ok) throw new Error(statusJson?.error || 'Failed to check publish status.');

      const st = String(statusJson.status || 'processing');
      if (st === 'published') {
        setStage('published');
        setStageDetail(`Published ${statusJson.extId}@${statusJson.version} (SHA-256 verified)`);
        setSubmitFeedback({
          type: 'ok',
          text: `${statusJson.extId} v${statusJson.version} is now live on the Mono Studio Extension Store.`,
        });
        onPublishedSuccess(statusJson.extId || registryId);
        return;
      }

      if (st === 'pending_review') {
        setStage('pending_review');
        setStageDetail('Queued for manual review');
        setSubmitFeedback({
          type: 'info',
          text: `${statusJson.extId} v${statusJson.version} passed automated validation and is queued for publisher review.`,
        });
        onPublishedSuccess(statusJson.extId || registryId);
        return;
      }

      if (st === 'rejected' || st === 'failed') {
        setStage('failed');
        setStageDetail(statusJson.rejectionReason || 'Validation rejected');
        setSubmitFeedback({
          type: 'err',
          text: `Publish ${st}: ${statusJson.rejectionReason || 'The build pipeline rejected this package.'}`,
        });
        return;
      }

      setStage('processing');
      setStageDetail(`Validating package, computing SHA-256, optimizing icons, and creating GitHub Release... (${attempt * 3}s)`);
      pollTimerRef.current = window.setTimeout(() => pollStatus(uploadId, registryId, attempt + 1), 3000);
    } catch (err: any) {
      setStage('failed');
      setSubmitFeedback({
        type: 'err',
        text: err?.message || 'Lost connection while polling publish status.',
      });
    }
  };

  const handlePublish = async () => {
    if (!parsed || allErrors.length > 0 || !isSupabaseConfigured || submitting) return;

    setSubmitFeedback(null);
    setStage('initializing');
    setStageDetail('Reserving version and requesting signed upload URL...');

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) {
        throw new Error('You must be signed in to publish extensions.');
      }

      const manifestIdToSend = mode === 'update' && selectedExisting ? selectedExisting.id : parsed.id;

      // Step 1: POST /api/publish/init
      const initRes = await fetch('/api/publish/init', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          manifestId: manifestIdToSend,
          version: parsed.version,
          sizeBytes: parsed.sizeBytes,
          category: categoryOverride,
          changelog: changelogNotes.trim() || undefined,
        }),
      });
      const initJson = await initRes.json();
      if (!initRes.ok) {
        throw new Error(initJson?.error || `Failed to initialize publish (${initRes.status}).`);
      }

      // Step 2: Direct PUT of .msxt archive to Supabase signed incoming/ URL
      setStage('uploading');
      setStageDetail(`Uploading ${parsed.sizeFormatted} directly to isolated incoming storage...`);
      const putRes = await fetch(initJson.uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/octet-stream',
          'x-upsert': 'true',
        },
        body: parsed.file,
      });
      if (!putRes.ok) {
        throw new Error(`Direct package upload failed (${putRes.status}).`);
      }

      // Step 3: POST /api/publish/finalize -> dispatches GitHub Actions worker
      setStage('finalizing');
      setStageDetail('Dispatching automated validation & release pipeline...');
      const finRes = await fetch('/api/publish/finalize', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uploadId: initJson.uploadId }),
      });
      const finJson = await finRes.json();
      if (!finRes.ok) {
        throw new Error(finJson?.error || `Failed to finalize publish (${finRes.status}).`);
      }

      // Step 4: Poll /api/publish/status until terminal state
      setStage('processing');
      setStageDetail('Build worker running: zip safety scan, secret scan, icon WebP conversion, release creation...');
      pollTimerRef.current = window.setTimeout(
        () => pollStatus(initJson.uploadId, initJson.registryId, 1),
        2500,
      );
    } catch (err: any) {
      setStage('failed');
      setSubmitFeedback({
        type: 'err',
        text: err?.message || 'Publish failed. Please check your manifest and try again.',
      });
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
              Drop your packaged <code>.msxt</code> archive (max 50 MB) to inspect localized strings, contributions, and upload via the verified signed pipeline.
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
                  {ext.name} ({ext.id} — v{ext.latest_version || '0.0.0'})
                </option>
              ))}
            </select>
          </div>
        )}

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
          onClick={() => !submitting && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !submitting) {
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
            cursor: submitting ? 'wait' : 'pointer',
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
              Inspecting archive contents and resolving NLS strings...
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
                Drag &amp; drop your <code>.msxt</code> package here, or click to select
              </div>
              <div style={{ fontSize: '13px', color: DS.textMuted }}>
                Packaged with <code>npx @monostudio/msce package</code>. Inspects <code>manifest.json</code>, <code>manifest.nls*.json</code>, <code>README.md</code>, <code>CHANGELOG.md</code>, and <code>LICENSE</code>.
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

      {/* ── Preflight & Publish Pipeline Status ── */}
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
              Preflight Verification &amp; Release Options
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
                disabled={submitting}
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
                disabled={submitting}
                placeholder={`## v${parsed.version}\n- Added new features and bug fixes`}
                style={{ fontFamily: DS.fontMono, fontSize: '12px', resize: 'vertical' }}
              />
            </div>
          </div>

          {stage !== 'idle' && (
            <div
              style={{
                padding: '12px 16px',
                background: DS.bg,
                border: `1px solid ${stage === 'failed' ? DS.danger : stage === 'published' ? DS.success : DS.accent}`,
                borderRadius: DS.radius2,
                fontSize: '12px',
                fontFamily: DS.fontMono,
                color: stage === 'failed' ? DS.danger : stage === 'published' ? DS.success : DS.text,
              }}
            >
              Stage: <strong>{stage.toUpperCase()}</strong> — {stageDetail}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '6px' }}>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              {submitFeedback && (
                <span
                  style={{
                    color:
                      submitFeedback.type === 'ok'
                        ? DS.success
                        : submitFeedback.type === 'info'
                          ? DS.accent
                          : DS.danger,
                    fontWeight: 600,
                  }}
                >
                  {submitFeedback.text}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              {onCancel && (
                <button type="button" onClick={onCancel} disabled={submitting} className="ds-btn ds-btn-ghost">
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
                  ? 'Publishing...'
                  : mode === 'update'
                    ? `Publish Update v${parsed.version}`
                    : `Publish ${parsed.name} v${parsed.version}`}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── Live Storefront Preview ── */}
      {parsed && (
        <div>
          <div className="ds-label" style={{ marginBottom: '10px' }}>
            Live Storefront Preview (with NLS Resolved)
          </div>
          <ExtensionPreviewPane
            data={{
              id: parsed.id,
              name: parsed.name,
              publisher: publisherHandle || parsed.publisher,
              publisherDisplayName,
              version: parsed.version,
              category: categoryOverride,
              description: parsed.description,
              downloads: selectedExisting?.downloads_total ?? 0,
              rating: selectedExisting?.rating_avg ?? 0,
              ratingCount: selectedExisting?.rating_count ?? 0,
              zipSize: parsed.sizeFormatted,
              sizeBytes: parsed.sizeBytes,
              minAppVersion: parsed.minAppVersion,
              icon: parsed.iconDataUrl || selectedExisting?.icon_url,
              readme: parsed.readme,
              changelog: changelogNotes,
              license: parsed.license,
              activates: parsed.activates,
              tags: parsed.tags,
              contributes: parsed.contributes,
              manifestNls: parsed.manifestNls,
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
