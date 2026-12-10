import React from 'react';
import Link from '@docusaurus/Link';
import { useAuth } from '@site/src/hooks/useAuth';

export default function AuthAvatarNavbarItem({ mobile = false }: { mobile?: boolean }) {
  const { user, profile } = useAuth();
  const displayName =
    profile?.display_name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.user_name ||
    'Publisher';
  const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url;

  return (
    <Link
      to="/publisher"
      className={mobile ? 'menu__link' : 'navbar__item navbar__link'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: 500,
      }}
      aria-label={user ? `Publisher Dashboard (${displayName})` : 'Publisher Dashboard'}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={displayName}
          width={22}
          height={22}
          style={{
            borderRadius: '50%',
            objectFit: 'cover',
            border: '1px solid var(--ifm-color-emphasis-300)',
          }}
        />
      ) : null}
      <span>{user ? displayName : 'Publisher'}</span>
    </Link>
  );
}
