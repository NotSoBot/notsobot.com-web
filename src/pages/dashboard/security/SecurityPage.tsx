import { Check, Copy, KeyRound, Mail, RotateCcw, Shield, ShieldCheck, ShieldOff, Upload, UserCheck } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { useAuth } from '@/auth';
import { ModalFooter } from '@/components/ui/DetailModal';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { useI18n } from '@/i18n';
import type { MeSecurity, TotpSetupPayload } from '@/lib/api';
import {
  errorMessage,
  useChangeMePasswordMutation,
  useDeleteMeAvatarMutation,
  useDeleteMeSecurityEmailMutation,
  useDisableMeTotpMutation,
  useEnableMeTotpMutation,
  useMeSecurityQuery,
  usePatchMeProfileMutation,
  usePutMeAvatarMutation,
  usePutMeSecurityEmailMutation,
  usePutMeSecurityLoginMutation,
  useRegenerateMeRecoveryCodesMutation,
  useResendMeSecurityEmailMutation,
  useSetupMeTotpMutation,
} from '@/lib/api/dashboardQueries';
import { isCustomAssetHash } from '@/lib/discord';
import { cn } from '@/lib/utils';

import { DashboardHeader, ErrorPanel, Field, InlineError, Panel, PanelSkeleton } from '../ui';


type TotpModalMode =
  | null
  | {kind: 'setup', setup: TotpSetupPayload, codes?: null}
  | {kind: 'recovery', codes: Array<string>}
  | {kind: 'regenerate'}
  | {kind: 'disable'};


export function SecurityPage() {
  const { user } = useAuth();
  const { t } = useI18n();
  const toast = useToast();
  const securityQuery = useMeSecurityQuery();

  if (!user) {
    return null;
  }

  if (securityQuery.isPending) {
    return (
      <div>
        <DashboardHeader title={t('security.title')} description={t('security.description')}/>
        <PanelSkeleton rows={4}/>
      </div>
    );
  }

  if (securityQuery.isError) {
    return (
      <div>
        <DashboardHeader title={t('security.title')} description={t('security.description')}/>
        <ErrorPanel
          title={t('security.load_error')}
          message={errorMessage(securityQuery.error)}
          onRetry={() => void securityQuery.refetch()}
          retrying={securityQuery.isFetching}
        />
      </div>
    );
  }

  const security = securityQuery.data;

  return (
    <div className='space-y-6'>
      <DashboardHeader title={t('security.title')} description={t('security.description')}/>
      <ProfilePanel security={security} toast={toast}/>
      <NativeLoginPanel security={security} toast={toast}/>
      <RecoveryEmailPanel security={security} toast={toast}/>
      <TwoFactorPanel security={security} toast={toast}/>
      <LinkedPlatformsPanel security={security}/>
    </div>
  );
}


function ProfilePanel({ security, toast }: {security: MeSecurity, toast: (text: string, variant?: 'success' | 'error') => void}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);
  const putAvatar = usePutMeAvatarMutation();
  const deleteAvatar = useDeleteMeAvatarMutation();
  const patchProfile = usePatchMeProfileMutation();

  const savedDisplayName = security.profile.display_name ?? '';
  const [ displayName, setDisplayName ] = useState(savedDisplayName);
  useEffect(() => {
    setDisplayName(savedDisplayName);
  }, [savedDisplayName]);

  const trimmed = displayName.trim();
  const nameDirty = trimmed !== savedDisplayName.trim();
  const hasCustomAvatar = isCustomAssetHash(user?.avatar ?? security.profile.avatar);

  function onPickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }
    putAvatar.mutate(file, {
      onSuccess: () => toast(t('security.profile.avatar_saved')),
      onError: (err) => toast(errorMessage(err), 'error'),
    });
  }

  function onResetAvatar() {
    deleteAvatar.mutate(undefined, {
      onSuccess: () => toast(t('security.profile.avatar_reset')),
      onError: (err) => toast(errorMessage(err), 'error'),
    });
  }

  function onSaveName(event: React.FormEvent) {
    event.preventDefault();
    if (!nameDirty || patchProfile.isPending) {
      return;
    }
    patchProfile.mutate(
      {display_name: trimmed || null},
      {
        onSuccess: () => toast(t('security.profile.name_saved')),
        onError: (err) => toast(errorMessage(err), 'error'),
      },
    );
  }

  return (
    <Panel
      title={t('security.profile.title')}
      description={t('security.profile.description')}
      accent='#f0b232'
    >
      <div className='space-y-6'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-4'>
            {user ? <UserAvatar user={user} size={128} className='size-16 shrink-0 rounded-full border border-line bg-surface-3 object-cover'/> : null}
            <div className='min-w-0'>
              <p className='text-sm font-medium text-white'>{t('security.profile.avatar')}</p>
              <p className='mt-0.5 text-xs text-muted'>{t('security.profile.avatar_hint')}</p>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <input
              ref={fileRef}
              type='file'
              accept='image/png,image/jpeg,image/webp,image/gif'
              className='sr-only'
              onChange={onPickFile}
            />
            <button
              type='button'
              className='btn btn-secondary btn-sm min-w-32'
              disabled={putAvatar.isPending || deleteAvatar.isPending}
              onClick={() => fileRef.current?.click()}
            >
              <Upload aria-hidden className='size-4'/>
              {t(putAvatar.isPending ? 'security.profile.uploading' : 'security.profile.upload_avatar')}
            </button>
            <button
              type='button'
              className='btn btn-ghost btn-sm'
              disabled={!hasCustomAvatar || putAvatar.isPending || deleteAvatar.isPending}
              onClick={onResetAvatar}
            >
              <RotateCcw aria-hidden className='size-4'/>
              {t('security.profile.reset_avatar')}
            </button>
          </div>
        </div>

        <form onSubmit={onSaveName} className='flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-end'>
          <div className='min-w-0 flex-1'>
            <Field label={t('security.profile.display_name')} hint={t('security.profile.display_name_hint')}>
              {(props) => (
                <input
                  {...props}
                  type='text'
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t('security.profile.display_name_placeholder')}
                  className='input'
                  maxLength={64}
                />
              )}
            </Field>
          </div>
          <button
            type='submit'
            disabled={!nameDirty || patchProfile.isPending}
            className='btn btn-primary btn-sm shrink-0 sm:mb-6'
          >
            {t('security.profile.save_name')}
          </button>
        </form>
      </div>
    </Panel>
  );
}


function NativeLoginPanel({ security, toast }: {security: MeSecurity, toast: (text: string, variant?: 'success' | 'error') => void}) {
  const { t } = useI18n();
  const putLogin = usePutMeSecurityLoginMutation();
  const changePw = useChangeMePasswordMutation();
  const hasPassword = security.login.has_password;

  const [ username, setUsername ] = useState(security.login.username ?? '');
  const [ currentPassword, setCurrentPassword ] = useState('');
  const [ newPassword, setNewPassword ] = useState('');
  const [ error, setError ] = useState<string | null>(null);

  useEffect(() => {
    setUsername(security.login.username ?? '');
  }, [security.login.username]);

  const normalizedUsername = username.trim().toLowerCase();
  const usernameChanged = normalizedUsername !== (security.login.username ?? '');
  const pending = putLogin.isPending || changePw.isPending;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) {
      return;
    }
    setError(null);
    try {
      if (!hasPassword || usernameChanged) {
        await putLogin.mutateAsync({
          username: normalizedUsername,
          password: newPassword,
          ...(hasPassword ? {current_password: currentPassword} : {}),
        });
      } else {
        await changePw.mutateAsync({
          current_password: currentPassword,
          new_password: newPassword,
        });
      }
      setCurrentPassword('');
      setNewPassword('');
      toast(t('security.login.saved'));
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <Panel
      title={t('security.login.title')}
      description={hasPassword ? t('security.login.description') : t('security.login.create_hint')}
      accent='#00b0f4'
    >
      <form onSubmit={onSubmit} className='space-y-4'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Field label={t('security.login.username')} hint={t('security.login.username_hint')}>
            {(props) => (
              <input
                {...props}
                type='text'
                autoComplete='username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className='input'
                minLength={3}
                maxLength={32}
                required
              />
            )}
          </Field>

          {hasPassword ? (
            <Field label={t('security.login.current_password')}>
              {(props) => (
                <input
                  {...props}
                  type='password'
                  autoComplete='current-password'
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className='input'
                  maxLength={256}
                  required
                />
              )}
            </Field>
          ) : null}

          <Field label={t('security.login.new_password')} hint={t('security.login.password_hint')}>
            {(props) => (
              <input
                {...props}
                type='password'
                autoComplete='new-password'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className='input'
                minLength={10}
                maxLength={256}
                required
              />
            )}
          </Field>
        </div>

        {error ? <InlineError>{error}</InlineError> : null}

        <div className='flex justify-end'>
          <button
            type='submit'
            disabled={pending || !normalizedUsername || newPassword.length < 10 || (hasPassword && !currentPassword)}
            className='btn btn-primary btn-sm'
          >
            <KeyRound aria-hidden className='size-4'/>
            {t(hasPassword ? 'security.login.update_password' : 'security.login.save')}
          </button>
        </div>
      </form>
    </Panel>
  );
}


function RecoveryEmailPanel({ security, toast }: {security: MeSecurity, toast: (text: string, variant?: 'success' | 'error') => void}) {
  const { t } = useI18n();
  const putEmail = usePutMeSecurityEmailMutation();
  const resendEmail = useResendMeSecurityEmailMutation();
  const deleteEmail = useDeleteMeSecurityEmailMutation();

  const hasPassword = security.login.has_password;
  const savedEmail = security.login.email ?? '';
  const emailVerified = security.login.email_verified;

  const [ email, setEmail ] = useState(savedEmail);
  const [ currentPassword, setCurrentPassword ] = useState('');
  const [ confirmRemove, setConfirmRemove ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  useEffect(() => {
    setEmail(savedEmail);
    setConfirmRemove(false);
    setCurrentPassword('');
  }, [savedEmail]);

  const normalized = email.trim().toLowerCase();
  const needsPasswordForChange = emailVerified && normalized !== savedEmail;
  const pending = putEmail.isPending || resendEmail.isPending || deleteEmail.isPending;

  async function onSaveEmail(event: React.FormEvent) {
    event.preventDefault();
    if (!hasPassword || pending || !normalized) {
      return;
    }
    setError(null);
    try {
      const res = await putEmail.mutateAsync({
        email: normalized,
        ...(needsPasswordForChange ? {current_password: currentPassword} : {}),
      });
      setCurrentPassword('');
      toast(t(res.verification_sent ? 'security.email.saved_sent' : 'security.email.saved_no_delivery'));
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function onResend() {
    if (pending) {
      return;
    }
    setError(null);
    try {
      await resendEmail.mutateAsync();
      toast(t('security.email.resent'));
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  async function onRemove() {
    if (pending) {
      return;
    }
    if (emailVerified && !confirmRemove) {
      setConfirmRemove(true);
      setError(null);
      return;
    }
    setError(null);
    try {
      await deleteEmail.mutateAsync(emailVerified ? {current_password: currentPassword} : {});
      setCurrentPassword('');
      setConfirmRemove(false);
      toast(t('security.email.removed'));
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <Panel
      title={t('security.email.title')}
      description={t('security.email.description')}
      accent='#3ba55c'
      actions={
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
            emailVerified
              ? 'border-success/40 bg-success/15 text-success-text'
              : savedEmail
                ? 'border-warning/40 bg-warning/15 text-warning-text'
                : 'border-line bg-surface-2 text-subtle',
          )}
        >
          <Mail aria-hidden className='size-3.5'/>
          {t(emailVerified ? 'security.email.status_verified' : savedEmail ? 'security.email.status_pending' : 'security.email.status_none')}
        </span>
      }
    >
      {!hasPassword ? (
        <p className='text-sm text-muted'>{t('security.email.need_login')}</p>
      ) : (
        <form onSubmit={onSaveEmail} className='space-y-4'>
          {!security.email_delivery_configured ? (
            <p className='rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-muted'>
              {t('security.email.delivery_disabled')}
            </p>
          ) : null}

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <Field label={t('security.email.label')}>
              {(props) => (
                <input
                  {...props}
                  type='email'
                  autoComplete='email'
                  placeholder={t('security.email.placeholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='input'
                  maxLength={320}
                  required
                />
              )}
            </Field>

            {(needsPasswordForChange || confirmRemove) ? (
              <Field label={t('security.login.current_password')}>
                {(props) => (
                  <input
                    {...props}
                    type='password'
                    autoComplete='current-password'
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className='input'
                    maxLength={256}
                    required
                  />
                )}
              </Field>
            ) : null}
          </div>

          {error ? <InlineError>{error}</InlineError> : null}

          <div className='flex flex-wrap items-center justify-end gap-2'>
            {(savedEmail && !emailVerified && security.email_delivery_configured) ? (
              <button
                type='button'
                disabled={pending}
                onClick={() => void onResend()}
                className='btn btn-secondary btn-sm'
              >
                {t('security.email.resend')}
              </button>
            ) : null}
            {savedEmail ? (
              <button
                type='button'
                disabled={pending || (confirmRemove && emailVerified && !currentPassword)}
                onClick={() => void onRemove()}
                className='btn btn-danger btn-sm'
              >
                {t('security.email.remove')}
              </button>
            ) : null}
            <button
              type='submit'
              disabled={pending || !normalized || (needsPasswordForChange && !currentPassword)}
              className='btn btn-primary btn-sm'
            >
              {t('security.email.save')}
            </button>
          </div>
        </form>
      )}
    </Panel>
  );
}


function TwoFactorPanel({ security, toast }: {security: MeSecurity, toast: (text: string, variant?: 'success' | 'error') => void}) {
  const { t } = useI18n();
  const titleId = useId();
  const setupMut = useSetupMeTotpMutation();
  const enableMut = useEnableMeTotpMutation();
  const disableMut = useDisableMeTotpMutation();
  const regenMut = useRegenerateMeRecoveryCodesMutation();

  const [ modal, setModal ] = useState<TotpModalMode>(null);
  const [ code, setCode ] = useState('');
  const [ currentPassword, setCurrentPassword ] = useState('');
  const [ modalError, setModalError ] = useState<string | null>(null);
  const [ copiedKey, setCopiedKey ] = useState(false);
  const [ copiedCodes, setCopiedCodes ] = useState(false);

  const hasPassword = security.login.has_password;
  const enabled = security.login.totp_enabled;

  function openSetup() {
    setModalError(null);
    setCode('');
    setCopiedKey(false);
    setupMut.mutate(undefined, {
      onSuccess: (setup) => setModal({kind: 'setup', setup}),
      onError: (err) => toast(errorMessage(err), 'error'),
    });
  }

  function closeModal() {
    setModal(null);
    setModalError(null);
    setCode('');
    setCurrentPassword('');
  }

  function copyText(value: string, target: 'key' | 'codes') {
    void navigator.clipboard?.writeText(value).then(() => {
      if (target === 'key') {
        setCopiedKey(true);
        window.setTimeout(() => setCopiedKey(false), 1800);
      } else {
        setCopiedCodes(true);
        window.setTimeout(() => setCopiedCodes(false), 1800);
      }
    });
  }

  async function onEnableSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (enableMut.isPending || !code.trim()) {
      return;
    }
    setModalError(null);
    try {
      const res = await enableMut.mutateAsync({code: code.trim()});
      setCode('');
      setCopiedCodes(false);
      setModal({kind: 'recovery', codes: res.recovery_codes});
    } catch (err) {
      setModalError(errorMessage(err));
    }
  }

  async function onRegenerateSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (regenMut.isPending || !currentPassword || !code.trim()) {
      return;
    }
    setModalError(null);
    try {
      const res = await regenMut.mutateAsync({current_password: currentPassword, code: code.trim()});
      setCurrentPassword('');
      setCode('');
      setCopiedCodes(false);
      setModal({kind: 'recovery', codes: res.recovery_codes});
    } catch (err) {
      setModalError(errorMessage(err));
    }
  }

  async function onDisableSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (disableMut.isPending || !currentPassword || !code.trim()) {
      return;
    }
    setModalError(null);
    try {
      await disableMut.mutateAsync({current_password: currentPassword, code: code.trim()});
      closeModal();
      toast(t('security.totp.disabled_toast'));
    } catch (err) {
      setModalError(errorMessage(err));
    }
  }

  return (
    <>
      <Panel
        title={t('security.totp.title')}
        description={t('security.totp.description')}
        accent='#eb459e'
        actions={
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
              enabled ? 'border-success/40 bg-success/15 text-success-text' : 'border-line bg-surface-2 text-subtle',
            )}
          >
            {enabled ? <ShieldCheck aria-hidden className='size-3.5'/> : <Shield aria-hidden className='size-3.5'/>}
            {t(enabled ? 'security.totp.enabled_badge' : 'security.totp.disabled_badge')}
          </span>
        }
      >
        {!hasPassword ? (
          <p className='text-sm text-muted'>{t('security.totp.need_login')}</p>
        ) : !enabled ? (
          <div className='flex justify-end'>
            <button
              type='button'
              disabled={setupMut.isPending}
              onClick={openSetup}
              className='btn btn-primary btn-sm'
            >
              <ShieldCheck aria-hidden className='size-4'/>
              {t('security.totp.setup')}
            </button>
          </div>
        ) : (
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-sm text-muted tabular-nums'>
              {t('security.totp.codes_remaining', {count: security.login.recovery_codes_remaining})}
            </p>
            <div className='flex flex-wrap items-center gap-2'>
              <button
                type='button'
                className='btn btn-secondary btn-sm'
                onClick={() => {
                  setModalError(null);
                  setCode('');
                  setCurrentPassword('');
                  setModal({kind: 'regenerate'});
                }}
              >
                {t('security.totp.regenerate')}
              </button>
              <button
                type='button'
                className='btn btn-danger btn-sm'
                onClick={() => {
                  setModalError(null);
                  setCode('');
                  setCurrentPassword('');
                  setModal({kind: 'disable'});
                }}
              >
                <ShieldOff aria-hidden className='size-4'/>
                {t('security.totp.disable')}
              </button>
            </div>
          </div>
        )}
      </Panel>

      {modal ? (
        <Modal
          labelledBy={titleId}
          onClose={closeModal}
          anchor='top'
          stickyClose
          className='max-w-lg'
        >
          <div className='border-b border-line px-4 pt-5 pb-3 pr-14 sm:px-6'>
            <h2 id={titleId} className='text-base leading-6 font-semibold text-white sm:text-lg'>
              {modal.kind === 'recovery'
                ? t('security.totp.recovery_heading')
                : modal.kind === 'regenerate'
                  ? t('security.totp.regenerate')
                  : modal.kind === 'disable'
                    ? t('security.totp.disable')
                    : t('security.totp.modal_title')}
            </h2>
          </div>

          {(modal.kind === 'setup') ? (
            <form onSubmit={onEnableSubmit}>
              <div className='space-y-4 px-4 py-4 sm:px-6'>
                <p className='text-sm text-muted'>{t('security.totp.scan_step')}</p>
                <div className='mx-auto w-fit rounded-lg bg-white p-2.5'>
                  <img
                    src={modal.setup.qr_data_url}
                    alt={t('security.totp.modal_title')}
                    className='size-40'
                  />
                </div>
                <div className='rounded-lg border border-line bg-surface-2 px-3 py-2.5'>
                  <div className='flex items-center justify-between gap-2'>
                    <div className='min-w-0'>
                      <p className='text-xs text-subtle'>{t('security.totp.manual_key')}</p>
                      <p className='mt-0.5 truncate font-mono text-sm text-white'>{modal.setup.secret}</p>
                    </div>
                    <button
                      type='button'
                      onClick={() => copyText(modal.setup.secret, 'key')}
                      className='btn btn-secondary btn-sm min-w-24 shrink-0'
                    >
                      {copiedKey ? <Check aria-hidden className='size-3.5'/> : <Copy aria-hidden className='size-3.5'/>}
                      {t(copiedKey ? 'security.totp.copied' : 'security.totp.copy')}
                    </button>
                  </div>
                </div>
                <Field label={t('security.totp.code_label')}>
                  {(props) => (
                    <input
                      {...props}
                      type='text'
                      inputMode='numeric'
                      autoComplete='one-time-code'
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className='input font-mono tracking-wider tabular-nums'
                      maxLength={16}
                      data-autofocus
                      required
                    />
                  )}
                </Field>
                {modalError ? <InlineError>{modalError}</InlineError> : null}
              </div>
              <ModalFooter>
                <button
                  type='submit'
                  disabled={enableMut.isPending || code.replace(/\D+/g, '').length !== 6}
                  className='btn btn-primary btn-sm'
                >
                  {t('security.totp.enable')}
                </button>
              </ModalFooter>
            </form>
          ) : (modal.kind === 'recovery') ? (
            <>
              <div className='space-y-4 px-4 py-4 sm:px-6'>
                <p className='text-sm text-muted'>{t('security.totp.recovery_warning')}</p>
                <div className='grid grid-cols-2 gap-2 rounded-lg border border-line bg-surface-2 p-3 font-mono text-sm text-white tabular-nums'>
                  {modal.codes.map((c) => (
                    <div key={c} className='rounded bg-bg px-2.5 py-1.5 text-center'>{c}</div>
                  ))}
                </div>
              </div>
              <ModalFooter>
                <button
                  type='button'
                  onClick={() => copyText(modal.codes.join('\n'), 'codes')}
                  className='btn btn-secondary btn-sm min-w-32'
                >
                  {copiedCodes ? <Check aria-hidden className='size-3.5'/> : <Copy aria-hidden className='size-3.5'/>}
                  {t(copiedCodes ? 'security.totp.copied' : 'security.totp.copy_codes')}
                </button>
                <button type='button' onClick={closeModal} className='btn btn-primary btn-sm'>
                  {t('security.totp.done')}
                </button>
              </ModalFooter>
            </>
          ) : (
            <form onSubmit={modal.kind === 'regenerate' ? onRegenerateSubmit : onDisableSubmit}>
              <div className='space-y-4 px-4 py-4 sm:px-6'>
                <Field label={t('security.totp.confirm_password')}>
                  {(props) => (
                    <input
                      {...props}
                      type='password'
                      autoComplete='current-password'
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className='input'
                      maxLength={256}
                      data-autofocus
                      required
                    />
                  )}
                </Field>
                <Field label={t('security.totp.confirm_code')}>
                  {(props) => (
                    <input
                      {...props}
                      type='text'
                      autoComplete='one-time-code'
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className='input font-mono tracking-wider tabular-nums'
                      maxLength={32}
                      required
                    />
                  )}
                </Field>
                {modalError ? <InlineError>{modalError}</InlineError> : null}
              </div>
              <ModalFooter>
                <button
                  type='submit'
                  disabled={regenMut.isPending || disableMut.isPending || !currentPassword || !code.trim()}
                  className={cn('btn btn-sm', modal.kind === 'disable' ? 'btn-danger' : 'btn-primary')}
                >
                  {t(modal.kind === 'disable' ? 'security.totp.disable' : 'security.totp.regenerate')}
                </button>
              </ModalFooter>
            </form>
          )}
        </Modal>
      ) : null}
    </>
  );
}


function LinkedPlatformsPanel({ security }: {security: MeSecurity}) {
  const { t } = useI18n();
  const discord = security.linked_accounts.discord;
  const telegram = security.linked_accounts.telegram;

  return (
    <Panel
      title={t('security.linked.title')}
      description={t('security.linked.description')}
      accent='#7b84f5'
    >
      <div className='space-y-3'>
        <div className='flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-4 py-3'>
          <div className='min-w-0'>
            <p className='text-sm font-medium text-white'>{t('security.linked.discord')}</p>
            <p className='truncate text-xs text-muted'>
              {discord ? `${discord.username || discord.global_name || discord.discord_id} (${discord.discord_id})` : t('security.linked.not_linked')}
            </p>
          </div>
          <span className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
            discord ? 'border-success/40 bg-success/15 text-success-text' : 'border-line text-subtle',
          )}>
            {discord ? <UserCheck aria-hidden className='size-3.5'/> : null}
            {t(discord ? 'security.linked.connected' : 'security.linked.not_linked')}
          </span>
        </div>

        <div className='flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-4 py-3'>
          <div className='min-w-0'>
            <p className='text-sm font-medium text-white'>{t('security.linked.telegram')}</p>
            <p className='truncate text-xs text-muted'>
              {telegram ? `${telegram.username || telegram.first_name || telegram.telegram_id} (${telegram.telegram_id})` : t('security.linked.not_linked')}
            </p>
          </div>
          <span className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
            telegram ? 'border-success/40 bg-success/15 text-success-text' : 'border-line text-subtle',
          )}>
            {telegram ? <UserCheck aria-hidden className='size-3.5'/> : null}
            {t(telegram ? 'security.linked.connected' : 'security.linked.not_linked')}
          </span>
        </div>

        <p className='text-xs text-subtle'>{t('security.linked.footnote')}</p>
      </div>
    </Panel>
  );
}
