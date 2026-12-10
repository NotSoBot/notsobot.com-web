import { ArrowLeft, CheckCircle2, CircleAlert } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';

import { useAuth } from '@/auth';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { api, ApiRequestError } from '@/lib/api';


type VerifyState =
  | {status: 'loading'}
  | {status: 'verified', email: string}
  | {status: 'error', message: string};


export function VerifyEmailPage() {
  const { isAuthenticated } = useAuth();
  const { t } = useI18n();
  const [ searchParams ] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();
  const [ state, setState ] = useState<VerifyState>(() => token ? {status: 'loading'} : {status: 'error', message: t('verify_email.missing_token')});
  const firedForRef = useRef<string | null>(null);

  useEffect(() => {
    if (!token || firedForRef.current === token) {
      return;
    }
    firedForRef.current = token;
    let active = true;
    setState({status: 'loading'});
    api.verifyEmail({token}).then(
      (res) => {
        if (active) {
          setState({status: 'verified', email: res.email});
        }
      },
      (error) => {
        if (active) {
          const message = (error instanceof ApiRequestError && error.body?.message) ? error.body.message : t('errors.generic');
          setState({status: 'error', message});
        }
      },
    );
    return () => {
      active = false;
    };
  }, [token, t]);

  if (state.status === 'loading') {
    return (
      <FullPageMessage state='verifying' title={t('verify_email.loading')}>
        <Spinner/>
      </FullPageMessage>
    );
  }

  if (state.status === 'verified') {
    return (
      <FullPageMessage
        state='verified'
        title={t('verify_email.title')}
        description={t('verify_email.success', {email: state.email})}
      >
        <div className='flex flex-col items-center gap-4'>
          <CheckCircle2 aria-hidden className='size-10 text-success-text'/>
          <Link to={isAuthenticated ? Routes.DASHBOARD_SECURITY : Routes.AUTH_LOGIN} className='btn btn-primary'>
            {t(isAuthenticated ? 'verify_email.go_security' : 'verify_email.go_login')}
          </Link>
        </div>
      </FullPageMessage>
    );
  }

  return (
    <FullPageMessage
      state='error'
      title={t('verify_email.error_title')}
      description={state.message}
    >
      <div className='flex flex-col items-center gap-4'>
        <CircleAlert aria-hidden className='size-10 text-danger-text'/>
        <Link to={isAuthenticated ? Routes.DASHBOARD_SECURITY : Routes.AUTH_LOGIN} className='btn btn-secondary'>
          <ArrowLeft aria-hidden className='size-4'/>
          {t(isAuthenticated ? 'verify_email.go_security' : 'verify_email.go_login')}
        </Link>
      </div>
    </FullPageMessage>
  );
}
