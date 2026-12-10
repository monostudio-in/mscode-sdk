import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useAuth, isSupabaseConfigured } from '@site/src/hooks/useAuth';
import { DS } from '@site/src/components/publisher/_ds';

export default function PublisherDashboard() {
  const { user, profile, loading, signInWithGitHub, signInWithGoogle, signOut } = useAuth();

  return (
    <Layout
      title="Publisher Dashboard"
      description="Manage your Mono Studio Extension Store publisher profile and CLI tokens."
    >
      <main
        style={{
          maxWidth: '880px',
          margin: '0 auto',
          padding: '48px 20px 80px',
          fontFamily: DS.fontSans,
        }}
      >
        <div
          style={{
            background: DS.surface,
            border: `1px solid ${DS.border}`,
            borderRadius: DS.radius3,
            padding: '32px',
          }}
        >
          <p
            style={{
              fontFamily: DS.fontMono,
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: DS.accent,
              marginBottom: '8px',
            }}
          >
            Mono Studio Store
          </p>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '12px' }}>
            Publisher Dashboard
          </h1>
          <p style={{ color: DS.textMuted, marginBottom: '28px', lineHeight: 1.6 }}>
            Sign in with your publisher account to link your namespace and publish{' '}
            <code>.msxt</code> packages using <code>npx @monostudio/msce publish</code>.
          </p>

          {loading ? (
            <p style={{ color: DS.textMuted }}>Checking authentication session…</p>
          ) : !isSupabaseConfigured ? (
            <div
              style={{
                padding: '16px 18px',
                borderRadius: DS.radius2,
                border: `1px solid ${DS.borderBright}`,
                background: DS.surface2,
                marginBottom: '24px',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '6px' }}>
                Store authentication is configured via deployment environment variables
              </strong>
              <span style={{ color: DS.textMuted, fontSize: '14px' }}>
                Set <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> in{' '}
                <code>docs-site/.env</code> to enable browser sign-in, or publish directly via{' '}
                <code>npx @monostudio/msce publish</code>.
              </span>
            </div>
          ) : user ? (
            <div
              style={{
                padding: '20px',
                borderRadius: DS.radius2,
                border: `1px solid ${DS.borderBright}`,
                background: DS.surface2,
                marginBottom: '24px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.display_name}
                    width={48}
                    height={48}
                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : null}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                    {profile?.display_name || user.email || 'Authenticated Publisher'}
                  </div>
                  <div style={{ color: DS.textMuted, fontFamily: DS.fontMono, fontSize: '13px' }}>
                    @{profile?.publisher_id || 'publisher'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={signOut}
                className="button button--secondary"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
              <button
                type="button"
                onClick={signInWithGitHub}
                className="button button--primary"
              >
                Continue with GitHub
              </button>
              <button
                type="button"
                onClick={signInWithGoogle}
                className="button button--secondary"
              >
                Continue with Google
              </button>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              paddingTop: '20px',
              borderTop: `1px solid ${DS.border}`,
            }}
          >
            <Link to="/docs/build/build-package-publish" className="button button--outline button--primary">
              Packaging & Publish Guide
            </Link>
            <Link to="/store" className="button button--outline button--secondary">
              Browse Extension Store
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
