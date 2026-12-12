import React, { useEffect, useMemo, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { DS } from './_ds';
import { supabase, type PublisherProfile } from '@site/src/hooks/useAuth';
import {
  checkLivePublisherAvailability,
  detectNetworkCountry,
  savePublisherProfile,
  validatePublisherDisplayName,
  validatePublisherId,
  type LiveAvailabilityField,
} from '@site/src/utils/publisherValidation';

interface PublisherOnboardingWizardProps {
  user: any;
  profile: PublisherProfile | null;
  onProfileSaved: (updated: PublisherProfile) => void;
  onCompleted: () => void;
}

const HEARD_FROM_OPTIONS = [
  'GitHub',
  'Telegram Community',
  'YouTube',
  'Google / Search Engine',
  'Reddit / Developer Forum',
  'Friend or Colleague',
  'Other',
];

const ROLE_OPTIONS = [
  'Mobile / Android Developer',
  'Full-Stack / Web Developer',
  'Extension & Plugin Author',
  'UI / Theme Designer',
  'Student / Learner',
  'Hobbyist / Indie Builder',
  'Other',
];

const FALLBACK_COUNTRIES = [
  'Australia',
  'Bangladesh',
  'Brazil',
  'Canada',
  'Egypt',
  'France',
  'Germany',
  'India',
  'Indonesia',
  'Italy',
  'Japan',
  'Malaysia',
  'Mexico',
  'Netherlands',
  'Nigeria',
  'Pakistan',
  'Philippines',
  'Poland',
  'Singapore',
  'South Korea',
  'Spain',
  'Turkey',
  'United Kingdom',
  'United States',
  'Vietnam',
];

function buildCountryOptions(extraCountry?: string | null): string[] {
  const names = new Set<string>(FALLBACK_COUNTRIES);
  try {
    const intlAny = Intl as unknown as {
      supportedValuesOf?: (key: string) => string[];
      DisplayNames?: typeof Intl.DisplayNames;
    };
    if (typeof intlAny.supportedValuesOf === 'function' && typeof intlAny.DisplayNames === 'function') {
      const display = new intlAny.DisplayNames(['en'], { type: 'region' });
      for (const code of intlAny.supportedValuesOf('region')) {
        if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'ZZ') {
          const label = display.of(code);
          if (label && label !== code) names.add(label);
        }
      }
    }
  } catch {
    // Use fallback country list when Intl.supportedValuesOf('region') is unavailable
  }
  if (extraCountry && extraCountry.trim() && extraCountry !== 'Other') {
    names.add(extraCountry.trim());
  }
  const sorted = Array.from(names).sort((a, b) => a.localeCompare(b));
  sorted.push('Other');
  return sorted;
}

type StepNumber = 1 | 2 | 3 | 4 | 5;

const STEP_LABELS: Record<StepNumber, string> = {
  1: 'Discovery',
  2: 'Your Role',
  3: 'Country',
  4: 'Name & ID',
  5: 'Publish API Token',
};

export const PublisherOnboardingWizard: React.FC<PublisherOnboardingWizardProps> = ({
  user,
  profile,
  onProfileSaved,
  onCompleted,
}) => {
  const showcaseImg = useBaseUrl('/img/mono-social-card.png');

  const didInitIdentityRef = useRef<boolean>(false);
  const userChangedCountryRef = useRef<boolean>(false);

  const [step, setStep] = useState<StepNumber>(1);
  const [heardFrom, setHeardFrom] = useState<string>('GitHub');
  const [heardFromCustom, setHeardFromCustom] = useState<string>('');
  const [role, setRole] = useState<string>('Mobile / Android Developer');
  const [roleCustom, setRoleCustom] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [detectedCountry, setDetectedCountry] = useState<string | null>(null);
  const [detectingCountry, setDetectingCountry] = useState<boolean>(true);
  const [countryCustom, setCountryCustom] = useState<string>('');

  const [displayName, setDisplayName] = useState<string>(() => profile?.display_name || '');
  const [publisherId, setPublisherId] = useState<string>(() => profile?.publisher_id || '');
  const [nameTouched, setNameTouched] = useState<boolean>(false);
  const [handleTouched, setHandleTouched] = useState<boolean>(false);
  const [checkingAvail, setCheckingAvail] = useState<boolean>(false);
  const [handleStatus, setHandleStatus] = useState<LiveAvailabilityField | null>(null);
  const [nameStatus, setNameStatus] = useState<LiveAvailabilityField | null>(null);
  const [savingProfile, setSavingProfile] = useState<boolean>(false);
  const [stepError, setStepError] = useState<string | null>(null);

  const [tokenLabel, setTokenLabel] = useState<string>('MSCE CLI Token');
  const [tokenExpiry, setTokenExpiry] = useState<'30' | '90' | '365' | 'never'>('90');
  const [mintingToken, setMintingToken] = useState<boolean>(false);
  const [createdToken, setCreatedToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const countryOptions = useMemo(() => buildCountryOptions(detectedCountry), [detectedCountry]);

  // Auto-detect visitor country from the network on mount (never hardcode a default country)
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setDetectingCountry(true);

    detectNetworkCountry(controller.signal)
      .then((geo) => {
        if (!active) return;
        if (geo?.name) {
          setDetectedCountry(geo.name);
          if (!userChangedCountryRef.current) {
            setCountry(geo.name);
          }
        }
      })
      .finally(() => {
        if (active) setDetectingCountry(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  // Initialize recommended Name & ID at most ONCE when profile arrives; never refill after user clears an input
  useEffect(() => {
    if (didInitIdentityRef.current) return;
    if (!profile) return;
    didInitIdentityRef.current = true;
    setDisplayName((prev) => (prev ? prev : profile.display_name || ''));
    setPublisherId((prev) => (prev ? prev : profile.publisher_id || ''));
  }, [profile]);

  const savedName = (profile?.display_name || '').trim();
  const savedHandle = (profile?.publisher_id || '').trim();
  const trimmedName = displayName.trim();
  const trimmedHandle = publisherId.trim();

  const prefilledNameInvalid = Boolean(
    trimmedName && !validatePublisherDisplayName(trimmedName, { allowReserved: Boolean(profile?.verified) }).ok,
  );
  const prefilledHandleInvalid = Boolean(
    trimmedHandle && !validatePublisherId(trimmedHandle, { allowReserved: Boolean(profile?.verified) }).ok,
  );

  const shouldCheckName = Boolean(trimmedName) && (nameTouched || trimmedName !== savedName || prefilledNameInvalid);
  const shouldCheckHandle =
    Boolean(trimmedHandle) && (handleTouched || trimmedHandle !== savedHandle || prefilledHandleInvalid);

  // Live availability validation only for fields the user has edited (or if current prefilled value is invalid)
  useEffect(() => {
    if (step !== 4) return;
    if (!trimmedHandle) setHandleStatus(null);
    if (!trimmedName) setNameStatus(null);
    if (!shouldCheckHandle && !shouldCheckName) {
      if (!shouldCheckHandle && trimmedHandle) setHandleStatus(null);
      if (!shouldCheckName && trimmedName) setNameStatus(null);
      setCheckingAvail(false);
      return;
    }

    const controller = new AbortController();
    setCheckingAvail(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await checkLivePublisherAvailability({
          handle: shouldCheckHandle ? trimmedHandle : undefined,
          displayName: shouldCheckName ? trimmedName : undefined,
          userId: user?.id,
          allowReserved: Boolean(profile?.verified),
          signal: controller.signal,
        });
        setHandleStatus(shouldCheckHandle ? res.handle : null);
        setNameStatus(shouldCheckName ? res.displayName : null);
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          setStepError(null);
        }
      } finally {
        setCheckingAvail(false);
      }
    }, 280);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [step, trimmedHandle, trimmedName, shouldCheckHandle, shouldCheckName, user?.id, profile?.verified]);

  const resolvedHeardFrom = heardFrom === 'Other' ? heardFromCustom.trim() || 'Other' : heardFrom;
  const resolvedRole = role === 'Other' ? roleCustom.trim() || 'Other' : role;
  const resolvedCountry = country === 'Other' ? countryCustom.trim() : country;
  const canProceedCountry = Boolean(resolvedCountry);

  const canProceedIdentity =
    !checkingAvail &&
    Boolean(trimmedHandle) &&
    Boolean(trimmedName) &&
    (!shouldCheckHandle || Boolean(handleStatus?.checked && handleStatus.valid && handleStatus.available)) &&
    (!shouldCheckName || Boolean(nameStatus?.checked && nameStatus.valid && nameStatus.available));

  const handleSaveIdentityAndNext = async () => {
    setStepError(null);
    setSavingProfile(true);
    try {
      const saved = await savePublisherProfile({
        user,
        handle: publisherId,
        displayName,
        avatarUrl: profile?.avatar_url || user?.user_metadata?.avatar_url || '',
        allowReserved: Boolean(profile?.verified),
        onboarding: {
          heardFrom: resolvedHeardFrom,
          role: resolvedRole,
          country: resolvedCountry,
          completed: true,
        },
      });
      onProfileSaved(saved);
      setStep(5);
    } catch (err: any) {
      setStepError(err?.message || 'Unable to save publisher profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCreateToken = async () => {
    setMintingToken(true);
    setTokenError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) throw new Error('Active browser session is required.');

      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: tokenLabel.trim() || 'MSCE CLI Token',
          scopes: ['publish', 'read'],
          expiryDays: tokenExpiry === 'never' ? 'never' : Number(tokenExpiry),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || `Failed to mint publish token (${res.status}).`);
      setCreatedToken(String(json.token || ''));
    } catch (err: any) {
      setTokenError(err?.message || 'Could not create publish API token right now. You can skip and create one later in Settings.');
    } finally {
      setMintingToken(false);
    }
  };

  const copyText = (val: string, key: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    }
  };

  const renderAvailabilityHint = (label: string, status: LiveAvailabilityField | null) => {
    if (checkingAvail) {
      return (
        <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted }}>
          Checking live availability...
        </div>
      );
    }
    if (!status || !status.checked) return null;
    const isOk = status.valid && status.available;
    return (
      <div
        role="status"
        style={{
          marginTop: '6px',
          fontSize: '12px',
          fontWeight: 600,
          color: isOk ? DS.success : DS.danger,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '6px',
          lineHeight: 1.4,
        }}
      >
        <span aria-hidden="true">{isOk ? '✓' : '✕'}</span>
        <span>
          {isOk ? 'Available' : 'Not available'} — {label}: {status.reason}
        </span>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '44px 20px 80px' }}>
      <div
        style={{
          background: DS.surface,
          border: `1px solid ${DS.border}`,
          borderRadius: DS.radius3,
          overflow: 'hidden',
          boxShadow: DS.shadow2,
        }}
      >
        {/* Top Visual Banner */}
        <div
          style={{
            position: 'relative',
            height: '132px',
            overflow: 'hidden',
            borderBottom: `1px solid ${DS.border}`,
            background: '#090b0f',
          }}
        >
          <img
            src={showcaseImg}
            alt="Mono Studio visual"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.78 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(9,11,15,0.25) 0%, rgba(9,11,15,0.92) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '18px 28px',
            }}
          >
            <div style={{ fontFamily: DS.fontMono, fontSize: '11px', color: '#93c5fd', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Welcome to Mono Studio · Step {step} of 5
            </div>
            <h1 style={{ margin: '4px 0 0', fontSize: '21px', fontWeight: 800, color: '#ffffff' }}>
              {STEP_LABELS[step]}
            </h1>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', padding: '14px 28px 0' }}>
          {([1, 2, 3, 4, 5] as StepNumber[]).map((n) => (
            <div
              key={n}
              style={{
                height: '4px',
                borderRadius: '2px',
                background: n <= step ? DS.accent : DS.surface3,
                transition: 'background 0.2s ease',
              }}
            />
          ))}
        </div>

        {/* Step Body */}
        <div style={{ padding: '24px 28px 28px' }}>
          {step === 1 && (
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
                Where did you hear about Mono Studio?
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: '13px', color: DS.textMuted }}>
                Tell us how you discovered Mono Studio so we can improve developer docs and extension guides.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
                {HEARD_FROM_OPTIONS.map((opt) => {
                  const selected = heardFrom === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setHeardFrom(opt)}
                      style={{
                        textAlign: 'left',
                        padding: '12px 14px',
                        borderRadius: DS.radius2,
                        border: `1px solid ${selected ? DS.accent : DS.border}`,
                        background: selected ? DS.accentDim : DS.bg,
                        color: selected ? DS.textStrong : DS.text,
                        fontSize: '13px',
                        fontWeight: selected ? 700 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {heardFrom === 'Other' && (
                <div style={{ marginTop: '14px' }}>
                  <label className="ds-label" htmlFor="onb-heard-other">Please specify</label>
                  <input
                    id="onb-heard-other"
                    type="text"
                    className="ds-input"
                    value={heardFromCustom}
                    onChange={(e) => setHeardFromCustom(e.target.value)}
                    placeholder="Blog post, college workshop, conference..."
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="button" onClick={() => setStep(2)} className="ds-btn ds-btn-primary">
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
                What do you do?
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: '13px', color: DS.textMuted }}>
                Select the option that best describes your primary work or development focus.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
                {ROLE_OPTIONS.map((opt) => {
                  const selected = role === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setRole(opt)}
                      style={{
                        textAlign: 'left',
                        padding: '12px 14px',
                        borderRadius: DS.radius2,
                        border: `1px solid ${selected ? DS.accent : DS.border}`,
                        background: selected ? DS.accentDim : DS.bg,
                        color: selected ? DS.textStrong : DS.text,
                        fontSize: '13px',
                        fontWeight: selected ? 700 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {role === 'Other' && (
                <div style={{ marginTop: '14px' }}>
                  <label className="ds-label" htmlFor="onb-role-other">Describe your role</label>
                  <input
                    id="onb-role-other"
                    type="text"
                    className="ds-input"
                    value={roleCustom}
                    onChange={(e) => setRoleCustom(e.target.value)}
                    placeholder="DevOps engineer, instructor, security researcher..."
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <button type="button" onClick={() => setStep(1)} className="ds-btn ds-btn-ghost">
                  ← Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="ds-btn ds-btn-primary">
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
                Which country are you from?
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: '13px', color: DS.textMuted }}>
                Helps us prioritize regional store localization and language server mirrors.
              </p>

              <div>
                <label className="ds-label" htmlFor="onb-country">Country / Region</label>
                <select
                  id="onb-country"
                  className="ds-input"
                  value={country}
                  onChange={(e) => {
                    userChangedCountryRef.current = true;
                    setCountry(e.target.value);
                  }}
                >
                  <option value="">
                    {detectingCountry ? 'Detecting country from network...' : 'Select country'}
                  </option>
                  {countryOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {detectedCountry && country === detectedCountry && (
                  <div style={{ marginTop: '6px', fontSize: '12px', color: DS.textMuted }}>
                    Suggested from your network: <strong style={{ color: DS.text }}>{detectedCountry}</strong> (you can change this anytime).
                  </div>
                )}
              </div>

              {country === 'Other' && (
                <div style={{ marginTop: '14px' }}>
                  <label className="ds-label" htmlFor="onb-country-other">Enter your country</label>
                  <input
                    id="onb-country-other"
                    type="text"
                    className="ds-input"
                    value={countryCustom}
                    onChange={(e) => setCountryCustom(e.target.value)}
                    placeholder="Country name"
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <button type="button" onClick={() => setStep(2)} className="ds-btn ds-btn-ghost">
                  ← Back
                </button>
                <button
                  type="button"
                  disabled={!canProceedCountry}
                  onClick={() => setStep(4)}
                  className="ds-btn ds-btn-primary"
                  style={{ opacity: !canProceedCountry ? 0.55 : 1 }}
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
                Set your Publisher Name &amp; Namespace ID
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: '13px', color: DS.textMuted, lineHeight: 1.55 }}>
                Your Publisher ID prefixes extensions on the Store (e.g. <code>acme.my-extension</code>). Names or IDs resembling <strong>Mono Studio</strong> (such as <code>mono.studio</code>, <code>monostudio</code>, or <code>mono_studio</code>) are reserved.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                <div>
                  <label className="ds-label" htmlFor="onb-display-name">Publisher Display Name</label>
                  <input
                    id="onb-display-name"
                    type="text"
                    className="ds-input"
                    value={displayName}
                    onChange={(e) => {
                      setNameTouched(true);
                      setDisplayName(e.target.value);
                      if (!e.target.value.trim()) setNameStatus(null);
                      setStepError(null);
                    }}
                    placeholder="Acme Studio"
                  />
                  {renderAvailabilityHint('Display Name', nameStatus)}
                </div>

                <div>
                  <label className="ds-label" htmlFor="onb-pub-id">Publisher Namespace ID</label>
                  <input
                    id="onb-pub-id"
                    type="text"
                    className="ds-input"
                    style={{ fontFamily: DS.fontMono }}
                    value={publisherId}
                    onChange={(e) => {
                      setHandleTouched(true);
                      setPublisherId(e.target.value);
                      if (!e.target.value.trim()) setHandleStatus(null);
                      setStepError(null);
                    }}
                    placeholder="acme-dev"
                  />
                  {renderAvailabilityHint('Publisher ID', handleStatus)}
                </div>
              </div>

              {stepError && (
                <div style={{ marginTop: '14px', padding: '10px 14px', background: DS.dangerDim, border: `1px solid ${DS.danger}`, borderRadius: DS.radius2, color: DS.danger, fontSize: '13px' }}>
                  {stepError}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <button type="button" onClick={() => setStep(3)} disabled={savingProfile} className="ds-btn ds-btn-ghost">
                  ← Back
                </button>
                <button
                  type="button"
                  disabled={!canProceedIdentity || savingProfile}
                  onClick={handleSaveIdentityAndNext}
                  className="ds-btn ds-btn-primary"
                  style={{ opacity: !canProceedIdentity || savingProfile ? 0.55 : 1 }}
                >
                  {savingProfile ? 'Saving...' : 'Save & Next →'}
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 700, color: DS.textStrong }}>
                Create a Mono Studio Extension Publish API Token
              </h2>
              <p style={{ margin: '0 0 18px', fontSize: '13px', color: DS.textMuted, lineHeight: 1.55 }}>
                Optional: mint an <code>msce_live_...</code> token to publish extensions directly from the <code>@monostudio/msce</code> CLI or GitHub Actions. You can skip this step and create tokens anytime in Publisher Settings.
              </p>

              {!createdToken ? (
                <div style={{ background: DS.bg, border: `1px solid ${DS.border}`, borderRadius: DS.radius2, padding: '18px', marginBottom: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '14px' }}>
                    <div>
                      <label className="ds-label" htmlFor="onb-token-label">Token Name</label>
                      <input
                        id="onb-token-label"
                        type="text"
                        className="ds-input"
                        value={tokenLabel}
                        onChange={(e) => setTokenLabel(e.target.value)}
                        placeholder="MSCE CLI Token"
                      />
                    </div>
                    <div>
                      <label className="ds-label" htmlFor="onb-token-expiry">Expiration</label>
                      <select
                        id="onb-token-expiry"
                        className="ds-input"
                        value={tokenExpiry}
                        onChange={(e) => setTokenExpiry(e.target.value as '30' | '90' | '365' | 'never')}
                      >
                        <option value="30">30 days</option>
                        <option value="90">90 days</option>
                        <option value="365">1 year</option>
                        <option value="never">No expiration</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={mintingToken}
                    onClick={handleCreateToken}
                    className="ds-btn ds-btn-primary"
                  >
                    {mintingToken ? 'Creating API Token...' : 'Create Publish API Token'}
                  </button>

                  {tokenError && (
                    <div style={{ marginTop: '12px', fontSize: '12px', color: DS.danger }}>
                      {tokenError}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ padding: '16px 18px', background: DS.bg, border: `1px solid ${DS.success}`, borderRadius: DS.radius2, marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: DS.success }}>
                      Publish API Token ready — copy it now, it is displayed only once.
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(createdToken, 'token')}
                      className="ds-btn ds-btn-ghost"
                      style={{ padding: '4px 10px', fontSize: '12px' }}
                    >
                      {copiedKey === 'token' ? 'Copied' : 'Copy Token'}
                    </button>
                  </div>
                  <div style={{ padding: '10px 12px', background: DS.surface2, borderRadius: DS.radius, fontFamily: DS.fontMono, fontSize: '12px', color: DS.textStrong, wordBreak: 'break-all' }}>
                    {createdToken}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '12px' }}>
                <button type="button" onClick={() => setStep(4)} className="ds-btn ds-btn-ghost">
                  ← Back
                </button>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {!createdToken && (
                    <button type="button" onClick={onCompleted} className="ds-btn ds-btn-ghost">
                      Skip for now &amp; Go to Home →
                    </button>
                  )}
                  <button type="button" onClick={onCompleted} className="ds-btn ds-btn-primary">
                    {createdToken ? 'Go to Mono Studio Home →' : 'Finish & Open Home →'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
