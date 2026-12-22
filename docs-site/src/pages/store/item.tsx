import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';
import { DS, GLOBAL_CSS } from '@site/src/components/publisher/_ds';
import { ExtensionPreviewPane, type ExtensionVersionSummary } from '@site/src/components/publisher/ExtensionPreviewPane';
import { StoreReviewsSection } from '@site/src/components/store/StoreReviewsSection';
import {
  resolveExtensionDisplayDescription,
  resolveExtensionDisplayName,
} from '@site/src/utils/nlsResolver';

interface ExtensionDetailPayload {
  id: string;
  name: string;
  publisher: string;
  publisher_display?: string;
  publisher_avatar?: string;
  owner_id?: string;
  latest_version?: string;
  category?: string;
  short_description?: string;
  downloads_total?: number;
  rating_avg?: number;
  rating_count?: number;
  icon_url?: string;
  icon_url_large?: string;
  is_verified?: boolean;
  tags?: string[];
  updated_at?: string;
  version?: string;
  version_status?: string;
  yanked_reason?: string;
  registry_repo?: string;
  release_tag?: string;
  file_url?: string;
  sha256?: string;
  size_bytes?: number;
  min_app_version?: string;
  manifest?: Record<string, any>;
  manifest_nls?: Record<string, any>;
  readme?: string;
  changelog?: string;
  license?: string;
  published_at?: string;
  versions?: ExtensionVersionSummary[];
}

export default function StoreItemPage() {
  const location = useLocation();
  const [extId, setExtId] = useState<string>('');
  const [initialTab, setInitialTab] = useState<'description' | 'reviews'>('description');
  const [item, setItem] = useState<ExtensionDetailPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [liveRating, setLiveRating] = useState<{ avg: number; count: number } | null>(null);

  const locale = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(location.search);
    setExtId((params.get('id') || '').trim());
    if (params.get('tab') === 'reviews') {
      setInitialTab('reviews');
    }
  }, [location.search]);

  useEffect(() => {
    let active = true;
    async function loadExtension() {
      if (!extId) {
        setLoading(false);
        return;
      }
      if (!isSupabaseConfigured) {
        setError('Extension Store registry is not configured in this build environment.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const { data, error: rpcErr } = await supabase.rpc('get_extension_detail', { p_ext_id: extId });
        if (rpcErr) throw rpcErr;
        if (!data) throw new Error('Extension package not found in Store.');
        if (!active) return;
        setItem(data as ExtensionDetailPayload);
      } catch (err: any) {
        if (!active) return;
        setItem(null);
        setError(err?.message || 'Extension package not found in Store.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadExtension();
    return () => {
      active = false;
    };
  }, [extId]);

  const resolvedTitle = useMemo(() => {
    if (!item) return 'Extension Details';
    return resolveExtensionDisplayName(item.name, item.manifest?.name, item.manifest_nls, locale, item.id) || item.id;
  }, [item, locale]);

  const resolvedDesc = useMemo(() => {
    if (!item) return '';
    return resolveExtensionDisplayDescription(item.short_description, item.manifest?.description, item.manifest_nls, locale, item.id);
  }, [item, locale]);

  const version = item?.version || item?.latest_version || '1.0.0';
  const isYanked = item?.version_status === 'yanked';
  const APP_FALLBACK_URL = 'https://t.me/monostudio_in';
  const appDeepLink = item && !isYanked ? `mscode://auth/extension?id=${encodeURIComponent(item.id)}` : '';

  const handleInstallInApp = () => {
    if (!appDeepLink || typeof window === 'undefined') return;
    let appOpened = false;
    const cancelFallback = () => {
      appOpened = true;
      window.clearTimeout(fallbackTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', cancelFallback);
    };
    const onVisibilityChange = () => {
      if (document.hidden) cancelFallback();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', cancelFallback);

    const fallbackTimer = window.setTimeout(() => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', cancelFallback);
      if (!appOpened && !document.hidden) {
        // Play Store not yet published — redirect to Telegram channel to download the APK.
        window.location.href = APP_FALLBACK_URL;
      }
    }, 1500);

    window.location.href = appDeepLink;
  };

  const copyInstallId = () => {
    if (!item || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(item.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <Layout
      title={item ? `${resolvedTitle} | Mono Studio Store` : 'Extension Details | Mono Studio Store'}
      description={resolvedDesc || 'Inspect description, changelog, license, contributions, and user reviews for a Mono Studio extension.'}
    >
      <style>{GLOBAL_CSS}</style>

      <div className="ds-page" style={{ paddingBottom: '72px' }}>
        <main style={{ maxWidth: '1160px', margin: '0 auto', padding: '28px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <Link to="/store" className="ds-btn ds-btn-ghost">
              ← Back to Extension Store
            </Link>
            <Link to="/publisher" className="ds-btn ds-btn-ghost">
              Publisher Console
            </Link>
          </div>

          {loading ? (
            <div
              style={{
                padding: '64px 24px',
                background: DS.surface,
                border: `1px solid ${DS.border}`,
                borderRadius: DS.radius3,
                textAlign: 'center',
                color: DS.textMuted,
              }}
            >
              Loading extension listing...
            </div>
          ) : !extId || error || !item ? (
            <div
              style={{
                padding: '56px 24px',
                background: DS.surface,
                border: `1px solid ${DS.border}`,
                borderRadius: DS.radius3,
                textAlign: 'center',
              }}
            >
              <h1 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 700, color: DS.textStrong }}>
                {extId ? 'Extension not found' : 'No extension selected'}
              </h1>
              <p style={{ margin: '0 0 22px', color: DS.textMuted, fontSize: '14px' }}>
                {error || 'Select an extension from the Mono Studio Store catalog to view its full details.'}
              </p>
              <Link to="/store" className="ds-btn ds-btn-primary">
                Browse Extension Store
              </Link>
            </div>
          ) : (
            <ExtensionPreviewPane
              initialTab={initialTab}
              reviewCount={liveRating ? liveRating.count : item.rating_count ?? 0}
              data={{
                id: item.id,
                name: item.name,
                manifestRawName: typeof item.manifest?.name === 'string' ? item.manifest.name : undefined,
                publisher: item.publisher,
                publisherDisplayName: item.publisher_display || item.publisher,
                version,
                category: item.category,
                description: item.short_description,
                manifestRawDescription: typeof item.manifest?.description === 'string' ? item.manifest.description : undefined,
                downloads: item.downloads_total ?? 0,
                rating: liveRating ? liveRating.avg : item.rating_avg ?? 0,
                ratingCount: liveRating ? liveRating.count : item.rating_count ?? 0,
                sizeBytes: item.size_bytes,
                sha256: item.sha256,
                minAppVersion: item.min_app_version,
                versionStatus: item.version_status,
                yankedReason: item.yanked_reason,
                icon: item.icon_url_large || item.icon_url,
                readme: item.readme,
                changelog: item.changelog,
                license: item.license,
                activates: item.manifest?.activates,
                tags: item.tags,
                contributes: item.manifest?.contributes,
                manifestNls: item.manifest_nls,
                versions: item.versions,
                updatedAt: item.published_at || item.updated_at,
                isVerified: Boolean(item.is_verified),
              }}
              actionSlot={
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button type="button" onClick={copyInstallId} className="ds-btn ds-btn-ghost">
                    {copiedId ? 'Copied ID' : 'Copy ID'}
                  </button>
                  {appDeepLink && (
                    <button
                      type="button"
                      onClick={handleInstallInApp}
                      className="ds-btn ds-btn-primary"
                    >
                      Install In App
                    </button>
                  )}
                </div>
              }
              reviewsSlot={
                <StoreReviewsSection
                  extId={item.id}
                  ownerId={item.owner_id}
                  ratingAvg={item.rating_avg ?? 0}
                  ratingCount={item.rating_count ?? 0}
                  onSummaryChange={(avg, count) => setLiveRating({ avg, count })}
                />
              }
            />
          )}
        </main>
      </div>
    </Layout>
  );
}
