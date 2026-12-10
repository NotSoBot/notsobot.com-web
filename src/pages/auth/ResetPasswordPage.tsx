import { CheckCircle2, CircleAlert, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';

import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Field, InlineError } from '@/components/ui/form';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { api, ApiRequestError } from '@/lib/api';


export function ResetPasswordPage() {
  const { t } = useI18n();
  const [ searchParams ] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();

  const [ newPassword, setNewPassword ] = useState('');
  const [ confirmPassword, setConfirmPassword ] = useState('');
  const [ showPasswords, setShowPasswords ] = useState(false);
  const [ pending, setPending ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);
  const [ done, setDone ] = useState(false);

  if (!token) {
    return (
      <FullPageMessage
        state='error'
        title={t('reset_password.title')}
        description={t('reset_password.missing_token')}
      >
        <div className='flex flex-col items-center gap-4'>
          <CircleAlert aria-hidden className='size-10 text-danger-text'/>
          <Link to={Routes.AUTH_LOGIN} className='btn btn-secondary'>{t('login.back_to_login')}</Link>
        </div>
      </FullPageMessage>
    );
  }

  if (done) {
    return (
      <FullPageMessage
        state='reset-done'
        title={t('reset_password.success_title')}
        description={t('reset_password.success_description')}
      >
        <div className='flex flex-col items-center gap-4'>
          <CheckCircle2 aria-hidden className='size-10 text-success-text'/>
          <Link to={Routes.AUTH_LOGIN} className='btn btn-primary'>{t('reset_password.go_login')}</Link>
        </div>
      </FullPageMessage>
    );
  }

  const mismatch = Boolean(confirmPassword && newPassword !== confirmPassword);
  const tooShort = Boolean(newPassword && newPassword.length < 10);
  const canSubmit = !pending && newPassword.length >= 10 && newPassword === confirmPassword;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }
    setPending(true);
    setError(null);
    try {
      await api.resetPassword({token, new_password: newPassword});
      setDone(true);
    } catch (err) {
      setError((err instanceof ApiRequestError && err.body?.message) ? err.body.message : t('errors.generic'));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className='mx-auto w-full max-w-md px-4 pt-8 pb-16 sm:pt-16'>
      <div className='card p-6 sm:p-7'>
        <div className='mb-6'>
          <div className='mb-3 inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface-2 text-fg'>
            <KeyRound aria-hidden className='size-5'/>
          </div>
          <h1 className='text-xl font-semibold text-white sm:text-2xl'>{t('reset_password.title')}</h1>
          <p className='mt-1.5 text-sm text-muted'>{t('reset_password.description')}</p>
        </div>

        <form onSubmit={onSubmit} className='space-y-4'>
          <Field
            label={t('reset_password.new_password')}
            error={tooShort ? t('reset_password.too_short') : undefined}
          >
            {(props) => (
              <div className='relative'>
                <input
                  {...props}
                  type={showPasswords ? 'text' : 'password'}
                  autoComplete='new-password'
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className='input pr-10'
                  maxLength={256}
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPasswords((v) => !v)}
                  aria-label={t(showPasswords ? 'login.hide_password' : 'login.show_password')}
                  className='absolute inset-y-0 right-1 my-auto flex size-8 cursor-pointer items-center justify-center rounded text-subtle hover:text-fg'
                >
                  {showPasswords ? <EyeOff className='size-4'/> : <Eye className='size-4'/>}
                </button>
              </div>
            )}
          </Field>

          <Field
            label={t('reset_password.confirm_password')}
            error={mismatch ? t('reset_password.mismatch') : undefined}
          >
            {(props) => (
              <input
                {...props}
                type={showPasswords ? 'text' : 'password'}
                autoComplete='new-password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className='input'
                maxLength={256}
                required
              />
            )}
          </Field>

          {error ? <InlineError>{error}</InlineError> : null}

          <button type='submit' disabled={!canSubmit} className='btn btn-primary w-full'>
            {t(pending ? 'reset_password.submitting' : 'reset_password.submit')}
          </button>
        </form>
      </div>
    </div>
  );
}
