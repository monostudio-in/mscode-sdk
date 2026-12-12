import React, { useCallback, useEffect, useState } from 'react';
import { DS } from './_ds';
import { supabase, isSupabaseConfigured, type PublisherProfile } from '@site/src/hooks/useAuth';

export interface PublisherApiKey {
  id: string;
  name: string;
  prefix: string;
  scopes: string[];
  created_at: string;
  expires_at: string | null;
  last_used_at: string | null;
  revoked_at: string | null;
}

interface PublisherSettingsPanelProps {
  user: any;
  profile: PublisherProfile | null;
  onProfileSaved: (updated: PublisherProfile) => void;
  onSignOut: () => void;
}

async function getAccessToken(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token || null;
}

export const PublisherSettingsPanel: React.FC<PublisherSettingsPanelProps> = ({
  user,
  profile,
  onProfileSaved,
  onSignOut,
}) => {
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [publisherId, setPublisherId] = useState(profile?.publisher_id || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [keys, setKeys] = useState<PublisherApiKey[]>([]);
  const [loadingKeys, setLoadingKeys] = useState(true);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [keyLabel, setKeyLabel] = useState('');
  const [keyScope, setKeyScope] = useState<'publish' | 'read'>('publish');
  const [keyExpiryDays, setKeyExpiryDays] = useState<'30' | '90' | '365' | 'never'>('90');
  const [generatingKey, setGeneratingKey] = useState(false);
  const [newlyCreatedToken, setNewlyCreatedToken] = useState<{ token: string; label: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile?.display_name || '');
    setPublisherId(profile?.publisher_id || '');
  }, [profile]);

  const loadKeys = useCallback(async () => {
    if (!isSupabaseConfigured || !user?.id) {
      setKeys([]);
      setLoadingKeys(false);
      return;
    }
    setLoadingKeys(true);
    setKeyError(null);
    try {
      const accessToken = await getAccessToken();
      if (!accessToken) throw new Error('Active session required to manage tokens.');

      const res = await fetch('/api/tokens', {
        method: 'GET',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || `Failed to load tokens (${res.status}).`);
      setKeys(Array.isArray(json.tokens) ? (json.tokens as PublisherApiKey[]) : []);
    } catch (err: any) {
      setKeyError(err?.message || 'Unable to fetch CLI publish tokens from /api/tokens.');
      setKeys([]);
    } finally {
      setLoadingKeys(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadKeys();
  }, [loadKeys]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    const cleanHandle = publisherId
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-{2,}/g, '-');

    if (cleanHandle.length < 2 || cleanHandle.length > 39) {
      setProfileFeedback({ type: 'err', text: 'Publisher handle must be 2–39 lowercase alphanumeric/hyphen characters.' });
      return;
    }

    setSavingProfile(true);
    setProfileFeedback(null);
    try {
      const payload = {
        user_id: user.id,
        publisher_id: cleanHandle,
        display_name: displayName.trim() || cleanHandle,
        avatar_url: profile?.avatar_url || user?.user_metadata?.avatar_url || '',
      };

      const { data, error } = await supabase
        .from('publishers')
        .upsert(payload, { onConflict: 'user_id' })
        .select()
        .single();

      if (error) throw error;
      onProfileSaved((data as PublisherProfile) || payload);
      setProfileFeedback({ type: 'ok', text: 'Publisher profile updated.' });
    } catch (err: any) {
      setProfileFeedback({ type: 'err', text: err?.message || 'Failed to update profile.' });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleGenerateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanLabel = keyLabel.trim() || 'MSCE CLI Token';
    setGeneratingKey(true);
    setNewlyCreatedToken(null);
    setKeyError(null);

    try {
      const accessToken = await getAccessToken();
      if (!accessToken) throw new Error('Active browser session required.');

      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: cleanLabel,
          scopes: keyScope === 'publish' ? ['publish', 'read'] : ['read'],
          expiryDays: keyExpiryDays === 'never' ? 'never' : Number(keyExpiryDays),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || `Failed to create token (${res.status}).`);

      if (json.record) {
        setKeys((prev) => [json.record as PublisherApiKey, ...prev]);
      } else {
        await loadKeys();
      }
      setNewlyCreatedToken({ token: json.token, label: cleanLabel });
      setKeyLabel('');
    } catch (err: any) {
      setKeyError(err?.message || 'Could not generate publish token.');
    } finally {
      setGeneratingKey(false);
    }
  };

  const handleRevokeKey = async (id: string) => {
    setKeyError(null);
    try {
      const accessToken = await getAccessToken();
      if (!accessToken) throw new Error('Active browser session required.');

      const res = await fetch(`/api/tokens?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Failed to revoke token.');
      setKeys((prev) =>
        prev.map((k) => (k.id === id ? { ...k, revoked_at: new Date().toISOString() } : k)),
      );
    } catch (err: any) {
      setKeyError(err?.message || 'Failed to revoke token.');
    }
  };

  const copyText = (value: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* ── Section 1: Publisher Identity ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 700, color: DS.textStrong }}>
              Publisher Profile
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
              Configure the public display name and lowercase namespace handle used for your extensions.
            </p>
          </div>
          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={displayName || 'Publisher avatar'}
              referrerPolicy="no-referrer"
              style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: `1px solid ${DS.borderBright}` }}
            />
          ) : null}
        </div>

        <form onSubmit={handleSaveProfile} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <div>
            <label className="ds-label" htmlFor="pub-display-name">Display Name</label>
            <input
              id="pub-display-name"
              type="text"
              className="ds-input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Acme Studio"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="pub-handle">Publisher Namespace ID</label>
            <input
              id="pub-handle"
              type="text"
              className="ds-input"
              style={{ fontFamily: DS.fontMono }}
              value={publisherId}
              onChange={(e) => setPublisherId(e.target.value)}
              placeholder="acme"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="pub-email">Account Email</label>
            <input
              id="pub-email"
              type="text"
              className="ds-input"
              value={user?.email || 'OAuth Linked Account'}
              disabled
              style={{ opacity: 0.7, cursor: 'not-allowed' }}
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', paddingTop: '6px' }}>
            <button type="submit" disabled={savingProfile} className="ds-btn ds-btn-primary">
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
            {profileFeedback && (
              <span style={{ fontSize: '13px', color: profileFeedback.type === 'ok' ? DS.success : DS.danger }}>
                {profileFeedback.text}
              </span>
            )}
          </div>
        </form>
      </section>

      {/* ── Section 2: Server-Issued CLI Publish Tokens ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
        }}
      >
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 700, color: DS.textStrong }}>
            CLI Publish Tokens
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
            Tokens are minted on the server and stored only as SHA-256 hashes. Raw secrets are displayed once and never stored in your browser.
          </p>
        </div>

        <form
          onSubmit={handleGenerateKey}
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(200px, 1fr) 180px 150px auto',
            gap: '12px',
            alignItems: 'end',
            marginBottom: '20px',
          }}
          className="ms-keygen-grid"
        >
          <div>
            <label className="ds-label" htmlFor="key-label-input">Token Name</label>
            <input
              id="key-label-input"
              type="text"
              className="ds-input"
              value={keyLabel}
              onChange={(e) => setKeyLabel(e.target.value)}
              placeholder="e.g. GitHub Actions CI"
            />
          </div>

          <div>
            <label className="ds-label" htmlFor="key-scope-select">Scope</label>
            <select
              id="key-scope-select"
              className="ds-input"
              value={keyScope}
              onChange={(e) => setKeyScope(e.target.value as 'publish' | 'read')}
            >
              <option value="publish">Publish &amp; Lifecycle</option>
              <option value="read">Read Registry Only</option>
            </select>
          </div>

          <div>
            <label className="ds-label" htmlFor="key-expiry-select">Expiration</label>
            <select
              id="key-expiry-select"
              className="ds-input"
              value={keyExpiryDays}
              onChange={(e) => setKeyExpiryDays(e.target.value as '30' | '90' | '365' | 'never')}
            >
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
              <option value="never">No expiration</option>
            </select>
          </div>

          <button type="submit" disabled={generatingKey} className="ds-btn ds-btn-primary" style={{ height: '38px' }}>
            {generatingKey ? 'Minting...' : 'Generate Token'}
          </button>
        </form>

        {keyError && (
          <div style={{ padding: '12px 14px', background: DS.dangerDim, border: `1px solid ${DS.danger}`, borderRadius: DS.radius2, color: DS.danger, fontSize: '13px', marginBottom: '16px' }}>
            {keyError}
          </div>
        )}

        {newlyCreatedToken && (
          <div
            style={{
              padding: '16px 18px',
              background: DS.bg,
              border: `1px solid ${DS.success}`,
              borderRadius: DS.radius2,
              marginBottom: '20px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: DS.success }}>
                New token created for &ldquo;{newlyCreatedToken.label}&rdquo; — copy it now, it will not be shown again.
              </span>
              <button
                type="button"
                onClick={() => copyText(newlyCreatedToken.token, 'raw-token')}
                className="ds-btn ds-btn-ghost"
                style={{ padding: '5px 12px', fontSize: '12px' }}
              >
                {copiedId === 'raw-token' ? 'Copied Token' : 'Copy Token'}
              </button>
            </div>
            <div
              style={{
                padding: '10px 12px',
                background: DS.surface2,
                borderRadius: DS.radius,
                fontFamily: DS.fontMono,
                fontSize: '12px',
                color: DS.textStrong,
                wordBreak: 'break-all',
                marginBottom: '10px',
              }}
            >
              {newlyCreatedToken.token}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
              <code style={{ fontSize: '12px', color: DS.textMuted }}>
                MSCE_TOKEN={newlyCreatedToken.token} npx @monostudio/msce publish
              </code>
              <button
                type="button"
                onClick={() => copyText(`MSCE_TOKEN=${newlyCreatedToken.token} npx @monostudio/msce publish`, 'cli-cmd')}
                className="ds-btn ds-btn-ghost"
                style={{ padding: '4px 10px', fontSize: '11px' }}
              >
                {copiedId === 'cli-cmd' ? 'Copied Command' : 'Copy CLI Command'}
              </button>
            </div>
          </div>
        )}

        {loadingKeys ? (
          <div style={{ padding: '20px 0', fontSize: '13px', color: DS.textMuted }}>Loading tokens...</div>
        ) : keys.length === 0 ? (
          <div
            style={{
              padding: '28px 20px',
              border: `1px dashed ${DS.border}`,
              borderRadius: DS.radius2,
              textAlign: 'center',
              color: DS.textMuted,
              fontSize: '13px',
            }}
          >
            No publish tokens created yet. Generate a token above for <code>@monostudio/msce</code> or GitHub Actions CI.
          </div>
        ) : (
          <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${DS.border}`, textAlign: 'left', color: DS.textMuted, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <th style={{ padding: '10px 14px' }}>Name</th>
                  <th style={{ padding: '10px 14px' }}>Prefix</th>
                  <th style={{ padding: '10px 14px' }}>Scopes</th>
                  <th style={{ padding: '10px 14px' }}>Last Used</th>
                  <th style={{ padding: '10px 14px' }}>Expires</th>
                  <th style={{ padding: '10px 14px', textAlign: 'right' }}>Status / Action</th>
                </tr>
              </thead>
              <tbody>
                {keys.map((k, idx) => {
                  const isRevoked = Boolean(k.revoked_at);
                  return (
                    <tr key={k.id} style={{ borderTop: idx > 0 ? `1px solid ${DS.border}` : 'none', opacity: isRevoked ? 0.55 : 1 }}>
                      <td style={{ padding: '11px 14px', fontWeight: 600, color: DS.textStrong }}>{k.name}</td>
                      <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, color: DS.textMuted }}>{k.prefix}••••</td>
                      <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, fontSize: '12px', color: DS.text }}>
                        {(k.scopes || []).join(', ')}
                      </td>
                      <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textMuted }}>
                        {k.last_used_at ? new Date(k.last_used_at).toLocaleDateString() : 'Never'}
                      </td>
                      <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textMuted }}>
                        {k.expires_at ? new Date(k.expires_at).toLocaleDateString() : 'Never'}
                      </td>
                      <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                        {isRevoked ? (
                          <span style={{ fontSize: '12px', color: DS.textFaint }}>Revoked</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRevokeKey(k.id)}
                            className="ds-btn ds-btn-danger"
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                          >
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ── Section 3: Session ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: DS.textStrong, marginBottom: '2px' }}>
              Sign out of Publisher Console
            </div>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              End your browser authentication session on this device. Published versions remain immutable and strictly SemVer-enforced server-side.
            </div>
          </div>
          <button type="button" onClick={onSignOut} className="ds-btn ds-btn-danger">
            Sign Out
          </button>
        </div>
      </section>
    </div>
  );
};
