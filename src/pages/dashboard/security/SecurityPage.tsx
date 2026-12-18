import { useQueryClient } from '@tanstack/react-query';
import { ArrowRight, Check, Copy, GitMerge, KeyRound, Mail, RotateCcw, Shield, ShieldCheck, ShieldOff, Unlink, Upload, UserCheck } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ComponentType } from 'react';
import { useSearchParams } from 'react-router';

import { useAuth } from '@/auth';
import { beginTelegramLinkHandoff, consumeTelegramLinkHandoff, openTelegramLoginPopup } from '@/auth/telegramWidget';
import { ModalFooter } from '@/components/ui/DetailModal';
import { DiscordLogo } from '@/components/ui/DiscordLogo';
import { Modal } from '@/components/ui/Modal';
import { PLATFORM_LABEL, PlatformMark } from '@/components/ui/PlatformMark';
import { Spinner } from '@/components/ui/Spinner';
import { TelegramLogo } from '@/components/ui/TelegramLogo';
import { useToast } from '@/components/ui/Toast';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { useI18n } from '@/i18n';
import type { CommunityPlatform, DiscordMergeAccountSummary, MeSecurity, TotpSetupPayload } from '@/lib/api';
import {
  errorMessage,
  useChangeMePasswordMutation,
  useConfirmDiscordMergeMutation,
  useDeleteMeAvatarMutation,
  useDeleteMeSecurityEmailMutation,
  useDisableMeTotpMutation,
  useDiscordMergePreviewQuery,
  useEnableMeTotpMutation,
  useLinkTelegramMutation,
  useMeSecurityQuery,
  usePatchMeProfileMutation,
  usePutMeAvatarMutation,
  usePutMeSecurityEmailMutation,
  usePutMeSecurityLoginMutation,
  useRedeemTelegramLinkMutation,
  useRegenerateMeRecoveryCodesMutation,
  useResendMeSecurityEmailMutation,
  useSetupMeTotpMutation,
  useStartDiscordLinkMutation,
  useUnlinkDiscordMutation,
  useUnlinkTelegramMutation,
} from '@/lib/api/dashboardQueries';
import { queryKeys } from '@/lib/api/queries';
import { isCustomAssetHash } from '@/lib/discord';
import { cn } from '@/lib/utils';

import { DashboardHeader, ErrorPanel, Field, InlineError, Panel, PanelSkeleton } from '../ui';
import { canUnlinkPlatform } from './linkedPlatforms';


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
      <LinkedPlatformsPanel security={security} toast={toast}/>
      <ProfilePanel security={security} toast={toast}/>
      <NativeLoginPanel security={security} toast={toast}/>
      <RecoveryEmailPanel security={security} toast={toast}/>
      <TwoFactorPanel security={security} toast={toast}/>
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
              {t('security.profile.reset_avatar', {platform: t(PLATFORM_LABEL[(user?.primary_platform === 'telegram') ? 'telegram' : 'discord'])})}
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
              <Field label={t('security.login.current_password')} hint={(confirmRemove) ? t('security.email.remove_hint') : undefined}>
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

          {/* Remove is a quiet outline on its own side, away from Save: the loudest button on the page was one mis-tap from it */}
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <div className='flex flex-wrap items-center gap-2'>
              {savedEmail ? (
                <button
                  type='button'
                  disabled={pending || (confirmRemove && emailVerified && !currentPassword)}
                  onClick={() => void onRemove()}
                  className='btn btn-outline-danger btn-sm'
                >
                  {t(confirmRemove ? 'security.email.confirm_remove' : 'security.email.remove')}
                </button>
              ) : null}
              {confirmRemove ? (
                <button
                  type='button'
                  disabled={pending}
                  onClick={() => {
                    setConfirmRemove(false);
                    setCurrentPassword('');
                    setError(null);
                  }}
                  className='btn btn-secondary btn-sm'
                >
                  {t('common.cancel')}
                </button>
              ) : null}
            </div>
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
              <button
                type='submit'
                disabled={pending || !normalized || normalized === savedEmail || (needsPasswordForChange && !currentPassword)}
                className='btn btn-primary btn-sm'
              >
                {t('security.email.save')}
              </button>
            </div>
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


function AccountMergeSummaryCard({
  heading,
  account,
  survivorId,
}: {
  heading: string,
  account: DiscordMergeAccountSummary,
  survivorId: string,
}) {
  const { t } = useI18n();
  const survives = account.id === survivorId;
  return (
    <div className='rounded-lg border border-line bg-surface-2 p-3'>
      <div className='flex flex-wrap items-center justify-between gap-x-2 gap-y-1'>
        <span className='text-xs font-medium text-muted'>{heading}</span>
        <span
          className={cn(
            'shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums',
            survives
              ? 'border-success/40 bg-success/15 text-success-text'
              : 'border-line bg-surface-3 text-subtle',
          )}
        >
          {t(survives ? 'security.linked.merge_surviving' : 'security.linked.merge_merging', {id: survives ? account.id : survivorId})}
        </span>
      </div>
      <div className='mt-2 flex items-center gap-2.5'>
        <img
          src={account.avatar_url}
          alt={account.username}
          className='size-9 shrink-0 rounded-full border border-line bg-surface-3 object-cover'
        />
        <div className='min-w-0'>
          <p className='truncate text-sm font-medium text-white'>
            {account.username ? (
              <>{account.username} <span className='font-mono text-xs font-normal text-subtle'>#{account.id}</span></>
            ) : `#${account.id}`}
          </p>
          <p className='truncate text-xs text-muted'>
            {t('security.linked.merge_stats', {
              files: account.files_count,
              games: account.games_count,
              tags: account.tags_count,
              tickets: account.ticket_balance,
            })}
          </p>
        </div>
      </div>
    </div>
  );
}


// one platform in the connected accounts list, what its row needs
interface LinkedPlatformRow {
  id: CommunityPlatform,
  Logo: ComponentType<{className?: string}>,
  buttonClass: string,
  // how they're called there (`@name`), null when it isn't linked; `rawId` is the platform's own id
  handle: string | null,
  rawId: string | null,
  linked: boolean,
  // whether it can be linked at all yet (Telegram needs its bot set up)
  available: boolean,
  unlinkPending: boolean,
  linking: boolean,
  linkLabel: string,
  unlinkHint: string,
  unavailableHint: string | null,
  onLink: () => void,
}

const LINK_ERROR_KEYS = {
  already_linked: 'security.linked.error_already_linked',
  blocked: 'security.linked.error_blocked',
  bot_account: 'security.linked.error_bot_account',
  cancelled: 'security.linked.error_cancelled',
  cannot_merge: 'security.linked.error_cannot_merge',
  oauth_failed: 'security.linked.error_oauth_failed',
  telegram_cancelled: 'security.linked.error_telegram_cancelled',
  telegram_failed: 'security.linked.error_telegram_failed',
} as const;

function linkErrorTranslationKey(code: string) {
  if (Object.prototype.hasOwnProperty.call(LINK_ERROR_KEYS, code)) {
    return LINK_ERROR_KEYS[code as keyof typeof LINK_ERROR_KEYS];
  }
  return 'security.linked.error_oauth_failed' as const;
}


function LinkedPlatformsPanel({
  security,
  toast,
}: {
  security: MeSecurity,
  toast: (text: string, variant?: 'success' | 'error') => void,
}) {
  const { completeLogin } = useAuth();
  const queryClient = useQueryClient();
  const { t, language } = useI18n();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const unlinkTitleId = useId();
  const mergeTitleId = useId();

  const startLinkMut = useStartDiscordLinkMutation();
  const unlinkMut = useUnlinkDiscordMutation();
  const linkTelegramMut = useLinkTelegramMutation();
  const redeemTelegramLinkMut = useRedeemTelegramLinkMutation();
  const unlinkTelegramMut = useUnlinkTelegramMutation();
  const confirmMergeMut = useConfirmDiscordMergeMutation();

  const mergeToken = searchParams.get('merge_token');
  const mergePreviewQuery = useDiscordMergePreviewQuery(mergeToken);

  const [ unlinkPlatform, setUnlinkPlatform ] = useState<CommunityPlatform | null>(null);
  const [ unlinkPassword, setUnlinkPassword ] = useState('');
  const [ unlinkError, setUnlinkError ] = useState<string | null>(null);
  const [ mergeError, setMergeError ] = useState<string | null>(null);
  const [ telegramWidgetOpen, setTelegramWidgetOpen ] = useState(false);
  const redeemedTelegramRef = useRef<string | null>(null);

  const discord = security.linked_accounts.discord;
  const telegram = security.linked_accounts.telegram;
  const hasPassword = security.login.has_password;
  // what else could sign them in if this one went: another linked platform, or their own login with a way to reset it
  const loginAlternative = hasPassword && (security.login.email_verified || security.login.totp_enabled);
  const telegramConfigured = Boolean(security.telegram_configured && security.telegram_bot_id);

  useEffect(() => {
    const linked = searchParams.get('linked');
    const linkError = searchParams.get('link_error');
    const telegramCode = searchParams.get('telegram_code');
    const telegramState = searchParams.get('state');
    if (!linked && !linkError && !telegramCode) {
      return;
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('linked');
    nextParams.delete('link_error');
    nextParams.delete('telegram_code');
    nextParams.delete('state');
    setSearchParams(nextParams, {replace: true});

    if (linked === 'discord') {
      toast(t('security.linked.linked_toast'));
      return;
    }
    if (linked === 'telegram') {
      toast(t('security.linked.telegram_linked_toast'));
      return;
    }
    if (linkError) {
      toast(t(linkErrorTranslationKey(linkError)), 'error');
      return;
    }
    if (telegramCode) {
      const onceKey = `${telegramCode}:${telegramState ?? ''}`;
      if (redeemedTelegramRef.current === onceKey) {
        return;
      }
      redeemedTelegramRef.current = onceKey;
      if (!telegramState || !consumeTelegramLinkHandoff(telegramState)) {
        toast(t('security.linked.error_telegram_failed'), 'error');
        return;
      }
      void redeemTelegramLinkMut.mutateAsync({code: telegramCode, state: telegramState}).then((res) => {
        if (res.status === 'linked') {
          toast(t('security.linked.telegram_linked_toast'));
          return;
        }
        setSearchParams((prev) => {
          const updated = new URLSearchParams(prev);
          updated.set('merge_token', res.merge_token);
          return updated;
        }, {replace: true});
      }).catch((err) => {
        toast(errorMessage(err), 'error');
      });
    }
  }, [redeemTelegramLinkMut, searchParams, setSearchParams, toast, t]);

  function clearMergeToken() {
    setMergeError(null);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('merge_token');
    setSearchParams(nextParams, {replace: true});
  }

  async function onStartDiscordLink() {
    if (startLinkMut.isPending) {
      return;
    }
    try {
      const { url } = await startLinkMut.mutateAsync();
      window.location.assign(url);
    } catch (err) {
      toast(errorMessage(err), 'error');
    }
  }

  async function onLinkTelegram() {
    if (linkTelegramMut.isPending || redeemTelegramLinkMut.isPending || telegramWidgetOpen || !security.telegram_bot_id) {
      return;
    }
    if (typeof window === 'undefined' || typeof window.__NSB_MOCK_TELEGRAM_LOGIN__ !== 'function') {
      setTelegramWidgetOpen(true);
      beginTelegramLinkHandoff(language);
      return;
    }
    setTelegramWidgetOpen(true);
    try {
      const payload = await openTelegramLoginPopup(security.telegram_bot_id, {lang: language});
      if (!payload) {
        return;
      }
      const res = await linkTelegramMut.mutateAsync(payload);
      if (res.status === 'linked') {
        toast(t('security.linked.telegram_linked_toast'));
        return;
      }
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('merge_token', res.merge_token);
      setSearchParams(nextParams, {replace: true});
    } catch (err) {
      toast(errorMessage(err), 'error');
    } finally {
      setTelegramWidgetOpen(false);
    }
  }

  const activeUnlinkPending = unlinkPlatform === 'telegram' ? unlinkTelegramMut.isPending : unlinkMut.isPending;

  async function onUnlinkSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!unlinkPlatform || activeUnlinkPending || (hasPassword && !unlinkPassword)) {
      return;
    }
    setUnlinkError(null);
    try {
      const body = hasPassword ? {current_password: unlinkPassword} : {};
      if (unlinkPlatform === 'telegram') {
        await unlinkTelegramMut.mutateAsync(body);
        toast(t('security.linked.telegram_unlinked_toast'));
      } else {
        await unlinkMut.mutateAsync(body);
        toast(t('security.linked.unlinked_toast'));
      }
      setUnlinkPlatform(null);
      setUnlinkPassword('');
    } catch (err) {
      setUnlinkError(errorMessage(err));
    }
  }

  async function onConfirmMerge() {
    if (!mergeToken || confirmMergeMut.isPending) {
      return;
    }
    setMergeError(null);
    const isTelegramMerge = preview?.platform === 'telegram';
    try {
      const res = await confirmMergeMut.mutateAsync(mergeToken);
      completeLogin(res.token, res.user);
      queryClient.setQueryData<MeSecurity>(queryKeys.meSecurity(res.token), res.security);
      clearMergeToken();
      toast(t(isTelegramMerge ? 'security.linked.telegram_merged_toast' : 'security.linked.merged_toast'));
    } catch (err) {
      setMergeError(errorMessage(err));
    }
  }

  // The platforms that can be linked, one row each: a platform is an entry here, not another copy of the markup
  const platforms: Array<LinkedPlatformRow> = [
    {
      id: 'discord',
      Logo: DiscordLogo,
      buttonClass: 'btn-discord',
      handle: (discord) ? (discord.username || discord.global_name || discord.discord_id || '') : null,
      rawId: discord?.discord_id ?? null,
      linked: Boolean(discord),
      available: true,
      unlinkPending: unlinkMut.isPending,
      linking: startLinkMut.isPending,
      linkLabel: t(startLinkMut.isPending ? 'security.linked.linking' : 'security.linked.link_discord'),
      unlinkHint: t('security.linked.unlink_hint'),
      unavailableHint: null,
      onLink: () => void onStartDiscordLink(),
    },
    {
      id: 'telegram',
      Logo: TelegramLogo,
      buttonClass: 'btn-telegram',
      handle: (telegram) ? ((telegram.username) ? `@${telegram.username}` : (telegram.first_name || telegram.telegram_id || '')) : null,
      rawId: telegram?.telegram_id ?? null,
      linked: Boolean(telegram),
      available: telegramConfigured,
      unlinkPending: unlinkTelegramMut.isPending,
      linking: telegramWidgetOpen || linkTelegramMut.isPending || redeemTelegramLinkMut.isPending,
      linkLabel: t((telegramWidgetOpen || linkTelegramMut.isPending || redeemTelegramLinkMut.isPending) ? 'security.linked.telegram_linking' : 'security.linked.link_telegram'),
      unlinkHint: t('security.linked.telegram_unlink_hint'),
      unavailableHint: t('security.linked.telegram_soon'),
      onLink: () => void onLinkTelegram(),
    },
  ];

  const preview = mergePreviewQuery.data;
  const isTelegramPreview = preview?.platform === 'telegram';

  return (
    <>
      <Panel
        title={t('security.linked.title')}
        description={t('security.linked.description')}
      >
        <ul className='divide-y divide-line-strong'>
          {platforms.map((platform) => {
            const canUnlink = canUnlinkPlatform(platform.id, Object.fromEntries(platforms.map((other) => [other.id, other.linked])), loginAlternative);
            return (
              <li key={platform.id} className='flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex min-w-0 items-center gap-3'>
                  <PlatformMark platform={platform.id}/>
                  <div className='min-w-0'>
                    <p className='text-sm font-medium text-white'>{t(PLATFORM_LABEL[platform.id])}</p>
                    {/* one status: who it is when it's linked (the id is its tooltip), or that it isn't */}
                    <p className='mt-0.5 truncate text-xs text-muted' title={platform.rawId ?? undefined}>
                      {(platform.linked) ? (
                        <span className='inline-flex items-center gap-1'>
                          <UserCheck aria-hidden className='size-3 text-success-text'/>
                          {t('security.linked.connected_as', {handle: platform.handle ?? ''})}
                        </span>
                      ) : t('security.linked.not_linked')}
                    </p>
                    {(platform.linked && !canUnlink) ? <p className='mt-1 text-xs text-subtle'>{platform.unlinkHint}</p> : null}
                    {(!platform.linked && !platform.available && platform.unavailableHint) ? <p className='mt-1 text-xs text-subtle'>{platform.unavailableHint}</p> : null}
                  </div>
                </div>
                {(platform.linked) ? (
                  <button
                    type='button'
                    disabled={!canUnlink || platform.unlinkPending}
                    onClick={() => {
                      setUnlinkError(null);
                      setUnlinkPassword('');
                      setUnlinkPlatform(platform.id);
                    }}
                    className='btn btn-secondary btn-sm shrink-0'
                  >
                    <Unlink aria-hidden className='size-3.5'/>
                    {t('security.linked.unlink')}
                  </button>
                ) : (platform.available) ? (
                  <button type='button' disabled={platform.linking} onClick={platform.onLink} className={cn('btn btn-sm shrink-0', platform.buttonClass)}>
                    <platform.Logo aria-hidden className='size-3.5'/>
                    {platform.linkLabel}
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Panel>

      {unlinkPlatform ? (
        <Modal
          labelledBy={unlinkTitleId}
          onClose={() => setUnlinkPlatform(null)}
          anchor='top'
          stickyClose
          className='max-w-lg'
        >
          <div className='border-b border-line px-4 pt-5 pb-3 pr-14 sm:px-6'>
            <h2 id={unlinkTitleId} className='text-base leading-6 font-semibold text-white sm:text-lg'>
              {t(unlinkPlatform === 'telegram' ? 'security.linked.telegram_unlink_title' : 'security.linked.unlink_title')}
            </h2>
          </div>
          <form onSubmit={onUnlinkSubmit}>
            <div className='space-y-4 px-4 py-4 sm:px-6'>
              <p className='text-sm leading-relaxed text-muted'>
                {t(unlinkPlatform === 'telegram' ? 'security.linked.telegram_unlink_body' : 'security.linked.unlink_body')}
              </p>
              {hasPassword ? (
                <Field label={t('security.linked.unlink_password')}>
                  {(props) => (
                    <input
                      {...props}
                      type='password'
                      autoComplete='current-password'
                      value={unlinkPassword}
                      onChange={(e) => setUnlinkPassword(e.target.value)}
                      className='input'
                      maxLength={256}
                      data-autofocus
                      required
                    />
                  )}
                </Field>
              ) : null}
              {unlinkError ? <InlineError>{unlinkError}</InlineError> : null}
            </div>
            <ModalFooter>
              <button type='button' onClick={() => setUnlinkPlatform(null)} className='btn btn-secondary btn-sm'>
                {t('security.linked.merge_cancel')}
              </button>
              <button
                type='submit'
                disabled={activeUnlinkPending || (hasPassword && !unlinkPassword)}
                className='btn btn-danger btn-sm'
              >
                <Unlink aria-hidden className='size-3.5'/>
                {t(unlinkPlatform === 'telegram' ? 'security.linked.telegram_unlink_confirm' : 'security.linked.unlink_confirm')}
              </button>
            </ModalFooter>
          </form>
        </Modal>
      ) : null}

      {mergeToken ? (
        <Modal
          labelledBy={mergeTitleId}
          onClose={clearMergeToken}
          anchor='top'
          stickyClose
          className='max-w-lg'
        >
          <div className='border-b border-line px-4 pt-5 pb-3 pr-14 sm:px-6'>
            <div className='flex items-center gap-2'>
              <GitMerge aria-hidden className='size-5 shrink-0 text-fg'/>
              <h2 id={mergeTitleId} className='text-base leading-6 font-semibold text-white sm:text-lg'>
                {t('security.linked.merge_title')}
              </h2>
            </div>
          </div>
          <div className='space-y-4 px-4 py-4 sm:px-6'>
            {mergePreviewQuery.isPending ? (
              <div className='flex items-center gap-2.5 py-4 text-sm text-muted'>
                <Spinner/>
                <span>{t('security.linked.merge_loading')}</span>
              </div>
            ) : mergePreviewQuery.isError ? (
              <InlineError>{errorMessage(mergePreviewQuery.error)}</InlineError>
            ) : preview ? (
              <>
                <p className='text-sm leading-relaxed text-muted'>
                  {t(isTelegramPreview ? 'security.linked.telegram_merge_description' : 'security.linked.merge_description')}
                </p>
                <div className='space-y-2.5'>
                  <AccountMergeSummaryCard
                    heading={t('security.linked.merge_current')}
                    account={preview.current_account}
                    survivorId={preview.survivor_user_id}
                  />
                  <div className='flex justify-center text-subtle'>
                    <ArrowRight aria-hidden className={cn('size-4', preview.survivor_user_id === preview.current_account.id ? '-rotate-90' : 'rotate-90')}/>
                  </div>
                  <AccountMergeSummaryCard
                    heading={t(isTelegramPreview ? 'security.linked.telegram_merge_other' : 'security.linked.merge_other')}
                    account={preview.other_account}
                    survivorId={preview.survivor_user_id}
                  />
                </div>
                {preview.kept_login_username && preview.dropped_login_username ? (
                  <p className='rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning-text'>
                    {t('security.linked.merge_login_kept', {
                      dropped: preview.dropped_login_username,
                      kept: preview.kept_login_username,
                    })}
                  </p>
                ) : null}
                {mergeError ? <InlineError>{mergeError}</InlineError> : null}
              </>
            ) : null}
          </div>
          <ModalFooter>
            <button type='button' onClick={clearMergeToken} className='btn btn-secondary btn-sm'>
              {t('security.linked.merge_cancel')}
            </button>
            <button
              type='button'
              disabled={!preview || mergePreviewQuery.isPending || confirmMergeMut.isPending}
              onClick={() => void onConfirmMerge()}
              className='btn btn-primary btn-sm'
            >
              <GitMerge aria-hidden className='size-3.5'/>
              {t('security.linked.merge_confirm')}
            </button>
          </ModalFooter>
        </Modal>
      ) : null}
    </>
  );
}
