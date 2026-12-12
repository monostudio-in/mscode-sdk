import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useHistory, useLocation } from '@docusaurus/router';
import { useAuth, supabase, isSupabaseConfigured, type PublisherProfile } from '@site/src/hooks/useAuth';
import { DS, GLOBAL_CSS } from '@site/src/components/publisher/_ds';
import { ExtensionPreviewPane, type ExtensionVersionSummary } from '@site/src/components/publisher/ExtensionPreviewPane';
import { PublishDropzonePanel, type PublisherExtensionRow } from '@site/src/components/publisher/PublishDropzonePanel';
import { PublisherSettingsPanel } from '@site/src/components/publisher/PublisherSettingsPanel';
import { PublisherOnboardingWizard } from '@site/src/components/publisher/PublisherOnboardingWizard';
import { resolveNlsString } from '@site/src/utils/nlsResolver';

type ConsoleTab = 'extensions' | 'publish' | 'settings';
type SortKey = 'downloads' | 'updated' | 'name' | 'rating';

const CATEGORIES = ['All', 'Language Support', 'Themes', 'Formatters', 'Linters', 'Snippets', 'AI', 'Debuggers', 'Other'];

const NavIcons = {
  Box: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  Upload: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  Settings: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
};

export default function PublisherDashboard() {
  const { user, profile, isNewAccount, setIsNewAccount, loading: authLoading, signInWithGitHub, signInWithGoogle, signOut } = useAuth();
  const location = useLocation();
  const history = useHistory();
  const homeUrl = useBaseUrl('/');
  const monoCardUrl = useBaseUrl('/img/mono-social-card.png');

  const [profileOverride, setProfileOverride] = useState<PublisherProfile | null>(null);
  const activeProfile = profileOverride || profile;
  const [hasLoadedExtensions, setHasLoadedExtensions] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<ConsoleTab>('extensions');
  const [extensions, setExtensions] = useState<PublisherExtensionRow[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(false);
  const [listError, setListError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortKey>('downloads');

  const [selectedExtId, setSelectedExtId] = useState<string | null>(null);
  const [updateTargetId, setUpdateTargetId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [yankReason, setYankReason] = useState<string>('');

  const locale = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    const idParam = params.get('id');
    if (tabParam === 'publish' || tabParam === 'settings' || tabParam === 'extensions') {
      setActiveTab(tabParam);
    }
    if (idParam) {
      setSelectedExtId(idParam);
    }
  }, [location.search]);

  const publisherHandle = useMemo(() => {
    if (activeProfile?.publisher_id) return activeProfile.publisher_id;
    const metaUser = user?.user_metadata?.user_name;
    if (typeof metaUser === 'string' && metaUser.trim()) return metaUser.trim().toLowerCase();
    if (user?.id) return `user-${user.id.split('-')[0]}`;
    return '';
  }, [activeProfile?.publisher_id, user]);

  const fetchPublisherExtensions = useCallback(async () => {
    if (!isSupabaseConfigured || !user?.id) {
      setExtensions([]);
      return;
    }

    setLoadingList(true);
    setListError(null);
    try {
      const { data: extRows, error: extErr } = await supabase
        .from('extensions')
        .select('id, name, publisher, owner_id, latest_version, status, category, short_description, downloads_total, rating_avg, rating_count, icon_url, icon_url_large, is_verified, tags, created_at, updated_at')
        .eq('owner_id', user.id)
        .neq('status', 'removed')
        .order('updated_at', { ascending: false });

      if (extErr) throw extErr;
      const list = (extRows || []) as PublisherExtensionRow[];
      const ids = list.map((e) => e.id);

      const versionsByExt = new Map<string, any[]>();
      if (ids.length > 0) {
        const { data: verRows } = await supabase
          .from('extension_versions')
          .select('ext_id, version, status, sha256, size_bytes, min_app_version, yanked_reason, rejection_reason, readme, changelog, license, manifest, manifest_nls, published_at, release_tag, created_at')
          .in('ext_id', ids)
          .order('created_at', { ascending: false });

        for (const v of verRows || []) {
          const arr = versionsByExt.get(v.ext_id) || [];
          arr.push(v);
          versionsByExt.set(v.ext_id, arr);
        }
      }

      const hydrated: PublisherExtensionRow[] = list.map((ext) => {
        const vers = versionsByExt.get(ext.id) || [];
        const latest =
          vers.find((v) => v.version === ext.latest_version) ||
          vers.find((v) => v.status === 'published') ||
          vers[0];
        const resolvedName = resolveNlsString(ext.name, latest?.manifest_nls, locale, ext.id) || ext.id;
        const resolvedDesc = resolveNlsString(ext.short_description, latest?.manifest_nls, locale, ext.id);
        return {
          ...ext,
          name: resolvedName,
          short_description: resolvedDesc,
          latest,
          versions: vers.map((v) => ({
            version: v.version,
            status: v.status,
            sha256: v.sha256,
            size_bytes: v.size_bytes,
            min_app_version: v.min_app_version,
            yanked_reason: v.yanked_reason,
            rejection_reason: v.rejection_reason,
            published_at: v.published_at || v.created_at,
            release_tag: v.release_tag,
          })) as ExtensionVersionSummary[],
        };
      });

      setExtensions(hydrated);
    } catch (err: any) {
      setListError(err?.message || 'Failed to load published extensions.');
    } finally {
      setLoadingList(false);
      setHasLoadedExtensions(true);
    }
  }, [user?.id, locale]);

  useEffect(() => {
    if (user?.id) {
      fetchPublisherExtensions();
    } else {
      setHasLoadedExtensions(false);
    }
  }, [user?.id, fetchPublisherExtensions]);

  const callLifecycleApi = async (payload: { action: 'yank' | 'unyank' | 'cancel' | 'delete'; extId: string; version?: string; reason?: string }) => {
    const key = `${payload.action}:${payload.extId}:${payload.version || ''}`;
    setBusyAction(key);
    setListError(null);
    setActionNotice(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) throw new Error('Active browser session required.');

      const res = await fetch('/api/extensions/lifecycle', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || `Lifecycle action "${payload.action}" failed (${res.status}).`);

      if (payload.action === 'delete') {
        setExtensions((prev) => prev.filter((item) => item.id !== payload.extId));
        if (selectedExtId === payload.extId) setSelectedExtId(null);
        setConfirmDeleteId(null);
        setActionNotice(`Removed "${payload.extId}" from the Store and queued artifact cleanup.`);
      } else if (payload.action === 'cancel') {
        setActionNotice(`Cancelled stuck processing job for ${payload.extId}@${payload.version}. You can now retry publishing.`);
        await fetchPublisherExtensions();
      } else {
        setYankReason('');
        setActionNotice(
          payload.action === 'yank'
            ? `Yanked ${payload.extId}@${payload.version}. New installs are blocked.`
            : `Restored ${payload.extId}@${payload.version} to published status.`,
        );
        await fetchPublisherExtensions();
      }
    } catch (err: any) {
      setListError(err?.message || 'Lifecycle update failed.');
    } finally {
      setBusyAction(null);
    }
  };

  const metrics = useMemo(() => {
    const count = extensions.length;
    const totalDownloads = extensions.reduce((acc, item) => acc + Number(item.downloads_total || 0), 0);
    const rated = extensions.filter((item) => Number(item.rating_count || 0) > 0);
    const avgRating =
      rated.length > 0
        ? rated.reduce((acc, item) => acc + Number(item.rating_avg || 0), 0) / rated.length
        : 0;

    let latestLabel = 'No releases yet';
    let latestVersion = '—';
    if (extensions.length > 0) {
      const sortedByDate = [...extensions].sort((a, b) => {
        const da = new Date(a.updated_at || a.created_at || 0).getTime();
        const db = new Date(b.updated_at || b.created_at || 0).getTime();
        return db - da;
      });
      const top = sortedByDate[0];
      latestVersion = top.latest_version ? `v${top.latest_version}` : '—';
      latestLabel = top.name;
    }

    return { count, totalDownloads, avgRating, latestVersion, latestLabel };
  }, [extensions]);

  const filteredExtensions = useMemo(() => {
    let list = [...extensions];
    if (categoryFilter !== 'All') {
      list = list.filter((e) => (e.category || 'Other').toLowerCase() === categoryFilter.toLowerCase());
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          (e.short_description || '').toLowerCase().includes(q),
      );
    }
    list.sort((a, b) => {
      if (sortBy === 'downloads') return (b.downloads_total || 0) - (a.downloads_total || 0);
      if (sortBy === 'rating') return (b.rating_avg || 0) - (a.rating_avg || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return new Date(b.updated_at || b.created_at || 0).getTime() - new Date(a.updated_at || a.created_at || 0).getTime();
    });
    return list;
  }, [extensions, categoryFilter, search, sortBy]);

  const selectedExtension = useMemo(
    () => extensions.find((e) => e.id === selectedExtId) || null,
    [extensions, selectedExtId],
  );

  const handleCopyId = (id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const openPublishForNew = () => {
    setUpdateTargetId(null);
    setActiveTab('publish');
  };

  const openPublishForUpdate = (extId: string) => {
    setUpdateTargetId(extId);
    setActiveTab('publish');
  };

  const formatDate = (iso?: string) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString();
  };

  const tabHeading: Record<ConsoleTab, { title: string; subtitle: string }> = {
    extensions: {
      title: selectedExtension ? selectedExtension.name : 'Published Extensions',
      subtitle: selectedExtension
        ? `Manage releases, yank/restore versions, and inspect store listing for ${selectedExtension.id}.`
        : 'Monitor downloads, inspect listings, push verified updates, and manage extension lifecycles.',
    },
    publish: {
      title: updateTargetId ? 'Push Extension Update' : 'Publish Extension Package',
      subtitle: 'Upload a .msxt archive through the signed validation & release pipeline.',
    },
    settings: {
      title: 'Publisher Settings & CLI Tokens',
      subtitle: 'Manage your publisher namespace profile and server-issued MSCE CLI publish tokens.',
    },
  };

  return (
    <Layout
      title="Publisher Console | Mono Studio"
      description="Manage your Mono Studio extensions, publish updates, yank versions, and mint CLI publish tokens."
    >
      <style>{GLOBAL_CSS}</style>

      <div className="ds-page">
        {authLoading ? (
          <div style={{ maxWidth: '520px', margin: '0 auto', padding: '96px 20px', textAlign: 'center', color: DS.textMuted }}>
            Checking publisher authentication session...
          </div>
        ) : !isSupabaseConfigured ? (
          <main style={{ maxWidth: '680px', margin: '0 auto', padding: '72px 20px' }}>
            <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius3, padding: '32px' }}>
              <div style={{ fontFamily: DS.fontMono, fontSize: '12px', color: DS.accent, marginBottom: '8px' }}>
                Mono Studio Registry
              </div>
              <h1 style={{ fontSize: '26px', fontWeight: 800, color: DS.textStrong, marginBottom: '12px' }}>
                Publisher Console
              </h1>
              <p style={{ color: DS.textMuted, lineHeight: 1.65, marginBottom: '20px' }}>
                Configure <code>SUPABASE_URL</code> and <code>SUPABASE_PUBLISHABLE_KEY</code> in{' '}
                <code>docs-site/.env</code> to enable browser sign-in, extension publishing, and CLI token management.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/store" className="ds-btn ds-btn-primary">
                  Browse Extension Store
                </Link>
                <Link to="/docs/build/build-package-publish" className="ds-btn ds-btn-ghost">
                  Packaging &amp; CLI Docs
                </Link>
              </div>
            </div>
          </main>
        ) : !user ? (
          <main style={{ maxWidth: '540px', margin: '0 auto', padding: '72px 20px' }}>
            <div
              style={{
                background: DS.surface,
                border: `1px solid ${DS.border}`,
                borderRadius: DS.radius3,
                overflow: 'hidden',
              }}
            >
              <div style={{ height: '148px', position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${DS.border}`, background: '#090b0f' }}>
                <img
                  src={monoCardUrl}
                  alt="Mono Studio"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(9,11,15,0.15) 0%, rgba(9,11,15,0.88) 100%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '16px 32px',
                  }}
                >
                  <div style={{ fontFamily: DS.fontMono, fontSize: '12px', color: '#93c5fd', fontWeight: 600 }}>
                    Mono Studio Ecosystem
                  </div>
                </div>
              </div>

              <div style={{ padding: '28px 32px 32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, margin: '0 0 10px' }}>
                  Publisher Console
                </h1>
                <p style={{ color: DS.textMuted, fontSize: '14px', lineHeight: 1.6, margin: '0 0 28px' }}>
                  Sign in to publish <code>.msxt</code> packages, manage release versions, and generate scoped CLI tokens.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                  <button
                    type="button"
                    onClick={signInWithGitHub}
                    className="ds-btn ds-btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '11px 16px' }}
                  >
                    Continue with GitHub
                  </button>
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    className="ds-btn ds-btn-ghost"
                    style={{ width: '100%', justifyContent: 'center', padding: '11px 16px' }}
                  >
                    Continue with Google
                  </button>
                </div>

                <div
                  style={{
                    paddingTop: '18px',
                    borderTop: `1px solid ${DS.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                    fontSize: '13px',
                  }}
                >
                  <Link to="/store" style={{ color: DS.textMuted }}>
                    Browse Store
                  </Link>
                  <Link to="/docs/build/build-package-publish" style={{ color: DS.accent }}>
                    MSCE CLI Guide
                  </Link>
                </div>
              </div>
            </div>
          </main>
        ) : isNewAccount && (!hasLoadedExtensions || extensions.length === 0) ? (
          !hasLoadedExtensions ? (
            <div style={{ maxWidth: '520px', margin: '0 auto', padding: '96px 20px', textAlign: 'center', color: DS.textMuted }}>
              Preparing your Mono Studio publisher setup...
            </div>
          ) : (
            <PublisherOnboardingWizard
              user={user}
              profile={activeProfile}
              onProfileSaved={(updated) => setProfileOverride(updated)}
              onCompleted={() => {
                setIsNewAccount(false);
                history.push(homeUrl);
              }}
            />
          )
        ) : (
          <div className="ms-pub-shell">
            {/* ── Left Workspace Sidebar ── */}
            <aside className="ms-pub-sidebar">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 10px 16px',
                    marginBottom: '12px',
                    borderBottom: `1px solid ${DS.border}`,
                  }}
                >
                  {activeProfile?.avatar_url ? (
                    <img
                      src={activeProfile.avatar_url}
                      alt={activeProfile.display_name || publisherHandle}
                      referrerPolicy="no-referrer"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: `1px solid ${DS.borderBright}`,
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: DS.accentDim,
                        border: `1px solid ${DS.accentBorder}`,
                        color: DS.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '14px',
                        flexShrink: 0,
                      }}
                    >
                      {(activeProfile?.display_name || publisherHandle || 'P').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: DS.textStrong, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {activeProfile?.display_name || publisherHandle}
                    </div>
                    <div style={{ fontSize: '12px', fontFamily: DS.fontMono, color: DS.textMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      @{publisherHandle}
                    </div>
                  </div>
                </div>

                <nav aria-label="Publisher Console Navigation" className="ms-pub-nav-list">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('extensions');
                      setSelectedExtId(null);
                    }}
                    className={`ms-pub-nav-btn ${activeTab === 'extensions' ? 'is-active' : ''}`}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                      {NavIcons.Box}
                      <span>Extensions</span>
                    </span>
                    <span style={{ fontFamily: DS.fontMono, fontSize: '11px', color: activeTab === 'extensions' ? DS.textStrong : DS.textMuted, fontVariantNumeric: 'tabular-nums' }}>
                      {metrics.count}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={openPublishForNew}
                    className={`ms-pub-nav-btn ${activeTab === 'publish' ? 'is-active' : ''}`}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                      {NavIcons.Upload}
                      <span>Publish / Update</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`ms-pub-nav-btn ${activeTab === 'settings' ? 'is-active' : ''}`}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                      {NavIcons.Settings}
                      <span>Settings &amp; Tokens</span>
                    </span>
                  </button>
                </nav>
              </div>

              <div
                className="ms-pub-sidebar-footer"
                style={{
                  paddingTop: '16px',
                  borderTop: `1px solid ${DS.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '12px',
                }}
              >
                <Link to="/store" style={{ color: DS.textMuted, padding: '4px 8px' }}>
                  Extension Store
                </Link>
                <Link to="/docs/build/build-package-publish" style={{ color: DS.textMuted, padding: '4px 8px' }}>
                  MSCE CLI Documentation
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '4px 8px',
                    textAlign: 'left',
                    color: DS.danger,
                    fontSize: '12px',
                    fontFamily: DS.fontSans,
                    cursor: 'pointer',
                  }}
                >
                  Sign Out
                </button>
              </div>
            </aside>

            {/* ── Main Content Workspace ── */}
            <main className="ms-pub-main">
              <header
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '16px',
                  marginBottom: '24px',
                  paddingBottom: '20px',
                  borderBottom: `1px solid ${DS.border}`,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <h1 style={{ margin: '0 0 6px', fontSize: '24px', fontWeight: 800, color: DS.textStrong, letterSpacing: '-0.02em' }}>
                    {tabHeading[activeTab].title}
                  </h1>
                  <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
                    {tabHeading[activeTab].subtitle}
                  </p>
                </div>

                {activeTab === 'extensions' && !selectedExtension && (
                  <button type="button" onClick={openPublishForNew} className="ds-btn ds-btn-primary">
                    {NavIcons.Upload}
                    <span>Publish Extension</span>
                  </button>
                )}
              </header>

              {actionNotice && (
                <div style={{ padding: '12px 16px', background: DS.bg, border: `1px solid ${DS.success}`, borderRadius: DS.radius2, color: DS.success, fontSize: '13px', marginBottom: '18px' }}>
                  {actionNotice}
                </div>
              )}

              {listError && (
                <div style={{ padding: '12px 16px', background: DS.dangerDim, border: `1px solid ${DS.danger}`, borderRadius: DS.radius2, color: DS.danger, fontSize: '13px', marginBottom: '18px' }}>
                  {listError}
                </div>
              )}

              {/* ═══════════════ TAB 1: EXTENSIONS & LIFECYCLE ═══════════════ */}
              {activeTab === 'extensions' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {selectedExtension ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedExtId(null);
                            setConfirmDeleteId(null);
                          }}
                          className="ds-btn ds-btn-ghost"
                        >
                          ← Back to Extensions
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <Link to={`/store/item?id=${encodeURIComponent(selectedExtension.id)}`} className="ds-btn ds-btn-ghost">
                            View in Store
                          </Link>
                          <button
                            type="button"
                            onClick={() => openPublishForUpdate(selectedExtension.id)}
                            className="ds-btn ds-btn-primary"
                          >
                            Push Update
                          </button>

                          {confirmDeleteId === selectedExtension.id ? (
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                              <button
                                type="button"
                                disabled={Boolean(busyAction)}
                                onClick={() =>
                                  callLifecycleApi({
                                    action: 'delete',
                                    extId: selectedExtension.id,
                                    reason: 'Removed by publisher from console.',
                                  })
                                }
                                className="ds-btn ds-btn-danger"
                              >
                                {busyAction?.startsWith('delete:') ? 'Removing...' : 'Confirm Remove'}
                              </button>
                              <button type="button" onClick={() => setConfirmDeleteId(null)} className="ds-btn ds-btn-ghost">
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(selectedExtension.id)}
                              className="ds-btn ds-btn-danger"
                            >
                              Delete Extension
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Version Lifecycle Table (Yank / Unyank) */}
                      {selectedExtension.versions && selectedExtension.versions.length > 0 && (
                        <section style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius3, padding: '20px 24px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
                            <div>
                              <h3 style={{ margin: '0 0 2px', fontSize: '15px', fontWeight: 700, color: DS.textStrong }}>
                                Release Versions &amp; Lifecycle
                              </h3>
                              <p style={{ margin: 0, fontSize: '12px', color: DS.textMuted }}>
                                Published versions are immutable. Yank a broken release to block new installs, or unyank to restore it.
                              </p>
                            </div>
                            <input
                              type="text"
                              className="ds-input"
                              style={{ width: '260px', padding: '6px 10px', fontSize: '12px' }}
                              placeholder="Optional yank reason..."
                              value={yankReason}
                              onChange={(e) => setYankReason(e.target.value)}
                            />
                          </div>

                          <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                              <thead>
                                <tr style={{ borderBottom: `1px solid ${DS.border}`, textAlign: 'left', color: DS.textMuted, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                  <th style={{ padding: '9px 12px' }}>Version</th>
                                  <th style={{ padding: '9px 12px' }}>Status</th>
                                  <th style={{ padding: '9px 12px' }}>SHA-256</th>
                                  <th style={{ padding: '9px 12px' }}>Published</th>
                                  <th style={{ padding: '9px 12px', textAlign: 'right' }}>Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedExtension.versions.map((ver, idx) => (
                                  <tr key={ver.version} style={{ borderTop: idx > 0 ? `1px solid ${DS.border}` : 'none' }}>
                                    <td style={{ padding: '10px 12px', fontFamily: DS.fontMono, fontWeight: 600, color: DS.textStrong }}>
                                      v{ver.version}
                                    </td>
                                    <td
                                      style={{
                                        padding: '10px 12px',
                                        fontFamily: DS.fontMono,
                                        color:
                                          ver.status === 'published'
                                            ? DS.success
                                            : ver.status === 'failed' || ver.status === 'rejected'
                                              ? DS.danger
                                              : ver.status === 'yanked' || ver.status === 'processing'
                                                ? DS.warning
                                                : DS.textMuted,
                                      }}
                                    >
                                      <div>{ver.status}</div>
                                      {ver.rejection_reason && (ver.status === 'failed' || ver.status === 'rejected') && (
                                        <div style={{ fontSize: '11px', color: DS.textMuted, fontFamily: DS.fontSans, marginTop: '2px', maxWidth: '280px' }}>
                                          {ver.rejection_reason}
                                        </div>
                                      )}
                                    </td>
                                    <td style={{ padding: '10px 12px', fontFamily: DS.fontMono, color: DS.textMuted }}>
                                      {ver.sha256 ? `${ver.sha256.slice(0, 14)}…` : '—'}
                                    </td>
                                    <td style={{ padding: '10px 12px', fontFamily: DS.fontMono, color: DS.textMuted }}>
                                      {formatDate(ver.published_at || undefined)}
                                    </td>
                                    <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                                      {ver.status === 'published' ? (
                                        <button
                                          type="button"
                                          disabled={Boolean(busyAction)}
                                          onClick={() =>
                                            callLifecycleApi({
                                              action: 'yank',
                                              extId: selectedExtension.id,
                                              version: ver.version,
                                              reason: yankReason.trim() || 'Yanked by publisher.',
                                            })
                                          }
                                          className="ds-btn ds-btn-danger"
                                          style={{ padding: '4px 10px', fontSize: '11px' }}
                                        >
                                          Yank
                                        </button>
                                      ) : ver.status === 'yanked' ? (
                                        <button
                                          type="button"
                                          disabled={Boolean(busyAction)}
                                          onClick={() =>
                                            callLifecycleApi({
                                              action: 'unyank',
                                              extId: selectedExtension.id,
                                              version: ver.version,
                                            })
                                          }
                                          className="ds-btn ds-btn-ghost"
                                          style={{ padding: '4px 10px', fontSize: '11px' }}
                                        >
                                          Unyank
                                        </button>
                                      ) : ver.status === 'processing' ? (
                                        <button
                                          type="button"
                                          disabled={Boolean(busyAction)}
                                          onClick={() =>
                                            callLifecycleApi({
                                              action: 'cancel',
                                              extId: selectedExtension.id,
                                              version: ver.version,
                                              reason: 'Cancelled stuck build from Publisher Console.',
                                            })
                                          }
                                          className="ds-btn ds-btn-danger"
                                          style={{ padding: '4px 10px', fontSize: '11px' }}
                                        >
                                          {busyAction === `cancel:${selectedExtension.id}:${ver.version}` ? 'Cancelling...' : 'Cancel'}
                                        </button>
                                      ) : (
                                        <span style={{ color: DS.textFaint }}>—</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </section>
                      )}

                      <ExtensionPreviewPane
                        data={{
                          id: selectedExtension.id,
                          name: selectedExtension.name,
                          publisher: selectedExtension.publisher,
                          publisherDisplayName: activeProfile?.display_name || selectedExtension.publisher,
                          version: selectedExtension.latest?.version || selectedExtension.latest_version || '0.0.0',
                          category: selectedExtension.category,
                          description: selectedExtension.short_description,
                          downloads: selectedExtension.downloads_total,
                          rating: selectedExtension.rating_avg,
                          ratingCount: selectedExtension.rating_count,
                          sizeBytes: selectedExtension.latest?.size_bytes ?? undefined,
                          sha256: selectedExtension.latest?.sha256 ?? undefined,
                          minAppVersion: selectedExtension.latest?.min_app_version ?? undefined,
                          versionStatus: selectedExtension.latest?.status,
                          yankedReason: selectedExtension.latest?.yanked_reason ?? undefined,
                          icon: selectedExtension.icon_url_large || selectedExtension.icon_url,
                          readme: selectedExtension.latest?.readme ?? undefined,
                          changelog: selectedExtension.latest?.changelog ?? undefined,
                          license: selectedExtension.latest?.license ?? undefined,
                          activates: selectedExtension.latest?.manifest?.activates,
                          tags: selectedExtension.tags,
                          contributes: selectedExtension.latest?.manifest?.contributes,
                          manifestNls: selectedExtension.latest?.manifest_nls ?? undefined,
                          versions: selectedExtension.versions,
                          updatedAt: selectedExtension.updated_at || selectedExtension.created_at,
                          isVerified: selectedExtension.is_verified,
                        }}
                      />
                    </div>
                  ) : (
                    <>
                      <section aria-label="Portfolio summary" className="ms-kpi-grid">
                        <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '18px 20px' }}>
                          <div className="ds-label" style={{ marginBottom: '8px' }}>Published Extensions</div>
                          <div style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                            {metrics.count}
                          </div>
                          <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted }}>Packages under @{publisherHandle}</div>
                        </div>

                        <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '18px 20px' }}>
                          <div className="ds-label" style={{ marginBottom: '8px' }}>Total Downloads</div>
                          <div style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                            {metrics.totalDownloads.toLocaleString()}
                          </div>
                          <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted }}>Deduplicated installs across catalog</div>
                        </div>

                        <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '18px 20px' }}>
                          <div className="ds-label" style={{ marginBottom: '8px' }}>Average Rating</div>
                          <div style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                            {metrics.avgRating > 0 ? metrics.avgRating.toFixed(1) : '—'}
                          </div>
                          <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted }}>Out of 5.0 user reviews</div>
                        </div>

                        <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '18px 20px' }}>
                          <div className="ds-label" style={{ marginBottom: '8px' }}>Latest Release</div>
                          <div style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                            {metrics.latestVersion}
                          </div>
                          <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {metrics.latestLabel}
                          </div>
                        </div>
                      </section>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ flex: '1 1 260px', maxWidth: '420px' }}>
                          <input
                            type="text"
                            className="ds-input"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Filter extensions by name, ID, or summary..."
                          />
                        </div>

                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                          <select
                            aria-label="Filter by category"
                            className="ds-input"
                            style={{ width: '165px' }}
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
                            ))}
                          </select>

                          <select
                            aria-label="Sort extensions"
                            className="ds-input"
                            style={{ width: '175px' }}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortKey)}
                          >
                            <option value="downloads">Sort: Most Downloads</option>
                            <option value="updated">Sort: Recently Updated</option>
                            <option value="name">Sort: Name (A–Z)</option>
                            <option value="rating">Sort: Highest Rated</option>
                          </select>
                        </div>
                      </div>

                      {loadingList ? (
                        <div style={{ padding: '48px 24px', background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius3, textAlign: 'center', color: DS.textMuted, fontSize: '13px' }}>
                          Loading your published extensions...
                        </div>
                      ) : extensions.length === 0 ? (
                        <div style={{ padding: '56px 24px', background: DS.surface, border: `1px dashed ${DS.borderBright}`, borderRadius: DS.radius3, textAlign: 'center' }}>
                          <h3 style={{ margin: '0 0 8px', fontSize: '17px', fontWeight: 700, color: DS.textStrong }}>
                            No extensions published under @{publisherHandle} yet
                          </h3>
                          <p style={{ margin: '0 0 20px', fontSize: '13px', color: DS.textMuted }}>
                            Upload a packaged <code>.msxt</code> file directly here or publish from the CLI using a token from Settings.
                          </p>
                          <button type="button" onClick={openPublishForNew} className="ds-btn ds-btn-primary">
                            Publish Your First Extension
                          </button>
                        </div>
                      ) : filteredExtensions.length === 0 ? (
                        <div style={{ padding: '40px 24px', background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius3, textAlign: 'center', color: DS.textMuted, fontSize: '13px' }}>
                          No extensions match your current filter.
                        </div>
                      ) : (
                        <div style={{ background: DS.surface, border: `1px solid ${DS.border}`, borderRadius: DS.radius3, overflowX: 'auto' }}>
                          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                            <thead>
                              <tr style={{ borderBottom: `1px solid ${DS.border}`, textAlign: 'left', color: DS.textMuted, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                <th style={{ padding: '12px 16px' }}>Extension</th>
                                <th style={{ padding: '12px 14px' }}>Version</th>
                                <th style={{ padding: '12px 14px' }}>Status</th>
                                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Downloads</th>
                                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Rating</th>
                                <th style={{ padding: '12px 14px' }}>Updated</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredExtensions.map((ext, idx) => (
                                <tr key={ext.id} className="ms-table-row" style={{ borderTop: idx > 0 ? `1px solid ${DS.border}` : 'none' }}>
                                  <td style={{ padding: '14px 16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '220px' }}>
                                      {ext.icon_url ? (
                                        <img
                                          src={ext.icon_url}
                                          alt={ext.name}
                                          referrerPolicy="no-referrer"
                                          style={{ width: '36px', height: '36px', borderRadius: '8px', objectFit: 'cover', border: `1px solid ${DS.border}`, background: DS.surface3, flexShrink: 0 }}
                                        />
                                      ) : (
                                        <div
                                          style={{
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '8px',
                                            background: DS.surface3,
                                            border: `1px solid ${DS.borderBright}`,
                                            color: DS.accent,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 700,
                                            fontSize: '15px',
                                            flexShrink: 0,
                                          }}
                                        >
                                          {ext.name.charAt(0).toUpperCase()}
                                        </div>
                                      )}
                                      <div style={{ minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, color: DS.textStrong, lineHeight: 1.3 }}>{ext.name}</div>
                                        <div style={{ fontFamily: DS.fontMono, fontSize: '11px', color: DS.textMuted }}>{ext.id}</div>
                                      </div>
                                    </div>
                                  </td>

                                  <td style={{ padding: '14px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textStrong }}>
                                    {ext.latest_version ? `v${ext.latest_version}` : '—'}
                                  </td>

                                  <td style={{ padding: '14px 14px', fontFamily: DS.fontMono, fontSize: '12px', color: ext.status === 'active' ? DS.success : DS.textMuted }}>
                                    {ext.status || 'active'}
                                  </td>

                                  <td style={{ padding: '14px 14px', textAlign: 'right', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textStrong, fontWeight: 600 }}>
                                    {Number(ext.downloads_total || 0).toLocaleString()}
                                  </td>

                                  <td style={{ padding: '14px 14px', textAlign: 'right', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.text }}>
                                    {(ext.rating_count || 0) > 0 ? Number(ext.rating_avg || 0).toFixed(1) : '—'}
                                  </td>

                                  <td style={{ padding: '14px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textMuted }}>
                                    {formatDate(ext.updated_at || ext.created_at)}
                                  </td>

                                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                                      <button
                                        type="button"
                                        onClick={() => setSelectedExtId(ext.id)}
                                        className="ds-btn ds-btn-ghost"
                                        style={{ padding: '5px 10px', fontSize: '12px' }}
                                      >
                                        Manage
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => openPublishForUpdate(ext.id)}
                                        className="ds-btn ds-btn-primary"
                                        style={{ padding: '5px 10px', fontSize: '12px' }}
                                      >
                                        Update
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyId(ext.id)}
                                        className="ds-btn ds-btn-ghost"
                                        style={{ padding: '5px 10px', fontSize: '12px' }}
                                      >
                                        {copiedId === ext.id ? 'Copied' : 'Copy ID'}
                                      </button>
                                      <Link
                                        to={`/store/item?id=${encodeURIComponent(ext.id)}`}
                                        className="ds-btn ds-btn-ghost"
                                        style={{ padding: '5px 10px', fontSize: '12px' }}
                                      >
                                        Store
                                      </Link>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* ═══════════════ TAB 2: PUBLISH / UPDATE ═══════════════ */}
              {activeTab === 'publish' && (
                <PublishDropzonePanel
                  publisherHandle={publisherHandle}
                  publisherDisplayName={activeProfile?.display_name || publisherHandle}
                  isVerifiedPublisher={Boolean(activeProfile?.verified)}
                  existingExtensions={extensions}
                  initialUpdateTargetId={updateTargetId}
                  onGoToProfileSettings={() => setActiveTab('settings')}
                  onPublishedSuccess={async (extId) => {
                    await fetchPublisherExtensions();
                    setUpdateTargetId(null);
                    setActiveTab('extensions');
                    setSelectedExtId(extId);
                  }}
                  onCancel={() => {
                    setUpdateTargetId(null);
                    setActiveTab('extensions');
                  }}
                />
              )}

              {/* ═══════════════ TAB 3: SETTINGS & TOKENS ═══════════════ */}
              {activeTab === 'settings' && (
                <PublisherSettingsPanel
                  user={user}
                  profile={activeProfile}
                  onProfileSaved={(updated) => setProfileOverride(updated)}
                  onSignOut={signOut}
                />
              )}
            </main>
          </div>
        )}
      </div>
    </Layout>
  );
}
