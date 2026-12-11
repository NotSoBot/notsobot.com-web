import { GitMerge, X } from 'lucide-react';
import { useMemo, useState } from 'react';

import { usePersistentState } from '@/hooks/usePersistentState';
import { useI18n } from '@/i18n';
import type { UserGuildSummary } from '@/lib/api';

import { JoinCommunitiesDialog } from './JoinCommunitiesDialog';


const STORAGE_DISMISSED = 'communities:join-dismissed';

function matchingName(name: string) {
  return name.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase();
}

// A listing without platform details is a legacy Discord server.
function pickJoinCandidatePair(communities: ReadonlyArray<UserGuildSummary>) {
  const eligible = communities.filter((item) => item.owner && (
    !item.platforms?.length || (item.platforms.length === 1 && item.platforms[0].bot_present && item.platforms[0].role === 'owner')
  ));
  const places = eligible.map((item) => ({
    id: item.id,
    name: item.platforms?.[0]?.name || item.name,
    platform: item.platforms?.[0]?.platform ?? 'discord',
  }));
  const discords = places.filter((place) => place.platform === 'discord');
  for (const telegram of places.filter((place) => place.platform === 'telegram')) {
    const name = matchingName(telegram.name);
    if (!name) continue;
    const discord = discords.find((place) => matchingName(place.name) === name);
    if (discord) return {discord, telegram, key: `${discord.id}:${telegram.id}`};
  }
  return null;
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
            {t('join.review_button')}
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
