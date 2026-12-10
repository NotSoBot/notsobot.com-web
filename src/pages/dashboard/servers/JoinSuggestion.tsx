import { GitMerge, X } from 'lucide-react';
import { useMemo, useState } from 'react';

import { communityPlatforms } from '@/components/ui/CommunityIcon';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useI18n } from '@/i18n';
import type { UserGuildSummary } from '@/lib/api';

import { JoinCommunitiesDialog } from './JoinCommunitiesDialog';


const STORAGE_DISMISSED = 'communities:join-dismissed';

// finds one pair of the user's owned single-platform communities (one Discord, one Telegram) that look like they could be
// joined into one. Sorted deterministically so dismissals stay keyed to the same pair
function pickJoinCandidatePair(communities: ReadonlyArray<UserGuildSummary>): {discord: UserGuildSummary, telegram: UserGuildSummary, key: string} | null {
  const ownedSingle = (platform: 'discord' | 'telegram') => communities.filter((item) => {
    const places = communityPlatforms(item);
    return item.owner && places.length === 1 && places[0] === platform;
  });
  const discords = ownedSingle('discord');
  const telegrams = ownedSingle('telegram');
  if (!discords.length || !telegrams.length) {
    return null;
  }
  // prefer a matching name if one exists, otherwise the first pair in list order
  for (const tg of telegrams) {
    const same = discords.find((dc) => dc.name.trim().toLowerCase() === tg.name.trim().toLowerCase());
    if (same) {
      return {discord: same, telegram: tg, key: `${same.id}:${tg.id}`};
    }
  }
  return {discord: discords[0], telegram: telegrams[0], key: `${discords[0].id}:${telegrams[0].id}`};
}


export function JoinSuggestion({ communities }: {communities: ReadonlyArray<UserGuildSummary>}) {
  const { t } = useI18n();
  const [ dismissed, setDismissed ] = usePersistentState<Array<string>>(STORAGE_DISMISSED, []);
  const [ dialogOpen, setDialogOpen ] = useState(false);

  const pair = useMemo(() => pickJoinCandidatePair(communities), [communities]);
  if (!pair || dismissed.includes(pair.key)) {
    return null;
  }

  return (
    <>
      <div role='status' className='mb-4 flex flex-col gap-3 rounded-lg border border-brand/40 bg-brand/10 px-4 py-3 text-sm sm:flex-row sm:items-center'>
        <GitMerge aria-hidden className='hidden size-5 shrink-0 text-brand-text sm:block'/>
        <div className='min-w-0 flex-1'>
          <p className='font-semibold text-white'>{t('servers.join_suggestion.title', {discord: pair.discord.name, telegram: pair.telegram.name})}</p>
          <p className='mt-0.5 text-muted'>{t('servers.join_suggestion.description')}</p>
        </div>
        <div className='flex shrink-0 items-center gap-2'>
          <button type='button' onClick={() => setDialogOpen(true)} className='btn btn-primary btn-sm'>
            {t('servers.join_suggestion.action')}
          </button>
          <button
            type='button'
            onClick={() => setDismissed((prev) => (prev.includes(pair.key) ? prev : [...prev, pair.key]))}
            aria-label={t('servers.join_suggestion.dismiss')}
            className='inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-white sm:size-9'
          >
            <X aria-hidden className='size-4'/>
          </button>
        </div>
      </div>
      {(dialogOpen) ? (
        <JoinCommunitiesDialog
          communityId={pair.discord.id}
          otherCommunityId={pair.telegram.id}
          onClose={() => setDialogOpen(false)}
        />
      ) : null}
    </>
  );
}
