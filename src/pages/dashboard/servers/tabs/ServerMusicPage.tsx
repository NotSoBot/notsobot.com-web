import { useQueryClient } from '@tanstack/react-query';
import { Lock } from 'lucide-react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

import { matchesMusicCommunity, subscribeActivityMusicEvent } from '@/activity-games/voiceMusic';
import { useAuth } from '@/auth/AuthContext';
import { Segmented } from '@/components/ui/Segmented';
import { usePublishPipStatus } from '@/activity/pip';
import { useI18n } from '@/i18n';
import { useGuildMusicQuery, useGuildScope, useGuildTabletopQuery } from '@/lib/api/dashboardQueries';
import { queryKeys } from '@/lib/api/queries';

import { MusicSection } from '../MusicSection';
import { MusicStatsSection } from '../MusicStatsSection';
import { useServer } from '../ServerPage';
import { TabletopMixerSection, tabletopLocks } from '../TabletopMixerSection';


export type MusicPageView = 'queue' | 'tabletop' | 'library';

export function defaultMusicView(value: string | null, editableMusic: boolean): MusicPageView {
  if (value === 'queue' || value === 'tabletop' || value === 'library') {
    return value;
  }
  return (editableMusic) ? 'queue' : 'tabletop';
}

export function ServerMusicPage() {
  const { guild } = useServer();
  const { t } = useI18n();
  const { token } = useAuth();
  const scope = useGuildScope();
  const queryClient = useQueryClient();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const view = defaultMusicView(searchParams.get('view'), guild.editable.music);
  const { data: music, dataUpdatedAt: musicUpdatedAt } = useGuildMusicQuery(guild.id);
  // Queue tracks can also be sent to the mixer while regular music is playing.
  const { data: tabletop } = useGuildTabletopQuery(guild.id, {
    enabled: view !== 'queue' || music?.session?.mode === 'tabletop' || (!!music?.session && !guild.editable.music),
  });
  const { mixLockedForMe, message: lockMessage } = tabletopLocks(tabletop);

  const mode: 'music' | 'tabletop' = (music?.session?.mode === 'tabletop' || tabletop?.mode === 'tabletop') ? 'tabletop' : 'music';
  const current = music?.current ?? null;
  const session = music?.session ?? null;
  const timestamps = (() => {
    if (mode !== 'music' || !current || !session || session.paused || session.finished || !current.track?.duration || !musicUpdatedAt) {
      return undefined;
    }
    const speed = session.speed || 1;
    const rawStart = musicUpdatedAt - Math.round((session.position ?? 0) / speed);
    const start = Math.round(rawStart / 2000) * 2000;
    const end = start + Math.round(current.track.duration / speed);
    return (end > musicUpdatedAt) ? {start, end} : undefined;
  })();

  usePublishPipStatus({
    kind: 'music',
    view,
    mode,
    title: (mode === 'tabletop')
      ? (tabletop?.state.music?.title?.trim() || null)
      : ((current?.track?.title || current?.url || null)?.trim() || null),
    artist: (mode === 'tabletop') ? null : (current?.track?.artist?.trim() || null),
    thumbnail: (mode === 'tabletop') ? null : (current?.track?.thumbnail || null),
    paused: (mode === 'tabletop') ? false : (!session || Boolean(session.paused)),
    ...(timestamps ? {timestamps} : {}),
  });

  const setView = (next: MusicPageView) => {
    setSearchParams((prev) => {
      const copy = new URLSearchParams(prev);
      if (next === 'queue' && guild.editable.music) {
        copy.delete('view');
      } else {
        copy.set('view', next);
      }
      return copy;
    }, {replace: true});
  };

  useEffect(() => {
    return subscribeActivityMusicEvent((event) => {
      if (!matchesMusicCommunity(event, guild.id, guild.discord_guild_id)) {
        return;
      }
      if (event.t === 'music_state') {
        void queryClient.invalidateQueries({queryKey: queryKeys.guildMusic(token, scope, guild.id)});
      } else if (event.t === 'music_tabletop') {
        void queryClient.invalidateQueries({queryKey: queryKeys.guildTabletop(token, scope, guild.id)});
        void queryClient.invalidateQueries({queryKey: queryKeys.guildMusic(token, scope, guild.id)});
      }
    });
  }, [guild.id, guild.discord_guild_id, queryClient, scope, token]);

  return (
    <>
      <div className='mb-4 flex justify-start overflow-x-auto max-[360px]:[&_button]:px-1.5'>
        <Segmented
          label={t('music.title')}
          value={view}
          onChange={(next) => setView(defaultMusicView(next, guild.editable.music))}
          options={[
            {value: 'queue', label: t('music.tab.queue')},
            {value: 'tabletop', label: lockMessage ? (
              <span className='inline-flex items-center gap-1.5 align-top' title={t(lockMessage)}>
                <Lock aria-hidden className='size-3.5 text-brand-text'/>
                {t('music.tab.tabletop')}
                <span className='sr-only'>{t(lockMessage)}</span>
              </span>
            ) : t('music.tab.tabletop')},
            {value: 'library', label: t('music.tab.library')},
          ]}
        />
      </div>

      {(view === 'tabletop') ? (
        <TabletopMixerSection guild={guild} view='tabletop'/>
      ) : (view === 'library') ? (
        <TabletopMixerSection guild={guild} view='library'/>
      ) : (
        <>
          <MusicSection guild={guild} mixLocked={mixLockedForMe} onOpenTabletop={() => setView('tabletop')}/>
          <MusicStatsSection guild={guild}/>
        </>
      )}
    </>
  );
}
