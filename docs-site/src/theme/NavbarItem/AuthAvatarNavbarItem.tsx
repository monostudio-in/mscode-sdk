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
      className={mobile ? 'menu__link ms-nav-auth ms-nav-auth--mobile' : 'navbar__item navbar__link ms-nav-auth'}
      aria-label={user ? `Publisher Dashboard (${displayName})` : 'Publisher Dashboard'}
      title={user ? displayName : 'Publisher Dashboard'}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={displayName}
          width={22}
          height={22}
          referrerPolicy="no-referrer"
          className="ms-nav-auth-avatar"
        />
      ) : null}
      <span className="ms-nav-auth-name">{user ? displayName : 'Publisher'}</span>
    </Link>
  );
}
