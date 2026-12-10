import { ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router';

import { clearReturnTo, peekReturnTo, sanitizeReturnTo, useAuth } from '@/auth';
import { HANDOFF_PATH, HANDOFF_SITE_PARAM, isHandoffSite } from '@/auth/handoff';
import { openTelegramLoginPopup } from '@/auth/telegramWidget';
import { DiscordLogo } from '@/components/ui/DiscordLogo';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { TelegramLogo } from '@/components/ui/TelegramLogo';
import { Field, InlineError } from '@/components/ui/form';
import { config, Routes } from '@/config';
import { useI18n } from '@/i18n';
import { api, ApiRequestError } from '@/lib/api';
import { useAuthProvidersQuery } from '@/lib/api/dashboardQueries';
import { NOTSOBOT_SITE_URL, SiteIds, type SiteId } from '@/sites';


type LoginStep = 'credentials' | 'mfa' | 'forgot';


export function extractHandoffSite(nextPath: string): SiteId {
  try {
    const parsed = new URL(nextPath, NOTSOBOT_SITE_URL);
    if (parsed.pathname === HANDOFF_PATH || /^\/[a-z]{2}\/auth\/handoff$/i.test(parsed.pathname)) {
      const candidate = parsed.searchParams.get(HANDOFF_SITE_PARAM);
      if (isHandoffSite(candidate)) {
        return candidate;
      }
    }
  } catch {
    // fallback to NotSoBot for malformed paths
  }
  return SiteIds.NOTSOBOT;
}


// `/auth/login?next=/some/page` — unified sign-in screen (Discord OAuth or NotSoBot username/password + 2FA),
// or redirects straight to `next` if the visitor is already signed in.
export function LoginPage() {
  const { status, loginWithDiscord, completeLogin } = useAuth();
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const [ searchParams ] = useSearchParams();
  const next = sanitizeReturnTo(searchParams.get('next')) || peekReturnTo();
  const originSite = extractHandoffSite(next);
  const directDiscord = searchParams.get('direct') === 'discord';
  const providersQuery = useAuthProvidersQuery();
  const telegramBotId = providersQuery.data?.telegram.enabled ? providersQuery.data.telegram.bot_id : null;

  const [ step, setStep ] = useState<LoginStep>('credentials');
  const [ username, setUsername ] = useState('');
  const [ password, setPassword ] = useState('');
  const [ showPassword, setShowPassword ] = useState(false);
  const [ challengeToken, setChallengeToken ] = useState('');
  const [ mfaCode, setMfaCode ] = useState('');
  const [ forgotEmail, setForgotEmail ] = useState('');
  const [ forgotSent, setForgotSent ] = useState(false);
  const [ pending, setPending ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  useEffect(() => {
    if (directDiscord && config.authEnabled && (status === 'anonymous' || status === 'error')) {
      loginWithDiscord('login-page', next, {page: next});
    }
  }, [directDiscord, status, loginWithDiscord, next]);

  if (status === 'authenticated') {
    return <Navigate to={next} replace/>;
  }

  if (!config.authEnabled) {
    return <LoginDisabledMessage/>;
  }

  if (directDiscord || status === 'loading') {
    return (
      <FullPageMessage
        state={(status === 'loading') ? 'checking' : 'redirecting'}
        title={t(status === 'loading' ? 'login.checking' : 'login.redirecting')}
      >
        <Spinner/>
      </FullPageMessage>
    );
  }

  function extractError(err: unknown): string {
    if (err instanceof ApiRequestError && err.body?.message) {
      return err.body.message;
    }
    return t('errors.generic');
  }

  async function onCredentialsSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending || !username.trim() || !password) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      const res = await api.loginNative({username: username.trim(), password});
      if ('mfa_required' in res && res.mfa_required) {
        setChallengeToken(res.challenge_token);
        setMfaCode('');
        setStep('mfa');
        return;
      }
      if ('token' in res) {
        clearReturnTo();
        completeLogin(res.token, res.user);
        navigate(next, {replace: true});
      }
    } catch (err) {
      setError(extractError(err));
    } finally {
      setPending(false);
    }
  }

  async function onMfaSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending || !mfaCode.trim() || !challengeToken) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      const res = await api.loginMfa({challenge_token: challengeToken, code: mfaCode.trim()});
      clearReturnTo();
      completeLogin(res.token, res.user);
      navigate(next, {replace: true});
    } catch (err) {
      setError(extractError(err));
    } finally {
      setPending(false);
    }
  }

  async function onForgotSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending || !forgotEmail.trim()) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      await api.forgotPassword({email: forgotEmail.trim(), site: originSite});
      setForgotSent(true);
    } catch (err) {
      setError(extractError(err));
    } finally {
      setPending(false);
    }
  }

  function switchStep(target: LoginStep) {
    setError(null);
    setForgotSent(false);
    setStep(target);
  }

  async function onTelegramLogin() {
    if (pending || !telegramBotId) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      const payload = await openTelegramLoginPopup(telegramBotId, {lang: language});
      if (!payload) {
        return;
      }
      const res = await api.loginTelegram(payload);
      clearReturnTo();
      completeLogin(res.token, res.user);
      navigate(next, {replace: true});
    } catch (err) {
      setError(extractError(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className='mx-auto w-full max-w-md px-4 pt-6 pb-16 sm:pt-14'>
      <div className='card p-6 sm:p-7'>
        <h1 className='text-xl font-semibold text-white sm:text-2xl'>{t('login.heading')}</h1>

        <div className='mt-5 space-y-2.5'>
          <button
            type='button'
            disabled={pending}
            onClick={() => loginWithDiscord('login-page', next, {page: next})}
            className='btn btn-discord w-full font-medium'
          >
            <DiscordLogo aria-hidden className='size-4 shrink-0'/>
            {t('login.continue_discord')}
          </button>
          {telegramBotId ? (
            <button
              type='button'
              disabled={pending}
              onClick={() => void onTelegramLogin()}
              className='btn btn-telegram w-full font-medium'
            >
              <TelegramLogo aria-hidden className='size-4 shrink-0'/>
              {t('login.continue_telegram')}
            </button>
          ) : null}
        </div>

        <div className='my-5 flex items-center gap-3 text-xs text-subtle'>
          <span aria-hidden className='h-px flex-1 bg-line'/>
          <span>{t('login.or_native')}</span>
          <span aria-hidden className='h-px flex-1 bg-line'/>
        </div>

        {(step === 'credentials') ? (
          <form onSubmit={onCredentialsSubmit} className='space-y-4'>
            <Field label={t('login.username')}>
              {(props) => (
                <input
                  {...props}
                  type='text'
                  autoComplete='username'
                  placeholder={t('login.username_placeholder')}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className='input'
                  maxLength={64}
                  required
                />
              )}
            </Field>

            <Field label={t('login.password')}>
              {(props) => (
                <div className='space-y-1.5'>
                  <div className='relative'>
                    <input
                      {...props}
                      type={showPassword ? 'text' : 'password'}
                      autoComplete='current-password'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className='input pr-10'
                      maxLength={256}
                      required
                    />
                    <button
                      type='button'
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={t(showPassword ? 'login.hide_password' : 'login.show_password')}
                      className='absolute inset-y-0 right-1 my-auto flex size-8 cursor-pointer items-center justify-center rounded text-subtle hover:text-fg'
                    >
                      {showPassword ? <EyeOff className='size-4'/> : <Eye className='size-4'/>}
                    </button>
                  </div>
                  <div className='flex justify-end'>
                    <button
                      type='button'
                      onClick={() => switchStep('forgot')}
                      className='cursor-pointer text-xs text-subtle transition-colors hover:text-white'
                    >
                      {t('login.forgot_link')}
                    </button>
                  </div>
                </div>
              )}
            </Field>

            {error ? <InlineError>{error}</InlineError> : null}

            <button
              type='submit'
              disabled={pending || !username.trim() || !password}
              className='btn btn-primary w-full'
            >
              {t(pending ? 'login.submitting' : 'login.submit')}
            </button>

            <p className='text-xs leading-relaxed text-subtle'>{t('login.no_password_hint')}</p>
          </form>
        ) : (step === 'mfa') ? (
          <form onSubmit={onMfaSubmit} className='space-y-4'>
            <div className='flex items-start gap-2.5 rounded-lg border border-line bg-surface-2 p-3'>
              <ShieldCheck aria-hidden className='mt-0.5 size-5 shrink-0 text-fg'/>
              <div className='min-w-0'>
                <p className='text-sm font-medium text-white'>{t('login.mfa_heading')}</p>
                <p className='mt-0.5 text-xs text-muted'>{t('login.mfa_description')}</p>
              </div>
            </div>

            <Field label={t('login.mfa_code')}>
              {(props) => (
                <input
                  {...props}
                  type='text'
                  inputMode='text'
                  autoComplete='one-time-code'
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  className='input font-mono tracking-wider tabular-nums'
                  maxLength={32}
                  autoFocus
                  required
                />
              )}
            </Field>

            {error ? <InlineError>{error}</InlineError> : null}

            <div className='space-y-2'>
              <button
                type='submit'
                disabled={pending || !mfaCode.trim()}
                className='btn btn-primary w-full'
              >
                {t(pending ? 'login.mfa_verifying' : 'login.mfa_verify')}
              </button>
              <button
                type='button'
                onClick={() => switchStep('credentials')}
                className='btn btn-ghost w-full'
              >
                <ArrowLeft aria-hidden className='size-4'/>
                {t('login.back_to_login')}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={onForgotSubmit} className='space-y-4'>
            <div className='flex items-start gap-2.5 rounded-lg border border-line bg-surface-2 p-3'>
              <KeyRound aria-hidden className='mt-0.5 size-5 shrink-0 text-fg'/>
              <div className='min-w-0'>
                <p className='text-sm font-medium text-white'>{t('login.forgot_heading')}</p>
                <p className='mt-0.5 text-xs text-muted'>{t('login.forgot_description')}</p>
              </div>
            </div>

            {forgotSent ? (
              <div className='flex items-start gap-2.5 rounded-lg border border-line bg-surface-2 p-3 text-sm text-fg'>
                <CheckCircle2 aria-hidden className='mt-0.5 size-4 shrink-0 text-success-text'/>
                <span>{t('login.forgot_sent')}</span>
              </div>
            ) : (
              <Field label={t('login.forgot_email')}>
                {(props) => (
                  <input
                    {...props}
                    type='email'
                    autoComplete='email'
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className='input'
                    maxLength={320}
                    autoFocus
                    required
                  />
                )}
              </Field>
            )}

            {error ? <InlineError>{error}</InlineError> : null}

            <div className='space-y-2'>
              {!forgotSent ? (
                <button
                  type='submit'
                  disabled={pending || !forgotEmail.trim()}
                  className='btn btn-primary w-full'
                >
                  {t(pending ? 'login.forgot_sending' : 'login.forgot_submit')}
                </button>
              ) : null}
              <button
                type='button'
                onClick={() => switchStep('credentials')}
                className='btn btn-ghost w-full'
              >
                <ArrowLeft aria-hidden className='size-4'/>
                {t('login.back_to_login')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}


// shown on the login and callback routes when this build has auth turned off (VITE_AUTH_ENABLED)
export function LoginDisabledMessage() {
  const { t } = useI18n();
  return (
    <FullPageMessage state='disabled' title={t('login.disabled_title')} description={t('login.disabled_description')}>
      <Link to={Routes.HOME} className='btn btn-secondary'>{t('common.go_home')}</Link>
    </FullPageMessage>
  );
}
