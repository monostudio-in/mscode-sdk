import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import siteConfig from '@generated/docusaurus.config';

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
}

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<PublisherProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user);
      else setLoading(false);
    });

    // Listen for auth state mutations
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user);
      else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (currentUser: any) => {
    try {
      const { data, error } = await supabase
        .from('publishers')
        .select('*')
        .eq('user_id', currentUser.id)
        .single();

      if (error && error.code === 'PGRST116') {
        const meta = currentUser.user_metadata || {};
        const fallbackId = currentUser.id.split('-')[0];
        const rawHandle = String(meta.user_name || `user-${fallbackId}`)
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .replace(/-{2,}/g, '-')
          .slice(0, 39);

        const newProfile = {
          user_id: currentUser.id,
          publisher_id: rawHandle.length >= 2 ? rawHandle : `user-${fallbackId}`,
          display_name: meta.full_name || meta.user_name || `Publisher ${fallbackId}`,
          avatar_url: meta.avatar_url || '',
        };

        const { data: insertedData, error: insertError } = await supabase
          .from('publishers')
          .insert([newProfile])
          .select()
          .single();

        if (!insertError && insertedData) {
          setProfile(insertedData);
        }
      } else if (data) {
        setProfile(data);
      }
    } catch (e) {
      console.error("Profile fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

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
    loading,
    signInWithGitHub,
    signInWithGoogle,
    signOut
  };
}
