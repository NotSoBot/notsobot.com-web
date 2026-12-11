import { ExternalLink, GitMerge, Unlink } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

import { BotInviteLink } from '@/components/BotInviteLink';
import { Chip } from '@/components/ui/Chip';
import { CommunityIcon, communityPlatforms } from '@/components/ui/CommunityIcon';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { CopyableValue } from '@/components/ui/CopyableValue';
import { PLATFORM_LABEL, PlatformMark } from '@/components/ui/PlatformMark';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import type { CommunityPlace, CommunityPlatform } from '@/lib/api';
import {
  errorMessage,
  useCommunityJoinCandidatesQuery,
  useDetachCommunityPlatformMutation,
  useMeGuildListingQuery,
  useMeSecurityQuery,
} from '@/lib/api/dashboardQueries';

import { Panel, Skeleton } from '../../ui';
import { communityPlaces } from '../CommunityPlaces';
import { OwnerMergeRequests } from '../OwnerMergeRequests';
import { JoinCommunitiesDialog } from '../JoinCommunitiesDialog';
import { useServer } from '../ServerPage';


const ALL_PLATFORMS: ReadonlyArray<CommunityPlatform> = ['discord', 'telegram'];
const PLACE_ROW = 'flex min-w-0 flex-col gap-3 rounded-xl border border-line-strong bg-surface-2 p-3 @xl:flex-row @xl:items-center @xl:justify-between @xl:p-4';

// the places this community lives on, plus joining another community into it or splitting one back out
export function ServerPlatformsPage() {
  const { t } = useI18n();
  const toast = useToast();
  const { guild } = useServer();
  const places = communityPlaces(guild);
  const attached = new Set(communityPlatforms(guild));
  const missing = ALL_PLATFORMS.filter((platform) => !attached.has(platform));

  const securityQuery = useMeSecurityQuery();
  const listingQuery = useMeGuildListingQuery();
  const candidatesQuery = useCommunityJoinCandidatesQuery(guild.id, missing.length > 0 && guild.owner);
  const detachMutation = useDetachCommunityPlatformMutation(guild.id);

  const [ detaching, setDetaching ] = useState<CommunityPlace | null>(null);
  const [ joiningOtherId, setJoiningOtherId ] = useState<string | null>(null);

  const onConfirmDetach = () => {
    if (!detaching || detachMutation.isPending) {
      return;
    }
    const target = detaching;
    detachMutation.mutate(target.platform, {
      onSuccess: () => {
        setDetaching(null);
        toast(t('platforms.detached_toast', {name: target.name}));
      },
    });
  };

  return (
    <div className='@container space-y-4'>
      <Panel
        title={t('platforms.title')}
        description={t('platforms.description')}
        actions={
          <div className='flex items-center gap-2 text-xs text-muted'>
            <span>{t('platforms.community_id')}</span>
            <CopyableValue value={guild.id} truncate={0}/>
          </div>
        }
      >
        <ul className='grid gap-2'>
          {places.map((place) => {
            const isLast = places.length < 2;
            const isOwner = place.role === 'owner';
            const disabledReason = (isLast)
              ? t('platforms.detach_disabled_last')
              : (!isOwner)
                ? t('platforms.detach_disabled_owner', {platform: t(PLATFORM_LABEL[place.platform])})
                : undefined;
            const telegramMeta = (place.platform === 'telegram' && guild.telegram)
              ? `${guild.telegram.type}${guild.telegram.username ? ` · @${guild.telegram.username}` : ''}`
              : null;

            return (
              <li key={`${place.platform}:${place.id}`} className={PLACE_ROW}>
                <div className='min-w-0 space-y-2'>
                  <div className='mb-3 flex items-center gap-3'>
                    <CommunityIcon
                      community={{...place, icon: null, discord_guild_id: null, platforms: [place]}}
                      size={40} className='size-10 text-xs' ring='ring-surface-2'
                    />
                    <div className='min-w-0'>
                      <p className='font-semibold break-words text-white'>{place.name}</p>
                      <div className='mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted'>
                        <span>{t(PLATFORM_LABEL[place.platform])}</span>
                        {(place.bot_present) ? (
                          <Chip tone='success'>{t('shome.connected')}</Chip>
                        ) : (
                          <Chip tone='warning'>{t('shome.bot_missing_short', {platform: t(PLATFORM_LABEL[place.platform])})}</Chip>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted'>
                    <span className='inline-flex items-center gap-1.5'>
                      <span>{t('platforms.place_id')}:</span>
                      <CopyableValue value={place.id} truncate={0}/>
                    </span>
                    <span>
                      {t('platforms.role')}: <span className='text-fg'>{t((place.role === 'owner') ? 'dash.role.owner' : (place.role === 'manager') ? 'dash.role.manager' : 'dash.role.member')}</span>
                    </span>
                    {(telegramMeta) ? <span className='min-w-0 break-all'>{telegramMeta}</span> : null}
                  </div>
                  {(disabledReason) ? <p className='text-xs text-subtle'>{disabledReason}</p> : null}
                </div>

                <div className='flex shrink-0 flex-wrap items-center gap-2'>
                  {(place.url) ? (
                    <a href={place.url} target='_blank' rel='noopener noreferrer' className='btn btn-secondary btn-sm'>
                      {t('platforms.open')}
                      <ExternalLink aria-hidden className='size-3.5'/>
                    </a>
                  ) : null}
                  <button
                    type='button'
                    disabled={isLast || !isOwner}
                    title={disabledReason}
                    onClick={() => {
                      detachMutation.reset();
                      setDetaching(place);
                    }}
                    className='btn btn-outline-danger btn-sm'
                  >
                    <Unlink aria-hidden className='size-3.5'/>
                    {t('platforms.detach')}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>

      {(places.length === 1 && places[0].role === 'owner') ? (
        <OwnerMergeRequests key={guild.id} communityId={guild.id} platform={places[0].platform} communities={listingQuery.data?.guilds ?? []}/>
      ) : null}

      {missing.map((platform) => {
        const label = t(PLATFORM_LABEL[platform]);
        const linked = (platform === 'discord')
          ? Boolean(securityQuery.data?.linked_accounts.discord)
          : Boolean(securityQuery.data?.linked_accounts.telegram);
        const candidates = (candidatesQuery.data?.candidates ?? []).filter((candidate) => (
          candidate.platforms.some((place) => place.platform === platform)
        ));
        const telegramAddUrl = listingQuery.data?.telegram_add_url;

        return (
          <Panel
            key={platform}
            title={
              <span className='inline-flex items-center gap-2'>
                <PlatformMark platform={platform}/>
                {t('platforms.connect_title', {platform: label})}
              </span>
            }
            description={t('platforms.connect_description', {platform: label})}
          >
            {(securityQuery.isPending) ? (
              <Skeleton className='h-12 w-full'/>
            ) : (!linked) ? (
              <div className={PLACE_ROW}>
                <p className='text-sm text-muted'>{t('platforms.link_account_first', {platform: label})}</p>
                <Link to={Routes.DASHBOARD_SECURITY} className='btn btn-secondary btn-sm shrink-0'>
                  {t('platforms.go_security')}
                </Link>
              </div>
            ) : (!guild.owner) ? (
              <p className='text-sm text-muted'>{t('platforms.owner_needed')}</p>
            ) : (candidatesQuery.isPending) ? (
              <Skeleton className='h-12 w-full'/>
            ) : (candidates.length) ? (
              <ul className='grid gap-2'>
                {candidates.map((candidate) => (
                  <li key={candidate.id} className={PLACE_ROW}>
                    <div className='flex min-w-0 items-center gap-3'>
                      <CommunityIcon community={{...candidate, icon: null, discord_guild_id: null}} size={40} className='size-10 text-xs' ring='ring-surface-2'/>
                      <div className='min-w-0'>
                        <p className='font-semibold break-words text-white'>{candidate.name}</p>
                        <p className='mt-0.5 text-xs break-words text-muted'>
                          {(candidate.platforms.length === 1 && candidate.platforms[0].name === candidate.name)
                            ? t(PLATFORM_LABEL[candidate.platforms[0].platform])
                            : candidate.platforms.map((place) => place.name).join(' · ')}
                        </p>
                      </div>
                    </div>
                    <button type='button' onClick={() => setJoiningOtherId(candidate.id)} className='btn btn-primary btn-sm shrink-0'>
                      <GitMerge aria-hidden className='size-3.5'/>
                      {t('join.review_button')}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={PLACE_ROW}>
                <p className='text-sm text-muted'>
                  {t((platform === 'telegram') ? 'platforms.no_candidates_telegram' : 'platforms.no_candidates_discord')}
                </p>
                {(platform === 'telegram' && telegramAddUrl) ? (
                  <a href={telegramAddUrl} target='_blank' rel='noopener noreferrer' className='btn btn-telegram btn-sm shrink-0'>
                    {t('servers.add_telegram')}
                    <ExternalLink aria-hidden className='size-3.5'/>
                  </a>
                ) : (platform === 'discord') ? (
                  <BotInviteLink source='dash-platforms' className='btn btn-discord btn-sm shrink-0'>
                    {t('servers.add')}
                  </BotInviteLink>
                ) : null}
              </div>
            )}
          </Panel>
        );
      })}

      {(detaching) ? (
        <ConfirmDialog
          title={t('platforms.detach_confirm_title', {name: detaching.name})}
          description={t('platforms.detach_confirm_body', {name: detaching.name})}
          confirmLabel={t('platforms.detach_confirm_button', {platform: t(PLATFORM_LABEL[detaching.platform])})}
          pending={detachMutation.isPending}
          error={(detachMutation.isError) ? errorMessage(detachMutation.error) : null}
          onConfirm={onConfirmDetach}
          onClose={() => setDetaching(null)}
        />
      ) : null}

      {(joiningOtherId) ? (
        <JoinCommunitiesDialog
          communityId={guild.id}
          otherCommunityId={joiningOtherId}
          onClose={() => setJoiningOtherId(null)}
        />
      ) : null}
    </div>
  );
}
