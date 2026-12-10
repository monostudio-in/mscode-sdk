import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { supabase, isSupabaseConfigured } from '@site/src/hooks/useAuth';
import { DS, GLOBAL_CSS } from '@site/src/components/publisher/_ds';
import { ExtensionPreviewPane } from '@site/src/components/publisher/ExtensionPreviewPane';

interface StoreExtensionDetailRow {
  id: string;
  name: string;
  publisher: string;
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
  activates?: string[];
  tags?: string[];
  contributes?: Record<string, any>;
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
  publishers?: { display_name?: string; avatar_url?: string };
}

export default function StoreItemPage() {
  const location = useLocation();
  const [extId, setExtId] = useState<string>('');
  const [item, setItem] = useState<StoreExtensionDetailRow | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(location.search);
    setExtId((params.get('id') || '').trim());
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
        const { data: joined, error: joinErr } = await supabase
          .from('extensions')
          .select('*, publishers(display_name, avatar_url)')
          .eq('id', extId)
          .single();

        if (!joinErr && joined) {
          if (!active) return;
          setItem(joined as StoreExtensionDetailRow);
        } else {
          const { data: plain, error: plainErr } = await supabase
            .from('extensions')
            .select('*')
            .eq('id', extId)
            .single();
          if (plainErr) throw plainErr;
          if (!active) return;
          setItem(plain as StoreExtensionDetailRow);
        }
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

  const downloadUrl = (() => {
    if (!item?.file_url) return '';
    if (item.file_url.startsWith('http://') || item.file_url.startsWith('https://')) {
      return item.file_url;
    }
    const { data } = supabase.storage.from('extensions').getPublicUrl(item.file_url);
    return data?.publicUrl || '';
  })();

  const copyInstallId = () => {
    if (!item || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(item.id);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <Layout
      title={item ? `${item.name} | Mono Studio Store` : 'Extension Details | Mono Studio Store'}
      description={item?.description || 'Inspect description, changelog, license, and contributions for a Mono Studio extension.'}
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
              <h1 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 700, color: '#fff' }}>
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
              data={{
                id: item.id,
                name: item.name,
                publisher: item.publisher,
                publisherDisplayName: item.publishers?.display_name || item.publisher,
                version: item.version || '1.0.0',
                category: item.category,
                description: item.description,
                downloads: item.downloads ?? 0,
                rating: item.rating ?? 0,
                zipSize: item.zip_size,
                icon: item.icon,
                readme: item.readme,
                changelog: item.changelog,
                license: item.license,
                activates: item.activates,
                tags: item.tags,
                contributes: item.contributes,
                updatedAt: item.updated_at || item.created_at,
                isVerified: item.is_verified || item.publisher === 'cranonic',
              }}
              actionSlot={
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button type="button" onClick={copyInstallId} className="ds-btn ds-btn-ghost">
                    {copiedCmd ? 'Copied ID' : 'Copy ID'}
                  </button>
                  {downloadUrl && (
                    <a
                      href={downloadUrl}
                      download={`${item.id}-${item.version || '1.0.0'}.msxt`}
                      className="ds-btn ds-btn-primary"
                    >
                      Download .msxt
                    </a>
                  )}
                </div>
              }
            />
          )}
        </main>
      </div>
    </Layout>
  );
}
