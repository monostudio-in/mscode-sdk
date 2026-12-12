import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';
import { DS, GLOBAL_CSS } from '@site/src/components/publisher/_ds';
import {
  resolveExtensionDisplayDescription,
  resolveExtensionDisplayName,
} from '@site/src/utils/nlsResolver';

const Icons = {
  Search: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Download: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  Verified: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L15 4.5L18.5 4L19 7.5L22 9.5L20 12.5L22 15.5L19 17.5L18.5 21L15 20.5L12 23L9 20.5L5.5 21L5 17.5L2 15.5L4 12.5L2 9.5L5 7.5L5.5 4L9 4.5L12 2ZM10.5 16.5L17.5 9.5L16 8L10.5 13.5L8 11L6.5 12.5L10.5 16.5Z" />
    </svg>
  ),
  Star: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
};

interface StoreExtensionRow {
  id: string;
  name: string;
  publisher: string;
  publisher_display?: string;
  latest_version?: string;
  category?: string;
  short_description?: string;
  downloads_total?: number;
  rating_avg?: number;
  rating_count?: number;
  icon_url?: string;
  is_verified?: boolean;
  manifest_nls?: Record<string, any>;
  updated_at?: string;
}

const CATEGORIES = ['All', 'Language Support', 'Themes', 'Formatters', 'Linters', 'Snippets', 'AI', 'Other'];
type SortOption = 'popular' | 'newest' | 'rating' | 'az';

function ExtensionIcon({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '10px',
          objectFit: 'cover',
          border: `1px solid ${DS.border}`,
          background: DS.surface3,
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <div
      style={{
        width: '52px',
        height: '52px',
        borderRadius: '10px',
        background: DS.surface3,
        border: `1px solid ${DS.borderBright}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '21px',
        fontWeight: 800,
        color: DS.accent,
        flexShrink: 0,
      }}
    >
      {(name || 'M').charAt(0).toUpperCase()}
    </div>
  );
}

export default function ExtensionStore() {
  const [extensions, setExtensions] = useState<StoreExtensionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const locale = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en';

  useEffect(() => {
    let active = true;
    async function loadCatalog() {
      setLoading(true);
      setFetchError(null);
      if (!isSupabaseConfigured) {
        setExtensions([]);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase.rpc('list_marketplace_extensions', {
          p_limit: 100,
          p_cursor_downloads: null,
          p_cursor_id: null,
          p_category: null,
          p_query: null,
          p_sort: 'popular',
        });

        if (error) {
          // Graceful fallback if the RPC is unavailable in schema cache
          const msg = String(error.message || '');
          if (msg.includes('schema cache') || msg.includes('list_marketplace_extensions')) {
            const { data: fallbackRows, error: fbErr } = await supabase
              .from('extensions')
              .select('id, name, publisher, latest_version, category, short_description, downloads_total, rating_avg, rating_count, icon_url, is_verified, updated_at')
              .eq('status', 'active')
              .not('latest_version', 'is', null)
              .order('downloads_total', { ascending: false })
              .limit(100);
            if (fbErr) throw fbErr;
            if (active) {
              setExtensions(Array.isArray(fallbackRows) ? (fallbackRows as StoreExtensionRow[]) : []);
            }
            return;
          }
          throw error;
        }
        if (active) {
          setExtensions(Array.isArray(data) ? (data as StoreExtensionRow[]) : []);
        }
      } catch (err: any) {
        if (active) setFetchError(err?.message || 'Unable to load the extension catalog.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  const processedData = useMemo(() => {
    const hydrated = extensions.map((ext) => ({
      ...ext,
      resolvedName: resolveExtensionDisplayName(ext.name, undefined, ext.manifest_nls, locale, ext.id) || ext.id,
      resolvedDesc: resolveExtensionDisplayDescription(ext.short_description, undefined, ext.manifest_nls, locale, ext.id),
    }));

    let result = hydrated;
    if (activeCategory !== 'All') {
      result = result.filter((ext) => (ext.category || 'Other').toLowerCase() === activeCategory.toLowerCase());
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (ext) =>
          ext.resolvedName.toLowerCase().includes(q) ||
          ext.id.toLowerCase().includes(q) ||
          ext.resolvedDesc.toLowerCase().includes(q) ||
          ext.publisher.toLowerCase().includes(q) ||
          (ext.publisher_display || '').toLowerCase().includes(q),
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'popular') return (b.downloads_total || 0) - (a.downloads_total || 0);
      if (sortBy === 'rating') return (b.rating_avg || 0) - (a.rating_avg || 0) || (b.rating_count || 0) - (a.rating_count || 0);
      if (sortBy === 'newest') return new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime();
      return a.resolvedName.localeCompare(b.resolvedName);
    });

    return result;
  }, [extensions, search, activeCategory, sortBy, locale]);

  return (
    <Layout title="Extension Store | Mono Studio" description="Discover and install verified extensions, language servers, and themes for Mono Studio.">
      <style>{GLOBAL_CSS}</style>

      <div className="ds-page" style={{ paddingBottom: '80px' }}>
        {/* Header / Search */}
        <section
          style={{
            background: DS.surface2,
            borderBottom: `1px solid ${DS.border}`,
            padding: '56px 20px 44px',
          }}
        >
          <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '26px' }}>
              <div style={{ maxWidth: '640px' }}>
                <div style={{ fontFamily: DS.fontMono, fontSize: '12px', color: DS.accent, marginBottom: '8px' }}>
                  Mono Studio Extension Registry
                </div>
                <h1 style={{ fontSize: '36px', fontWeight: 800, color: DS.textStrong, letterSpacing: '-0.03em', margin: '0 0 10px', lineHeight: 1.12 }}>
                  Extend your workspace.
                </h1>
                <p style={{ fontSize: '15px', color: DS.textMuted, margin: 0, lineHeight: 1.6 }}>
                  Browse language servers, formatters, color themes, icon themes, and productivity tools verified by SHA-256 checksums.
                </p>
              </div>
              <Link to="/publisher" className="ds-btn ds-btn-primary">
                Publish an Extension
              </Link>
            </div>

            <div style={{ position: 'relative', maxWidth: '580px' }}>
              <div style={{ position: 'absolute', left: '16px', top: '14px', color: DS.textFaint }}>{Icons.Search}</div>
              <input
                type="text"
                placeholder="Search extensions, language servers, themes, or publishers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="ds-input"
                style={{ width: '100%', padding: '12px 16px 12px 44px', fontSize: '14px' }}
              />
            </div>
          </div>
        </section>

        {/* Catalog Container */}
        <div style={{ maxWidth: '1160px', margin: '32px auto 0', padding: '0 20px' }}>
          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', borderBottom: `1px solid ${DS.border}`, paddingBottom: '2px' }}>
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: '8px 14px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: isActive ? `2px solid ${DS.accent}` : '2px solid transparent',
                      color: isActive ? DS.textStrong : DS.textMuted,
                      fontSize: '13px',
                      fontWeight: isActive ? 600 : 500,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <label htmlFor="store-sort" style={{ color: DS.textMuted, fontSize: '12px' }}>Sort</label>
              <select
                id="store-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="ds-input"
                style={{ width: '160px', padding: '6px 10px', fontSize: '13px' }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Recently Updated</option>
                <option value="az">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {fetchError && !loading && (
            <div style={{ padding: '16px 20px', background: DS.dangerDim, border: `1px solid ${DS.danger}`, borderRadius: DS.radius2, color: DS.danger, marginBottom: '20px', fontSize: '13px' }}>
              <strong>Failed to load catalog:</strong> {fetchError}
            </div>
          )}

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px' }}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  style={{
                    height: '168px',
                    background: DS.surface,
                    borderRadius: DS.radius2,
                    border: `1px solid ${DS.border}`,
                    animation: 'ds-pulse 1.5s infinite ease-in-out',
                  }}
                />
              ))}
            </div>
          ) : processedData.length === 0 && !fetchError ? (
            <div style={{ textAlign: 'center', padding: '72px 20px', border: `1px dashed ${DS.border}`, borderRadius: DS.radius3, background: DS.surface }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '18px', color: DS.textStrong }}>No extensions found</h3>
              <p style={{ color: DS.textMuted, margin: 0, fontSize: '14px' }}>
                {extensions.length === 0
                  ? 'No extensions have been published to the registry yet.'
                  : 'Try adjusting your search query or category filter.'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px' }}>
              {processedData.map((ext) => {
                const publisherLabel = ext.publisher_display || ext.publisher;
                return (
                  <Link
                    key={ext.id}
                    to={`/store/item?id=${encodeURIComponent(ext.id)}`}
                    className="ds-card-hover"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      background: DS.surface,
                      borderRadius: DS.radius2,
                      border: `1px solid ${DS.border}`,
                      padding: '20px',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <ExtensionIcon src={ext.icon_url} name={ext.resolvedName} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: 700, color: DS.textStrong, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {ext.resolvedName}
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: DS.textMuted }}>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{publisherLabel}</span>
                          {ext.is_verified && (
                            <span style={{ color: DS.accent, display: 'inline-flex', flexShrink: 0 }} title="Verified Publisher">
                              {Icons.Verified}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <p
                      style={{
                        margin: '0 0 16px',
                        fontSize: '13px',
                        color: DS.textMuted,
                        lineHeight: 1.55,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        flex: 1,
                      }}
                    >
                      {ext.resolvedDesc || 'No description provided.'}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 'auto',
                        paddingTop: '12px',
                        borderTop: `1px solid ${DS.border}`,
                        fontSize: '12px',
                        fontFamily: DS.fontMono,
                        fontVariantNumeric: 'tabular-nums',
                        color: DS.textMuted,
                      }}
                    >
                      <span>
                        v{ext.latest_version || '1.0.0'} · {ext.category || 'Other'}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', color: DS.text }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ color: DS.warning, display: 'inline-flex' }}>{Icons.Star}</span>
                          {(ext.rating_count || 0) > 0 ? Number(ext.rating_avg || 0).toFixed(1) : '—'}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span style={{ color: DS.accent, display: 'inline-flex' }}>{Icons.Download}</span>
                          {(ext.downloads_total || 0).toLocaleString()}
                        </span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}