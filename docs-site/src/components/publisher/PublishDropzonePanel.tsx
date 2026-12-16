import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import semver from 'semver';
import { DS } from './_ds';
import { parseMsxtArchive, type ParsedMsxtPackage } from './msxtParser';
import { ExtensionPreviewPane, type ExtensionVersionSummary } from './ExtensionPreviewPane';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';
import {
  checkBrandRestriction,
  isProfileIdentityRestrictionError,
  validateAndBuildExtensionId,
  validatePublisherDisplayName,
} from '@site/src/utils/publisherValidation';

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
  isVerifiedPublisher?: boolean;
  existingExtensions: PublisherExtensionRow[];
  initialUpdateTargetId?: string | null;
  onPublishedSuccess: (extensionId: string) => void;
  onGoToProfileSettings?: () => void;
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

interface QueuedStageItem {
  stage: PublishStage;
  detail: string;
  onAfterTyped?: () => void;
}

function getTypingDelayMs(text: string, nextIndex: number): number {
  const prevChar = nextIndex > 0 ? text[nextIndex - 1] : '';
  const curChar = text[nextIndex] || '';
  const hash = (nextIndex * 37 + prevChar.charCodeAt(0) * 13) % 19;

  if (prevChar === '—' || prevChar === ':' || prevChar === ';') {
    return 190 + hash * 4;
  }
  if (prevChar === ',' || (prevChar === '.' && curChar !== '.')) {
    return 150 + hash * 4;
  }
  if (prevChar === '.' && curChar === '.') {
    return 135;
  }
  if (prevChar === ' ' && (nextIndex + hash) % 5 === 0) {
    return 120 + hash * 4;
  }
  if (prevChar === ' ') {
    return 48 + hash * 2;
  }
  if (nextIndex > 8 && (nextIndex + hash) % 11 === 0) {
    return 105 + hash * 3;
  }
  return 26 + hash;
}

async function parseJsonSafely(res: Response): Promise<Record<string, any>> {
  const raw = await res.text();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : { error: raw.slice(0, 240) };
  } catch {
    const snippet = raw.replace(/\s+/g, ' ').trim().slice(0, 180);
    return {
      error: `Server returned non-JSON response (HTTP ${res.status}): ${snippet || 'Internal server error'}`,
    };
  }
}

export const PublishDropzonePanel: React.FC<PublishDropzonePanelProps> = ({
  publisherHandle,
  publisherDisplayName,
  isVerifiedPublisher = false,
  existingExtensions,
  initialUpdateTargetId,
  onPublishedSuccess,
  onGoToProfileSettings,
  onCancel,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pollTimerRef = useRef<number | null>(null);
  const typeTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef<boolean>(true);
  const stageQueueRef = useRef<QueuedStageItem[]>([]);
  const activeStageRef = useRef<QueuedStageItem | null>(null);
  const lastEnqueuedKeyRef = useRef<string>('');
  const isWaitingAtEndRef = useRef<boolean>(false);

  const [mode, setMode] = useState<'new' | 'update'>(initialUpdateTargetId ? 'update' : 'new');
  const [targetId, setTargetId] = useState<string>(initialUpdateTargetId || (existingExtensions[0]?.id ?? ''));
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedMsxtPackage | null>(null);

  const [categoryOverride, setCategoryOverride] = useState<string>('Other');
  const [changelogNotes, setChangelogNotes] = useState<string>('');
  const [stage, setStage] = useState<PublishStage>('idle');
  const [activeStageMsg, setActiveStageMsg] = useState<QueuedStageItem | null>(null);
  const [typedCount, setTypedCount] = useState<number>(0);
  const [queueTick, setQueueTick] = useState<number>(0);
  const [processingElapsedSec, setProcessingElapsedSec] = useState<number | null>(null);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: 'ok' | 'err' | 'info';
    text: string;
    suggestProfileFix?: boolean;
  } | null>(null);

  useEffect(() => {
    if (initialUpdateTargetId) {
      setMode('update');
      setTargetId(initialUpdateTargetId);
    }
  }, [initialUpdateTargetId]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (pollTimerRef.current) window.clearTimeout(pollTimerRef.current);
      if (typeTimerRef.current) window.clearTimeout(typeTimerRef.current);
    };
  }, []);

  const resetStageQueue = () => {
    if (pollTimerRef.current) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    if (typeTimerRef.current) {
      window.clearTimeout(typeTimerRef.current);
      typeTimerRef.current = null;
    }
    stageQueueRef.current = [];
    activeStageRef.current = null;
    lastEnqueuedKeyRef.current = '';
    isWaitingAtEndRef.current = false;
    setActiveStageMsg(null);
    setTypedCount(0);
    setProcessingElapsedSec(null);
  };

  const enqueueStage = (nextStage: PublishStage, detail: string, onAfterTyped?: () => void) => {
    const key = `${nextStage}::${detail}`;
    if (lastEnqueuedKeyRef.current === key) return;
    lastEnqueuedKeyRef.current = key;

    const item: QueuedStageItem = { stage: nextStage, detail, onAfterTyped };
    if (!activeStageRef.current) {
      activeStageRef.current = item;
      isWaitingAtEndRef.current = false;
      setActiveStageMsg(item);
      setTypedCount(0);
    } else {
      stageQueueRef.current.push(item);
      if (isWaitingAtEndRef.current) {
        isWaitingAtEndRef.current = false;
        setQueueTick((t) => t + 1);
      }
    }
  };

  useEffect(() => {
    if (!activeStageMsg) return;

    const fullLine = `Stage: ${activeStageMsg.stage.toUpperCase()} — ${activeStageMsg.detail}`;

    if (typedCount < fullLine.length) {
      isWaitingAtEndRef.current = false;
      const delay = getTypingDelayMs(fullLine, typedCount);
      typeTimerRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        setTypedCount((prev) => prev + 1);
      }, delay);
      return () => {
        if (typeTimerRef.current) {
          window.clearTimeout(typeTimerRef.current);
          typeTimerRef.current = null;
        }
      };
    }

    if (stageQueueRef.current.length > 0) {
      isWaitingAtEndRef.current = false;
      typeTimerRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        const nextItem = stageQueueRef.current.shift() || null;
        if (nextItem) {
          activeStageRef.current = nextItem;
          setActiveStageMsg(nextItem);
          setTypedCount(0);
        }
      }, 480);
      return () => {
        if (typeTimerRef.current) {
          window.clearTimeout(typeTimerRef.current);
          typeTimerRef.current = null;
        }
      };
    }

    isWaitingAtEndRef.current = true;

    if (activeStageMsg.onAfterTyped) {
      typeTimerRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        const cb = activeStageMsg.onAfterTyped;
        activeStageMsg.onAfterTyped = undefined;
        cb?.();
      }, 650);
      return () => {
        if (typeTimerRef.current) {
          window.clearTimeout(typeTimerRef.current);
          typeTimerRef.current = null;
        }
      };
    }
  }, [activeStageMsg, typedCount, queueTick]);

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
    resetStageQueue();
    setStage('idle');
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

  const matchingExistingForParsed = (() => {
    if (!parsed) return null;
    if (mode === 'update' && selectedExisting) return selectedExisting;
    const candidateRegistryId = parsed.id.startsWith(`${publisherHandle}.`)
      ? parsed.id
      : `${publisherHandle}.${parsed.id}`;
    return existingExtensions.find((e) => e.id === parsed.id || e.id === candidateRegistryId) || null;
  })();

  const matchingUnfinishedVersion = (() => {
    if (!parsed || !matchingExistingForParsed) return null;
    const versions = matchingExistingForParsed.versions || [];
    const sameVer = versions.find((v) => v.version === parsed.version);
    if (sameVer && (sameVer.status === 'processing' || sameVer.status === 'failed' || sameVer.status === 'rejected')) {
      return sameVer;
    }
    return null;
  })();

  const isReplacingHiddenOrUnfinished = Boolean(
    parsed &&
      matchingExistingForParsed &&
      (matchingUnfinishedVersion ||
        (matchingExistingForParsed.status === 'hidden' && !matchingExistingForParsed.latest_version)),
  );

  const replacementNotice = (() => {
    if (!parsed || !matchingExistingForParsed || !isReplacingHiddenOrUnfinished) return null;
    const prevStatus =
      matchingUnfinishedVersion?.status ||
      matchingExistingForParsed.latest?.status ||
      matchingExistingForParsed.status ||
      'hidden';
    return `This extension is currently ${prevStatus} (not live in the Store). Publishing v${parsed.version} will replace the previous unfinished attempt — no version bump is needed.`;
  })();

  const versionMismatchError = (() => {
    if (!parsed) return null;
    if (mode === 'update' && selectedExisting) {
      const candidateRegistryId = parsed.id.startsWith(`${publisherHandle}.`)
        ? parsed.id
        : `${publisherHandle}.${parsed.id}`;
      if (parsed.id !== selectedExisting.id && candidateRegistryId !== selectedExisting.id) {
        return `Manifest ID "${parsed.id}" does not match target extension "${selectedExisting.id}".`;
      }
      // Only enforce strictly-greater SemVer against an actively published live version.
      // Hidden / processing / failed / rejected attempts can be replaced with the same version.
      const isLiveActive = selectedExisting.status === 'active';
      const existingVer = isLiveActive ? selectedExisting.latest_version : null;
      if (existingVer && semver.valid(parsed.version) && semver.valid(existingVer)) {
        if (!semver.gt(parsed.version, existingVer)) {
          return `New version (${parsed.version}) must be strictly greater than currently published version (${existingVer}).`;
        }
      }
    }
    return null;
  })();

  const identityErrors: string[] = [];
  if (!isVerifiedPublisher) {
    const displayRes = validatePublisherDisplayName(publisherDisplayName || '', { allowReserved: false });
    if (!displayRes.ok && displayRes.error) {
      identityErrors.push(
        `Your Profile Display Name (${publisherDisplayName || 'unset'}) cannot be used: ${displayRes.error}`,
      );
    }
    if (parsed) {
      const idCheck = validateAndBuildExtensionId(publisherHandle, parsed.id, {
        allowReserved: false,
        allowImitatedPrefix: false,
      });
      if (!idCheck.ok && idCheck.error) {
        identityErrors.push(idCheck.error);
      }
      if (parsed.publisher) {
        const manPubBrand = checkBrandRestriction(parsed.publisher);
        if (manPubBrand.restricted && manPubBrand.reason) {
          identityErrors.push(`Package manifest.publisher "${parsed.publisher}": ${manPubBrand.reason}`);
        }
      }
    }
  }

  const hasProfileIdentityIssue = identityErrors.length > 0;

  const allErrors = [
    ...identityErrors,
    ...(parsed?.validationErrors || []),
    ...(versionMismatchError ? [versionMismatchError] : []),
  ];

  const pollStatus = async (uploadId: string, registryId: string, attempt = 0) => {
    if (attempt > 60) {
      setStage('failed');
      enqueueStage('failed', 'Processing is still running in the background. Refresh your Extensions list shortly.');
      setSubmitFeedback({
        type: 'info',
        text: `Processing is still running in the background (uploadId: ${uploadId}). Refresh your Extensions list in a moment.`,
      });
      return;
    }

    try {
      const res = await fetch(`/api/publish/status?uploadId=${encodeURIComponent(uploadId)}`);
      const statusJson = await parseJsonSafely(res);
      if (!res.ok) throw new Error(statusJson?.error || `Failed to check publish status (${res.status}).`);

      const st = String(statusJson.status || 'processing');
      if (st === 'published') {
        setStage('published');
        setProcessingElapsedSec(null);
        enqueueStage('published', `Published ${statusJson.extId}@${statusJson.version} (SHA-256 verified)`, () => {
          setSubmitFeedback({
            type: 'ok',
            text: `${statusJson.extId} v${statusJson.version} is now live on the Mono Studio Extension Store.`,
          });
          onPublishedSuccess(statusJson.extId || registryId);
        });
        return;
      }

      if (st === 'pending_review') {
        setStage('pending_review');
        setProcessingElapsedSec(null);
        enqueueStage('pending_review', 'Passed automated validation and queued for manual review.', () => {
          setSubmitFeedback({
            type: 'info',
            text: `${statusJson.extId} v${statusJson.version} passed automated validation and is queued for publisher review.`,
          });
          onPublishedSuccess(statusJson.extId || registryId);
        });
        return;
      }

      if (st === 'rejected' || st === 'failed') {
        setStage('failed');
        setProcessingElapsedSec(null);
        enqueueStage('failed', statusJson.rejectionReason || 'Validation rejected.');
        setSubmitFeedback({
          type: 'err',
          text: `Publish ${st}: ${statusJson.rejectionReason || 'The build pipeline rejected this package.'}`,
        });
        return;
      }

      setStage('processing');
      setProcessingElapsedSec(attempt * 3);
      enqueueStage('processing', 'Validating package, computing SHA-256, optimizing icons, and publishing verified package...');
      pollTimerRef.current = window.setTimeout(() => pollStatus(uploadId, registryId, attempt + 1), 3000);
    } catch (err: any) {
      setStage('failed');
      setProcessingElapsedSec(null);
      const errText = err?.message || 'Lost connection while polling publish status.';
      enqueueStage('failed', errText);
      setSubmitFeedback({
        type: 'err',
        text: errText,
      });
    }
  };

  const handlePublish = async () => {
    if (!parsed || allErrors.length > 0 || !isSupabaseConfigured || submitting) return;

    setSubmitFeedback(null);
    resetStageQueue();
    setStage('initializing');
    enqueueStage('initializing', 'Reserving version and requesting signed upload URL...');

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
          manifestPublisher: parsed.publisher || undefined,
          version: parsed.version,
          sizeBytes: parsed.sizeBytes,
          category: categoryOverride,
          changelog: changelogNotes.trim() || undefined,
        }),
      });
      const initJson = await parseJsonSafely(initRes);
      if (!initRes.ok) {
        const errObj = new Error(initJson?.error || `Failed to initialize publish (${initRes.status}).`) as Error & {
          suggestProfileFix?: boolean;
          code?: string;
        };
        errObj.suggestProfileFix = Boolean(initJson?.suggestProfileFix);
        errObj.code = initJson?.code;
        throw errObj;
      }

      if (initJson.replacedPrevious && initJson.notice) {
        setSubmitFeedback({
          type: 'info',
          text: initJson.notice,
        });
      }

      // Step 2: Direct PUT of .msxt archive to signed incoming storage URL
      setStage('uploading');
      enqueueStage('uploading', `Uploading ${parsed.sizeFormatted} directly to isolated incoming storage...`);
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

      // Step 3: POST /api/publish/finalize -> dispatches automated verification worker
      setStage('finalizing');
      enqueueStage('finalizing', 'Dispatching automated validation & release pipeline...');
      const finRes = await fetch('/api/publish/finalize', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uploadId: initJson.uploadId }),
      });
      const finJson = await parseJsonSafely(finRes);
      if (!finRes.ok) {
        throw new Error(finJson?.error || `Failed to finalize publish (${finRes.status}).`);
      }

      // Step 4: Poll /api/publish/status until terminal state
      setStage('processing');
      enqueueStage('processing', 'Build worker running: zip safety scan, secret scan, icon optimization, and package verification...');
      pollTimerRef.current = window.setTimeout(
        () => pollStatus(initJson.uploadId, initJson.registryId, 1),
        2500,
      );
    } catch (err: any) {
      setStage('failed');
      setProcessingElapsedSec(null);
      const errText = err?.message || 'Publish failed. Please check your manifest and try again.';
      const suggestFix =
        Boolean(err?.suggestProfileFix) ||
        isProfileIdentityRestrictionError(errText, err?.code);
      enqueueStage('failed', errText);
      setSubmitFeedback({
        type: 'err',
        text: errText,
        suggestProfileFix: suggestFix,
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
            <h2 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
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
            <div style={{ fontSize: '14px', fontWeight: 600, color: DS.textStrong }}>
              Inspecting archive contents and resolving NLS strings...
            </div>
          ) : parsed ? (
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: DS.textStrong, marginBottom: '4px' }}>
                {parsed.fileName}
              </div>
              <div style={{ fontSize: '12px', fontFamily: DS.fontMono, color: DS.textMuted, fontVariantNumeric: 'tabular-nums' }}>
                {parsed.id} · v{parsed.version} · {parsed.sizeFormatted} · {parsed.fileCount} files — Click or drop another package to replace
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: DS.textStrong, marginBottom: '6px' }}>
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
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: DS.textStrong }}>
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

          {replacementNotice && allErrors.length === 0 && (
            <div
              style={{
                padding: '12px 16px',
                background: DS.accentDim,
                border: `1px solid ${DS.accentBorder}`,
                borderRadius: DS.radius2,
                color: DS.text,
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              <strong style={{ color: DS.accent }}>Replacing unfinished upload:</strong> {replacementNotice}
            </div>
          )}

          {allErrors.length > 0 && (
            <div
              style={{
                padding: '14px 16px',
                background: DS.dangerDim,
                border: `1px solid ${DS.danger}`,
                borderRadius: DS.radius2,
                color: DS.danger,
                fontSize: '13px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {allErrors.map((err) => (
                  <div key={err}>• {err}</div>
                ))}
              </div>
              {hasProfileIdentityIssue && (
                <div
                  style={{
                    marginTop: '4px',
                    paddingTop: '10px',
                    borderTop: `1px solid ${DS.dangerBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px',
                    color: DS.text,
                    fontSize: '12px',
                  }}
                >
                  <span>
                    Suggestion: Open your Profile Settings to update your Publisher Name and Namespace ID to a unique, non-Mono Studio identifier.
                  </span>
                  {onGoToProfileSettings ? (
                    <button
                      type="button"
                      onClick={onGoToProfileSettings}
                      className="ds-btn ds-btn-primary"
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      Go to Profile Settings →
                    </button>
                  ) : (
                    <Link
                      to="/publisher?tab=settings"
                      className="ds-btn ds-btn-primary"
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      Go to Profile Settings →
                    </Link>
                  )}
                </div>
              )}
            </div>
          )}

          {parsed.validationWarnings.length > 0 && (
            <div
              style={{
                padding: '12px 16px',
                background: DS.warningDim,
                border: `1px solid ${DS.warningBorder}`,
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

          {stage !== 'idle' && activeStageMsg && (() => {
            const prefix = 'Stage: ';
            const stageLabel = activeStageMsg.stage.toUpperCase();
            const fullLine = `${prefix}${stageLabel} — ${activeStageMsg.detail}`;
            const visiblePrefix = fullLine.slice(0, Math.min(typedCount, prefix.length));
            const visibleStage = fullLine.slice(prefix.length, Math.min(typedCount, prefix.length + stageLabel.length));
            const visibleRest = fullLine.slice(prefix.length + stageLabel.length, typedCount);
            const isTypingLine = typedCount < fullLine.length;
            const showCursor = isTypingLine || submitting;
            const displayedStage = activeStageMsg.stage;

            return (
              <div
                aria-live="polite"
                style={{
                  padding: '12px 16px',
                  minHeight: '44px',
                  background: DS.stageBg,
                  border: `1px solid ${DS.stageBorder}`,
                  borderRadius: '2px',
                  fontSize: '12px',
                  lineHeight: 1.55,
                  fontFamily: DS.fontMono,
                  color:
                    displayedStage === 'failed'
                      ? DS.danger
                      : displayedStage === 'published'
                        ? DS.success
                        : DS.text,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ minWidth: 0, wordBreak: 'break-word' }}>
                  <span>{visiblePrefix}</span>
                  {visibleStage && (
                    <strong style={{ color: displayedStage === 'failed' ? DS.danger : displayedStage === 'published' ? DS.success : DS.textStrong }}>
                      {visibleStage}
                    </strong>
                  )}
                  <span>{visibleRest}</span>
                  {showCursor && (
                    <span aria-hidden="true" className="ds-type-cursor">
                      ▍
                    </span>
                  )}
                </div>
                {displayedStage === 'processing' && !isTypingLine && processingElapsedSec !== null && (
                  <span style={{ color: DS.textMuted, fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
                    {processingElapsedSec}s
                  </span>
                )}
              </div>
            );
          })()}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '6px' }}>
            <div style={{ fontSize: '12px', color: DS.textMuted, flex: '1 1 280px' }}>
              {submitFeedback && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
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
                  {submitFeedback.suggestProfileFix && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span style={{ color: DS.text }}>
                        Update your publisher name or namespace ID in Profile Settings:
                      </span>
                      {onGoToProfileSettings ? (
                        <button
                          type="button"
                          onClick={onGoToProfileSettings}
                          className="ds-btn ds-btn-primary"
                          style={{ padding: '5px 12px', fontSize: '12px' }}
                        >
                          Fix in Profile Settings →
                        </button>
                      ) : (
                        <Link
                          to="/publisher?tab=settings"
                          className="ds-btn ds-btn-primary"
                          style={{ padding: '5px 12px', fontSize: '12px' }}
                        >
                          Fix in Profile Settings →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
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
                  : isReplacingHiddenOrUnfinished
                    ? `Replace & Publish v${parsed.version}`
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
