import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { useAuth } from '@/auth';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { config } from '@/config';
import { useI18n } from '@/i18n';
import { AnalyticsEvents, trackEvent } from '@/lib/analytics';
import { apiRequest } from '@/lib/api';

import { redeemOnce, startCallback } from './authCallbackFlow';
import { LoginDisabledMessage } from './LoginPage';

export function SpaceCallbackPage() {
  const { t } = useI18n();
  const { completeLogin } = useAuth();
  const { search } = useLocation();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!config.authEnabled) return;
    const start = startCallback(search);
    window.history.replaceState(window.history.state, '', window.location.pathname);
    if (start.kind === 'cancelled') {
      // A protected page would immediately send the user back to sign-in.
      window.location.replace('/');
      return;
    }
    if (start.kind !== 'redeem') {
      setFailed(true);
      return;
    }
    let active = true;
    void redeemOnce(start.code, start.state, (code, state) => apiRequest<{token: string}>('/auth/handoff/redeem', {
      auth: false, method: 'POST', body: {target: 'notsobot', code, state},
    })).then((token) => {
      if (!active) return;
      completeLogin(token);
      trackEvent(AnalyticsEvents.LOGIN_DONE);
      window.location.replace(start.returnTo);
    }, () => {if (active) setFailed(true);});
    return () => {active = false;};
  }, [completeLogin, search]);
  if (!config.authEnabled) return <LoginDisabledMessage/>;
  if (failed) return <FullPageMessage title={t('login.failed_title')}>
    <Link to='/auth/login' className='btn btn-primary'>{t('common.try_again')}</Link>
    <Link to='/' className='btn btn-secondary'>{t('common.go_home')}</Link>
  </FullPageMessage>;
  return <FullPageMessage><Spinner/></FullPageMessage>;
}
