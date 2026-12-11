import { GitMerge } from 'lucide-react';
import { useCallback, useEffect, useId, useState } from 'react';
import { useNavigate } from 'react-router';

import { CommunityIcon, communityPlatforms } from '@/components/ui/CommunityIcon';
import { Modal } from '@/components/ui/Modal';
import { PlatformMarkStack } from '@/components/ui/PlatformMark';
import { Segmented } from '@/components/ui/Segmented';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useI18n } from '@/i18n';
import type { CommunityJoinClashKind, CommunityJoinSummary } from '@/lib/api';
import { errorMessage, useConfirmCommunityJoinMutation, usePreviewCommunityJoinMutation } from '@/lib/api/dashboardQueries';
import type { GuildScope } from '@/lib/api/endpoints';
import { cn, formatNumber } from '@/lib/utils';

import { InlineError } from '../ui';
import { dashboardServerPath } from './guildMeta';


const CLASH_KEYS: Record<CommunityJoinClashKind, `join.clash.${CommunityJoinClashKind}`> = {
  credits_sum: 'join.clash.credits_sum',
  font_rename: 'join.clash.font_rename',
  points_sum: 'join.clash.points_sum',
  premium_slot: 'join.clash.premium_slot',
  tag_rename: 'join.clash.tag_rename',
};

// Reviews both the community-owner and bot-owner merge flows.
// anchored at the top with fixed header/footer and an inner scrolling body so the primary action never leaves view
export function JoinCommunitiesDialog({
  communityId,
  scope = 'me',
  otherCommunityId,
  onJoined,
  onBack,
  onClose,
}: {
  communityId: string,
  scope?: GuildScope,
  otherCommunityId: string,
  onBack?: () => void,
  onJoined?: (survivorId: string) => void,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const toast = useToast();
  const navigate = useNavigate();
  const titleId = useId();
  const checkId = useId();

  const previewMutation = usePreviewCommunityJoinMutation(communityId, scope);
  const confirmMutation = useConfirmCommunityJoinMutation(communityId, scope);
  const [ settingsFrom, setSettingsFrom ] = useState('');
  const [ acknowledged, setAcknowledged ] = useState(false);

  const previewMutate = previewMutation.mutate;
  const resetConfirmation = confirmMutation.reset;
  const refreshPreview = useCallback(() => {
    setAcknowledged(false);
    resetConfirmation();
    previewMutate(otherCommunityId);
  }, [otherCommunityId, previewMutate, resetConfirmation]);

  useEffect(() => {
    setSettingsFrom('');
    refreshPreview();
  }, [communityId, scope, refreshPreview]);

  const data = previewMutation.data;
  const preview = data?.preview;
  const chosenSettingsFrom = settingsFrom || preview?.survivor_id || '';
  // Confirmation consumes its token even if a later step fails. Review a fresh preview before trying again.
  const needsPreview = previewMutation.isError || confirmMutation.isError;
  const confirmLabel = t(confirmMutation.isPending ? 'join.confirm_pending' : 'join.confirm_button');

  const submit = () => {
    if (!data || !preview || !acknowledged || needsPreview || confirmMutation.isPending) {
      return;
    }
    setAcknowledged(false);
    confirmMutation.mutate(
      {settingsFrom: chosenSettingsFrom, token: data.token},
      {
        onSuccess: (res) => {
          toast(res.community ? t('join.success_toast', {name: res.community.name}) : 'Communities merged');
          onClose();
          if (onJoined) {
            onJoined(res.survivor_id);
          } else {
            navigate(dashboardServerPath(res.survivor_id, 'platforms'));
          }
        },
      },
    );
  };

  return (
    <Modal
      labelledBy={titleId}
      onClose={() => { if (!confirmMutation.isPending) onClose(); }}
      anchor='top'
      className='flex h-[min(38rem,calc(100dvh-4.5rem))] max-h-[calc(100dvh-4.5rem)] max-w-2xl flex-col overflow-hidden sm:max-h-[calc(100dvh-7.5rem)]'
    >
      <header className='shrink-0 border-b border-line px-4 pt-5 pb-3 pr-14 sm:px-6'>
        <div className='flex items-center gap-2.5'>
          <GitMerge aria-hidden className='size-5 shrink-0 text-fg'/>
          <h2 id={titleId} className='text-base leading-6 font-semibold text-white sm:text-lg'>{t('join.title')}</h2>
        </div>
        <p className='mt-1 text-sm text-muted'>{t('join.subtitle')}</p>
      </header>

      <div className='min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6'>
        {(previewMutation.isPending) ? (
          <div className='flex items-center justify-center py-10 text-sm text-muted'>
            <Spinner className='mr-2 size-4'/>
            {t('common.loading')}
          </div>
        ) : (previewMutation.isError) ? (
          <InlineError>{errorMessage(previewMutation.error)}</InlineError>
        ) : (preview) ? (
          <>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              <SummaryCard summary={preview.a} survives={preview.a.id === preview.survivor_id}/>
              <SummaryCard summary={preview.b} survives={preview.b.id === preview.survivor_id}/>
            </div>

            <div className='flex flex-col gap-2 [&_[role=radio]]:min-w-0 [&_[role=radio]]:flex-1'>
              <span className='text-sm font-medium text-fg'>{t('join.settings_from')}</span>
              <Segmented
                label={t('join.settings_from')}
                value={chosenSettingsFrom}
                options={[
                  {
                    value: preview.a.id,
                    label: (
                      <span className='inline-flex max-w-full items-center gap-1.5 align-middle'>
                        <PlatformMarkStack platforms={communityPlatforms(preview.a)} ring='ring-deep'/>
                        <span className='truncate' title={preview.a.name}>{preview.a.name}</span>
                      </span>
                    ),
                  },
                  {
                    value: preview.b.id,
                    label: (
                      <span className='inline-flex max-w-full items-center gap-1.5 align-middle'>
                        <PlatformMarkStack platforms={communityPlatforms(preview.b)} ring='ring-deep'/>
                        <span className='truncate' title={preview.b.name}>{preview.b.name}</span>
                      </span>
                    ),
                  },
                ]}
                onChange={setSettingsFrom}
                disabled={confirmMutation.isPending || needsPreview}
              />
            </div>

            <section className='rounded-lg border border-line-strong bg-surface p-3.5'>
              <h3 className='text-sm font-medium text-white'>{t('join.clashes_title')}</h3>
              {(preview.clashes.length) ? (
                <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-muted'>
                  {preview.clashes.map((clash) => (
                    <li key={`${clash.kind}:${clash.detail ?? ''}`}>
                      {t(CLASH_KEYS[clash.kind], {count: formatNumber(clash.count), detail: clash.detail ?? ''})}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className='mt-1.5 text-sm text-muted'>{t('join.no_clashes')}</p>
              )}
            </section>

            <label htmlFor={checkId} className='flex cursor-pointer items-start gap-2.5 rounded-lg border border-line-strong bg-surface-2 p-3 text-sm text-fg'>
              <input
                id={checkId}
                type='checkbox'
                checked={acknowledged}
                onChange={(event) => setAcknowledged(event.target.checked)}
                disabled={confirmMutation.isPending || needsPreview}
                className='mt-0.5 size-4 shrink-0 cursor-pointer accent-brand'
              />
              <span>{t('join.confirm_check')}</span>
            </label>
          </>
        ) : null}
      </div>

      <footer className='flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line bg-bg px-4 py-3 sm:px-6'>
        {confirmMutation.isError && (
          <div className='w-full'><InlineError>{errorMessage(confirmMutation.error)}</InlineError></div>
        )}
        <button type='button' onClick={onBack ?? onClose} disabled={confirmMutation.isPending} className='btn btn-secondary btn-sm'>
          {onBack ? 'Back' : t('common.cancel')}
        </button>
        <button
          type='button'
          onClick={needsPreview ? refreshPreview : submit}
          disabled={!needsPreview && (!preview || !acknowledged || confirmMutation.isPending)}
          className='btn btn-primary btn-sm w-40'
        >
          {needsPreview ? t('join.refresh_button') : confirmLabel}
        </button>
      </footer>
    </Modal>
  );
}


function SummaryCard({ summary, survives }: {summary: CommunityJoinSummary, survives: boolean}) {
  const { t } = useI18n();
  return (
    <div className={cn('rounded-lg border p-3.5', (survives) ? 'border-brand/60 bg-surface-2' : 'border-line-strong bg-surface')}>
      <div className='flex items-center gap-3'>
        <CommunityIcon community={{...summary, icon: null, discord_guild_id: null}} size={40} className='size-10 text-xs'/>
        <div className='min-w-0 flex-1'>
          <p className='truncate font-medium text-white' title={summary.name}>{summary.name}</p>
          <p className={cn('text-xs font-medium', (survives) ? 'text-brand-text' : 'text-subtle')}>
            {t((survives) ? 'join.stays' : 'join.joins', {id: summary.id})}
          </p>
        </div>
      </div>
      <p className='mt-2.5 text-xs text-muted'>
        {t('join.counts', {
          credits: formatNumber(summary.counts.credits),
          fonts: formatNumber(summary.counts.fonts),
          tags: formatNumber(summary.counts.tags),
          voices: formatNumber(summary.counts.voices),
        })}
      </p>
    </div>
  );
}
