import { useEffect, useRef } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router';

import { sanitizeReturnTo, useAuth } from '@/auth';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { config, Routes } from '@/config';
import { splitLanguagePath, useI18n } from '@/i18n';

// Bookmarks, protected routes and links from recovery emails all use Space.
export function LoginPage() {
  const { status, login } = useAuth();
  const [params] = useSearchParams();
  const started = useRef(false);
  const next = splitLanguagePath(sanitizeReturnTo(params.get('next')) || '/').path;
  const legacy = next.startsWith('/auth/handoff?');
  useEffect(() => {
    if (!config.authEnabled || legacy || status === 'loading' || status === 'authenticated' || started.current) return;
    started.current = true;
    login('login-page', next, {directDiscord: params.get('direct') === 'discord'});
  }, [legacy, login, next, params, status]);
  if (!config.authEnabled) return <LoginDisabledMessage/>;
  if (legacy || status === 'authenticated') return <Navigate to={next} replace/>;
  return <FullPageMessage><Spinner/></FullPageMessage>;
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
