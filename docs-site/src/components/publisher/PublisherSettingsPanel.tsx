import React, { useEffect, useState } from 'react';
import { DS } from './_ds';
import { supabase, isSupabaseConfigured, type PublisherProfile } from '@site/src/hooks/useAuth';

export interface PublisherApiKey {
  id: string;
  label: string;
  prefix: string;
  scope: 'publish' | 'read';
  createdAt: string;
  expiresAt: string | null;
  revoked?: boolean;
}

interface PublisherSettingsPanelProps {
  user: any;
  profile: PublisherProfile | null;
  onProfileSaved: (updated: PublisherProfile) => void;
  onSignOut: () => void;
}

const STORAGE_KEY_PREFIX = 'mono_publisher_keys_';

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256Hex(value: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return bytesToHex(new Uint8Array(digest));
  }
  return value.slice(0, 16);
}

function generateSecureToken(): string {
  const arr = new Uint8Array(20);
  crypto.getRandomValues(arr);
  return `msce_live_${bytesToHex(arr)}`;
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
  const [keyLabel, setKeyLabel] = useState('');
  const [keyScope, setKeyScope] = useState<'publish' | 'read'>('publish');
  const [keyExpiryDays, setKeyExpiryDays] = useState<'30' | '90' | '365' | 'never'>('90');
  const [generatingKey, setGeneratingKey] = useState(false);
  const [newlyCreatedToken, setNewlyCreatedToken] = useState<{ token: string; label: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<'supabase' | 'local'>('supabase');
  const [strictSemver, setStrictSemver] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('mono_pub_strict_semver') !== 'false';
  });

  useEffect(() => {
    setDisplayName(profile?.display_name || '');
    setPublisherId(profile?.publisher_id || '');
  }, [profile]);

  const localKey = `${STORAGE_KEY_PREFIX}${user?.id || 'anon'}`;

  useEffect(() => {
    let active = true;
    async function loadKeys() {
      setLoadingKeys(true);
      if (isSupabaseConfigured && user?.id) {
        try {
          const { data, error } = await supabase
            .from('publisher_tokens')
            .select('id, label, prefix, scope, created_at, expires_at')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

          if (!error && Array.isArray(data)) {
            if (!active) return;
            setStorageMode('supabase');
            setKeys(
              data.map((row: any) => ({
                id: String(row.id),
                label: row.label || 'Publish Token',
                prefix: row.prefix || 'msce_live_••••',
                scope: row.scope === 'read' ? 'read' : 'publish',
                createdAt: row.created_at || new Date().toISOString(),
                expiresAt: row.expires_at || null,
              })),
            );
            setLoadingKeys(false);
            return;
          }
        } catch {
          // Fall back cleanly if publisher_tokens table does not exist yet
        }
      }

      if (!active) return;
      setStorageMode('local');
      try {
        const raw = window.localStorage.getItem(localKey);
        const parsed = raw ? JSON.parse(raw) : [];
        setKeys(Array.isArray(parsed) ? parsed : []);
      } catch {
        setKeys([]);
      }
      setLoadingKeys(false);
    }
    loadKeys();
    return () => {
      active = false;
    };
  }, [user?.id, localKey]);

  const persistLocalKeys = (next: PublisherApiKey[]) => {
    setKeys(next);
    try {
      window.localStorage.setItem(localKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    const cleanHandle = publisherId.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
    if (!cleanHandle) {
      setProfileFeedback({ type: 'err', text: 'Publisher handle cannot be empty.' });
      return;
    }

    setSavingProfile(true);
    setProfileFeedback(null);
    try {
      const payload = {
        id: user.id,
        publisher_id: cleanHandle,
        display_name: displayName.trim() || cleanHandle,
        avatar_url: profile?.avatar_url || user?.user_metadata?.avatar_url || '',
      };

      const { data, error } = await supabase
        .from('publishers')
        .upsert(payload, { onConflict: 'id' })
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

    try {
      const rawToken = generateSecureToken();
      const tokenHash = await sha256Hex(rawToken);
      const prefix = `${rawToken.slice(0, 14)}••••${rawToken.slice(-4)}`;
      const now = new Date();
      const expiresAt =
        keyExpiryDays === 'never'
          ? null
          : new Date(now.getTime() + Number(keyExpiryDays) * 86400_000).toISOString();

      if (storageMode === 'supabase' && isSupabaseConfigured && user?.id) {
        const { data, error } = await supabase
          .from('publisher_tokens')
          .insert([
            {
              user_id: user.id,
              publisher_id: profile?.publisher_id || publisherId,
              label: cleanLabel,
              prefix,
              token_hash: tokenHash,
              scope: keyScope,
              expires_at: expiresAt,
            },
          ])
          .select('id, label, prefix, scope, created_at, expires_at')
          .single();

        if (!error && data) {
          const item: PublisherApiKey = {
            id: String(data.id),
            label: data.label,
            prefix: data.prefix,
            scope: data.scope === 'read' ? 'read' : 'publish',
            createdAt: data.created_at || now.toISOString(),
            expiresAt: data.expires_at || null,
          };
          setKeys((prev) => [item, ...prev]);
          setNewlyCreatedToken({ token: rawToken, label: cleanLabel });
          setKeyLabel('');
          return;
        }
      }

      const fallbackItem: PublisherApiKey = {
        id: `key_${Date.now()}`,
        label: cleanLabel,
        prefix,
        scope: keyScope,
        createdAt: now.toISOString(),
        expiresAt,
      };
      persistLocalKeys([fallbackItem, ...keys]);
      setNewlyCreatedToken({ token: rawToken, label: cleanLabel });
      setKeyLabel('');
    } finally {
      setGeneratingKey(false);
    }
  };

  const handleRevokeKey = async (id: string) => {
    if (storageMode === 'supabase' && isSupabaseConfigured && user?.id) {
      await supabase.from('publisher_tokens').delete().eq('id', id).eq('user_id', user.id);
    }
    const next = keys.filter((k) => k.id !== id);
    if (storageMode === 'local') persistLocalKeys(next);
    else setKeys(next);
  };

  const copyText = (value: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const toggleStrictSemver = () => {
    const next = !strictSemver;
    setStrictSemver(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('mono_pub_strict_semver', String(next));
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
            <h2 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 700, color: '#fff' }}>
              Publisher Profile
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
              Configure the public display name and namespace handle shown on Store listings.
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

      {/* ── Section 2: API Keys & CLI Publish Tokens ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
        }}
      >
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 700, color: '#fff' }}>
            CLI Publish Tokens & API Keys
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: DS.textMuted }}>
            Generate scoped keys for <code>npx @monostudio/msce publish</code> and CI/CD pipelines. Raw secrets are shown only once at creation.
          </p>
        </div>

        {/* Key generator form */}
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
              <option value="publish">Publish & Update</option>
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
            {generatingKey ? 'Generating...' : 'Generate Key'}
          </button>
        </form>

        {/* Newly generated key reveal */}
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
                New key created for "{newlyCreatedToken.label}" — copy it now, you will not see it again.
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
                color: '#fff',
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

        {/* Active keys table */}
        {loadingKeys ? (
          <div style={{ padding: '20px 0', fontSize: '13px', color: DS.textMuted }}>Loading keys...</div>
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
            No API keys generated yet. Create a token above to publish from the CLI or CI workflows.
          </div>
        ) : (
          <div style={{ border: `1px solid ${DS.border}`, borderRadius: DS.radius2, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${DS.border}`, textAlign: 'left', color: DS.textMuted, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <th style={{ padding: '10px 14px' }}>Label</th>
                  <th style={{ padding: '10px 14px' }}>Token Prefix</th>
                  <th style={{ padding: '10px 14px' }}>Scope</th>
                  <th style={{ padding: '10px 14px' }}>Created</th>
                  <th style={{ padding: '10px 14px' }}>Expires</th>
                  <th style={{ padding: '10px 14px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {keys.map((k, idx) => (
                  <tr
                    key={k.id}
                    style={{
                      borderTop: idx > 0 ? `1px solid ${DS.border}` : 'none',
                    }}
                  >
                    <td style={{ padding: '11px 14px', fontWeight: 600, color: '#fff' }}>{k.label}</td>
                    <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, color: DS.textMuted }}>{k.prefix}</td>
                    <td style={{ padding: '11px 14px', color: DS.text }}>{k.scope === 'publish' ? 'Publish & Update' : 'Read Only'}</td>
                    <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textMuted }}>
                      {new Date(k.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '11px 14px', fontFamily: DS.fontMono, fontVariantNumeric: 'tabular-nums', color: DS.textMuted }}>
                      {k.expiresAt ? new Date(k.expiresAt).toLocaleDateString() : 'Never'}
                    </td>
                    <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => handleRevokeKey(k.id)}
                        className="ds-btn ds-btn-danger"
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ── Section 3: Release Rules & Session ── */}
      <section
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#fff' }}>
          Release Validation & Session
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
            paddingBottom: '16px',
            borderBottom: `1px solid ${DS.border}`,
          }}
        >
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>
              Enforce strict SemVer version bumps
            </div>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              Require new releases uploaded for an existing extension to exceed the currently published SemVer version.
            </div>
          </div>
          <button
            type="button"
            onClick={toggleStrictSemver}
            className={strictSemver ? 'ds-btn ds-btn-primary' : 'ds-btn ds-btn-ghost'}
            style={{ minWidth: '88px', justifyContent: 'center' }}
          >
            {strictSemver ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '2px' }}>
              Sign out of Publisher Console
            </div>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              End your browser authentication session on this device.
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
