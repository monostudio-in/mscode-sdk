import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import siteConfig from '@generated/docusaurus.config';
import {
  normalizePublisherHandle,
  validatePublisherDisplayName,
  validatePublisherId,
} from '@site/api/_lib/validation';

const supabaseUrl = (siteConfig.customFields?.SUPABASE_URL as string) || '';
const rawPublishableKey =
  (siteConfig.customFields?.SUPABASE_PUBLISHABLE_KEY as string) ||
  (siteConfig.customFields?.SUPABASE_ANON_KEY as string) ||
  '';
const supabasePublishableKey = rawPublishableKey.startsWith('sb_secret_') ? '' : rawPublishableKey;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = createClient(
  supabaseUrl || 'https://unconfigured.invalid',
  supabasePublishableKey || 'unconfigured-publishable-key',
);

export interface PublisherProfile {
  id?: string;
  user_id: string;
  publisher_id: string;
  display_name: string;
  avatar_url: string;
  verified?: boolean;
  created_at?: string;
}

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<PublisherProfile | null>(null);
  const [isNewAccount, setIsNewAccount] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (currentUser: any) => {
    try {
      const meta = currentUser.user_metadata || {};
      const { data, error } = await supabase
        .from('publishers')
        .select('*')
        .eq('user_id', currentUser.id)
        .single();

      if (error && error.code === 'PGRST116') {
        setIsNewAccount(true);
        const fallbackId = String(currentUser.id || '').split('-')[0] || 'dev';
        const candidateHandle = normalizePublisherHandle(String(meta.user_name || `pub-${fallbackId}`)).slice(0, 39);
        const handleValidation = validatePublisherId(candidateHandle, { allowReserved: false });
        const safeHandle = handleValidation.ok && handleValidation.value ? handleValidation.value : `pub-${fallbackId}`;

        const rawDisplay = String(meta.full_name || meta.user_name || `Publisher ${fallbackId}`).trim();
        const nameValidation = validatePublisherDisplayName(rawDisplay, { allowReserved: false });
        const safeDisplayName =
          nameValidation.ok && nameValidation.value ? nameValidation.value : `Publisher ${fallbackId}`;

        const newProfile = {
          user_id: currentUser.id,
          publisher_id: safeHandle,
          display_name: safeDisplayName,
          avatar_url: meta.avatar_url || '',
        };

        const { data: insertedData, error: insertError } = await supabase
          .from('publishers')
          .insert([newProfile])
          .select()
          .single();

        if (!insertError && insertedData) {
          setProfile(insertedData);
        } else if (insertError?.code === '23505') {
          // Fallback handle if GitHub handle collided with another publisher
          const uniqueFallback = {
            ...newProfile,
            publisher_id: `pub-${fallbackId}`,
            display_name: `Publisher ${fallbackId}`,
          };
          const { data: retryData } = await supabase
            .from('publishers')
            .insert([uniqueFallback])
            .select()
            .single();
          if (retryData) setProfile(retryData);
        }
      } else if (data) {
        setProfile(data);
        setIsNewAccount(meta.onboarding_completed !== true);
      }
    } catch (e) {
      console.error('Profile fetch error:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user);
      else {
        setProfile(null);
        setIsNewAccount(false);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  const refreshProfile = useCallback(async () => {
    if (!isSupabaseConfigured || !user?.id) return;
    await fetchProfile(user);
  }, [user, fetchProfile]);

  const getPublisherRedirectUrl = () => {
    const targetOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
    const base = (siteConfig.baseUrl || '/').replace(/\/$/, '');
    return `${targetOrigin}${base}/publisher`;
  };

  const signInWithGitHub = async () => {
    if (!isSupabaseConfigured) return;
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: getPublisherRedirectUrl(),
      },
    });
  };

  const signInWithGoogle = async () => {
    if (!isSupabaseConfigured) return;
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getPublisherRedirectUrl(),
      },
    });
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    await supabase.auth.signOut();
  };

  return {
    user,
    profile,
    isNewAccount,
    setIsNewAccount,
    refreshProfile,
    loading,
    signInWithGitHub,
    signInWithGoogle,
    signOut,
  };
}
