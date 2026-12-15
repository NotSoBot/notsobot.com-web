import { ChevronDown, ChevronUp, Dices, GripVertical, ListMusic, Music, Pause, Play, Plus, Search, SkipForward, Square, Volume2, Wand2, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router';

import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Segmented } from '@/components/ui/Segmented';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { translate, useI18n, type TranslationKey } from '@/i18n';
import { api, type GuildMusic, type GuildMusicLoop, type GuildMusicQueueItem, type MusicSearchResult, type UserGuild } from '@/lib/api';
import {
  errorMessage,
  useControlTabletopMusicMutation,
  useGenerateAudioAssetMutation,
  useGuildMusicMutation,
  useGuildMusicQuery,
  useGuildScope,
  useJoinGuildMusicMutation,
  useQueueGuildMusicMutation,
  useSetGuildMusicModeMutation,
  type GuildMusicAction,
} from '@/lib/api/dashboardQueries';
import { cn, formatClock, formatNumber } from '@/lib/utils';

import { isSnowflake } from '../tags/tagMeta';
import { Field, HelpDisclosure, Panel, Skeleton, Toggle } from '../ui';
import { EntryMention, useReadOnlyMessage } from './guildMeta';
import {
  MAX_MUSIC_EFFECTS,
  MUSIC_EFFECTS,
  findMusicEffectClash,
  isMusicEffect,
  musicEffectClashReason,
  musicEffectDescription,
  musicEffectName,
} from './musicEffects';
import { RemoveButton } from './ServerSections';
import { AddAudioAssetModal } from './TabletopMixerSection';


// labels are `music.loop.<value>`
const LOOP_OPTIONS: Array<GuildMusicLoop> = ['off', 'track', 'queue'];


// What NotSoBot is playing in the server and what's queued, like `music queue`. Songs are only added from Discord (the
// bot has to join someone's channel); here the loop, the queue's order, the music settings and the bot's
// pause/skip/stop and live effects can be changed, with Manage Server.
export function MusicSection({ guild, mixLocked = false, onOpenTabletop }: {guild: UserGuild, mixLocked?: boolean, onOpenTabletop?: () => void}) {
  const { t, rich } = useI18n();
  const editable = guild.editable.music;
  const scope = useGuildScope();
  const readOnlyMessage = useReadOnlyMessage();
  const toast = useToast();
  const { data: music, isPending, error, dataUpdatedAt } = useGuildMusicQuery(guild.id);
  const mutation = useGuildMusicMutation(guild.id);
  const joinMutation = useJoinGuildMusicMutation(guild.id);
  const queueMutation = useQueueGuildMusicMutation(guild.id);
  const modeMutation = useSetGuildMusicModeMutation(guild.id);
  const tabletopMusicMutation = useControlTabletopMusicMutation(guild.id);
  const generateAssetMutation = useGenerateAudioAssetMutation(guild.id);
  const [ busyKey, setBusyKey ] = useState<string | null>(null);
  const [ confirming, setConfirming ] = useState<'clear' | 'leave' | null>(null);
  const [ generateOpen, setGenerateOpen ] = useState(false);
  const [ searchQuery, setSearchQuery ] = useState('');
  const [ searching, setSearching ] = useState(false);
  const [ searchResults, setSearchResults ] = useState<Array<MusicSearchResult> | null>(null);
  const code = (chunk: string) => <code className='text-code'>{chunk}</code>;

  const runSearch = async (event: FormEvent) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query || searching) {
      return;
    }
    setSearching(true);
    try {
      const res = await api.searchGuildMusic(scope, guild.id, query);
      setSearchResults(res.results);
    } catch (err) {
      toast(errorMessage(err, translate('music.error')), 'error');
    } finally {
      setSearching(false);
    }
  };

  const handleJoinVc = async () => {
    try {
      await joinMutation.mutateAsync();
      toast(t('music.joined_vc'));
    } catch (err) {
      toast(errorMessage(err, translate('music.error')), 'error');
    }
  };

  const handleQueueResult = async (result: MusicSearchResult) => {
    try {
      await queueMutation.mutateAsync({
        ...(result.track) ? {track: result.track} : {},
        url: result.url,
      });
      toast(t('music.queued_track', {title: result.track?.title || result.url}));
      setSearchResults(null);
      setSearchQuery('');
    } catch (err) {
      toast(errorMessage(err, translate('music.error')), 'error');
    }
  };

  const loopItemInDnd = async (item: GuildMusicQueueItem) => {
    try {
      await tabletopMusicMutation.mutateAsync({action: 'set', asset: {source: 'queue', id: item.id}, loop: true});
      toast(t('music.looped_in_dnd', {title: musicItemTitle(item)}));
      onOpenTabletop?.();
    } catch (err) {
      toast(errorMessage(err, translate('music.error')), 'error');
    }
  };

  // whether it went through
  const run = async (key: string, action: GuildMusicAction, success?: string): Promise<boolean> => {
    setBusyKey(key);
    try {
      await mutation.mutateAsync(action);
      if (success) {
        toast(success);
      }
      return true;
    } catch (error) {
      toast(errorMessage(error, translate('music.error')), 'error');
      return false;
    } finally {
      setBusyKey(null);
    }
  };

  const queued = music?.queue ?? [];
  // the effects and the speed stay on for the next songs, every time shown is how long it takes to hear at it
  const speed = music?.session?.speed || 1;
  // dragging a song to a new spot, the same move the arrows make. It's shown where it was dropped until the api answers
  const [ droppedOrder, setDroppedOrder ] = useState<Array<string> | null>(null);
  const shown = (droppedOrder) ? orderedBy(queued, droppedOrder) : queued;
  const drag = useDragReorder(shown.map((item) => item.id), editable && !mutation.isPending, (from, to) => {
    const item = shown[from];
    const order = shown.map((x) => x.id);
    order.splice(to, 0, ...order.splice(from, 1));
    setDroppedOrder(order);
    void run(item.id, {kind: 'move', itemId: item.id, position: queued[to].position}).finally(() => setDroppedOrder(null));
  });
  const queueDuration = queued.reduce((total, item) => total + (item.track?.duration ?? 0), 0) / speed;
  const unknownLengths = queued.some((item) => !item.track);
  const playing = !!music?.current || !!queued.length;

  return (
    <Panel
      title={t('music.title')}
      description={rich('music.description', {code})}
      readOnly={(editable) ? undefined : readOnlyMessage('music')}
      actions={(music && playing) ? (
        <Segmented
          label={t('music.loop')}
          value={music.loop}
          options={LOOP_OPTIONS.map((value) => ({value, label: t(`music.loop.${value}`)}))}
          disabled={!editable || mutation.isPending}
          onChange={(value) => void run('loop', {kind: 'loop', loop: value as GuildMusicLoop}, t(`music.loop_${value as GuildMusicLoop}`))}
        />
      ) : null}
    >
      {/* it's fetched again every few seconds: one of those failing says so over the last copy instead of replacing the
          queue (while the sound and settings below kept showing it), and it goes once a fetch works again */}
      {(error && music) ? (
        <p role='alert' className='mb-3 text-sm text-danger-text'>{errorMessage(error, t('music.load_error'))}</p>
      ) : null}
      {(music?.session?.mode === 'tabletop') ? (
        <div className='mb-4 flex flex-col gap-2.5 rounded-xl border border-brand/40 bg-brand/12 p-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-start gap-2.5'>
            <Dices aria-hidden className='mt-0.5 size-4 shrink-0 text-brand-text'/>
            <p className='text-xs leading-relaxed text-fg sm:text-sm'>{t('music.tabletop_banner')}</p>
          </div>
          <div className='flex shrink-0 flex-wrap items-center gap-2'>
            {(onOpenTabletop) ? (
              <button type='button' onClick={onOpenTabletop} className='btn btn-sm border border-brand/45 bg-surface text-brand-text hover:bg-surface-2'>
                <Dices aria-hidden className='size-3.5'/>
                <span>{t('music.tabletop_open')}</span>
              </button>
            ) : null}
            <button
              type='button'
              disabled={modeMutation.isPending}
              onClick={() => void modeMutation.mutateAsync({mode: 'music'}).catch((err) => toast(errorMessage(err, t('music.error')), 'error'))}
              className='btn btn-sm btn-secondary'
            >
              {t('music.tabletop_exit')}
            </button>
          </div>
        </div>
      ) : null}
      {(music) ? (
        <div className='mb-4 space-y-2.5 rounded-xl border border-line bg-deep p-3'>
          <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
            <form onSubmit={(event) => void runSearch(event)} className='flex min-w-0 flex-1 items-center gap-2'>
              <div className='relative min-w-0 flex-1'>
                <Search aria-hidden className='pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-subtle'/>
                <input
                  type='text'
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={t('music.search_placeholder')}
                  className='w-full rounded-lg border border-line bg-surface py-1.5 pr-3 pl-8 text-sm text-fg placeholder:text-subtle focus:border-line-strong focus:outline-none'
                />
              </div>
              <button type='submit' disabled={searching || !searchQuery.trim()} className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'>
                {(searching) ? <Spinner className='size-3.5'/> : <Search aria-hidden className='size-3.5'/>}
                <span>{t('music.search_action')}</span>
              </button>
            </form>
            {(music.audio_generator !== false) ? (
              <button
                type='button'
                onClick={() => setGenerateOpen(true)}
                className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'
              >
                <Wand2 aria-hidden className='size-3.5'/>
                <span>{t('music.generate_ai')}</span>
              </button>
            ) : null}
            {(!music.session) ? (
              <button
                type='button'
                disabled={joinMutation.isPending}
                onClick={() => void handleJoinVc()}
                className='btn btn-sm btn-primary shrink-0 whitespace-nowrap'
              >
                {(joinMutation.isPending) ? <Spinner className='size-3.5'/> : <Volume2 aria-hidden className='size-3.5'/>}
                <span>{t('music.join_vc')}</span>
              </button>
            ) : null}
          </div>
          {(searchResults) ? (
            <div className='space-y-1 border-t border-line pt-2'>
              {(searchResults.length === 0) ? (
                <p className='py-1 text-xs text-muted'>{t('music.search_empty')}</p>
              ) : (
                searchResults.slice(0, 5).map((item, idx) => (
                  <div key={`${item.url}-${idx}`} className='flex items-center justify-between gap-2 rounded-lg bg-surface px-2.5 py-1.5'>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm font-medium text-fg'>{item.track?.title || item.url}</p>
                      {(item.track?.artist) ? (
                        <p className='truncate text-xs text-muted'>
                          {item.track.artist}
                          {(item.track.duration) ? ` • ${formatClock(item.track.duration)}` : ''}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type='button'
                      disabled={queueMutation.isPending}
                      onClick={() => void handleQueueResult(item)}
                      className='btn btn-sm btn-primary shrink-0'
                    >
                      <Plus aria-hidden className='size-3.5'/>
                      <span>{t('common.add')}</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : null}
        </div>
      ) : null}
      {(isPending) ? (
        <div aria-hidden className='space-y-2'>
          <Skeleton className='h-16 w-full bg-surface-2'/>
          <Skeleton className='h-9 w-full bg-surface-2'/>
        </div>
      ) : (error && !music) ? (
        <p role='alert' className='text-sm text-danger-text'>{errorMessage(error, t('music.load_error'))}</p>
      ) : (!music || !playing) ? (
        <p className='flex items-center gap-2 text-sm text-muted'>
          <Music aria-hidden className='size-4 text-subtle'/>
          {rich('music.nothing', {code})}
        </p>
      ) : (
        <div className='space-y-4'>
          {(music.current) ? (
            <NowPlaying
              music={music}
              item={music.current}
              fetchedAt={dataUpdatedAt}
              editable={editable}
              busyKey={busyKey}
              disabled={mutation.isPending || tabletopMusicMutation.isPending}
              mixLocked={mixLocked}
              onLoopInDnd={() => void loopItemInDnd(music.current!)}
              onControl={(action) => {
                if (action === 'leave') {
                  setConfirming('leave');
                } else {
                  void run(action, {kind: 'control', action, ...(action === 'skip') ? {itemId: music.current?.id} : {}});
                }
              }}
            />
          ) : null}

          {(music.session) ? (
            <LiveEffects music={music} effects={music.session.effects} editable={editable} busyKey={busyKey} disabled={mutation.isPending} run={run}/>
          ) : null}

          <div>
            <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
              <h3 className='text-sm font-semibold text-white'>{t('music.up_next')}</h3>
              <div className='flex items-center gap-3 text-xs text-muted tabular-nums'>
                {(queued.length) ? (
                  <span>{t('music.queued', {count: formatNumber(queued.length), duration: formatClock(queueDuration), more: (unknownLengths) ? '+' : ''})}</span>
                ) : null}
                {(editable && queued.length) ? (
                  <button type='button' className='btn btn-sm btn-ghost' disabled={mutation.isPending} onClick={() => setConfirming('clear')}>{t('common.clear')}</button>
                ) : null}
              </div>
            </div>
            {(queued.length) ? (
              // about 8 songs tall, longer queues scroll inside so the settings below stay close
              <ol ref={drag.listRef} className='max-h-[26rem] space-y-1.5 overflow-y-auto overscroll-contain [scrollbar-width:thin]'>
                {shown.map((item, index) => (
                  <li
                    key={item.id}
                    {...drag.rowProps(index)}
                    className={cn(
                      'flex items-center gap-3 rounded-md border border-line bg-deep py-1.5 pr-1 pl-3',
                      (editable) && 'cursor-grab select-none',
                      (drag.dragging === index) && 'relative z-10 cursor-grabbing border-line-strong shadow-lg',
                    )}
                  >
                    {(editable) ? (
                      // touch drags from here (the rest of the row scrolls the list), a mouse from anywhere on the row
                      <span data-drag-handle aria-hidden className='-mr-2 -ml-2 flex shrink-0 touch-none text-subtle'>
                        <GripVertical className='size-4'/>
                      </span>
                    ) : null}
                    <span className='w-5 shrink-0 text-sm text-subtle tabular-nums'>{queued[index].position}.</span>
                    <TrackCover item={item} className='size-8'/>
                    <div className='min-w-0 flex-1'>
                      <p className='truncate text-sm text-fg'>{musicItemTitle(item)}</p>
                      <p className='flex min-w-0 items-center gap-1.5 text-xs text-subtle'>
                        <span className='tabular-nums'>{(item.track) ? formatClock(item.track.duration / speed) : t((item.status === 'converting') ? 'music.converting' : 'music.link')}</span>
                        <span aria-hidden>•</span>
                        <EntryMention type='user' id={item.discord_id ?? item.user_id}/>
                        {(item.batch_id) ? (
                          <>
                            <span aria-hidden>•</span>
                            <span className='truncate'>{t('music.from', {name: item.batch_name || t('music.a_playlist')})}</span>
                          </>
                        ) : null}
                      </p>
                    </div>
                    {(editable || music.session) ? (
                      <div className='flex shrink-0'>
                        {(music.session) ? (
                          <IconButton
                            label={t(mixLocked ? 'tabletop.mix_locked' : 'music.loop_in_dnd')}
                            disabled={mixLocked || tabletopMusicMutation.isPending}
                            onClick={() => void loopItemInDnd(item)}
                          >
                            <Dices aria-hidden className='size-4'/>
                          </IconButton>
                        ) : null}
                        {(editable) ? (
                          <>
                            <IconButton
                              label={t('music.move_up', {position: item.position})}
                              disabled={mutation.isPending || index === 0}
                              onClick={() => void run(item.id, {kind: 'move', itemId: item.id, position: item.position - 1})}
                            >
                              <ChevronUp aria-hidden className='size-4'/>
                            </IconButton>
                            <IconButton
                              label={t('music.move_down', {position: item.position})}
                              disabled={mutation.isPending || index === shown.length - 1}
                              onClick={() => void run(item.id, {kind: 'move', itemId: item.id, position: item.position + 1})}
                            >
                              <ChevronDown aria-hidden className='size-4'/>
                            </IconButton>
                            <RemoveButton
                              label={t('music.remove', {position: item.position})}
                              busy={busyKey === `remove:${item.id}`}
                              disabled={mutation.isPending}
                              onClick={() => void run(`remove:${item.id}`, {kind: 'remove', itemId: item.id}, t('music.removed'))}
                            />
                          </>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : (
              <p className='text-sm text-muted'>{t((music.loop === 'track') ? 'music.queue_empty_loop' : 'music.queue_empty')}</p>
            )}
          </div>
        </div>
      )}

      {(music) ? (
        <MusicSound music={music} editable={editable} busyKey={busyKey} disabled={mutation.isPending} run={run}/>
      ) : null}

      {(music) ? (
        <MusicSettings guildId={guild.id} music={music} editable={editable} busyKey={busyKey} disabled={mutation.isPending} run={run}/>
      ) : null}

      {(confirming === 'clear') ? (
        <ConfirmDialog
          title={t('music.clear_title')}
          description={t('music.clear_description')}
          confirmLabel={t('music.clear')}
          pending={busyKey === 'clear'}
          onConfirm={async () => {
            // a failure is toasted, the dialog stays open to try again
            if (await run('clear', {kind: 'clear'}, t('music.cleared'))) {
              setConfirming(null);
            }
          }}
          onClose={() => setConfirming(null)}
        />
      ) : (confirming === 'leave') ? (
        <ConfirmDialog
          title={t('music.stop_title')}
          description={rich('music.stop_description', {code})}
          confirmLabel={t('music.stop')}
          pending={busyKey === 'leave'}
          onConfirm={async () => {
            // a failure is toasted, the dialog stays open to try again
            if (await run('leave', {kind: 'control', action: 'leave'}, t('music.stopped'))) {
              setConfirming(null);
            }
          }}
          onClose={() => setConfirming(null)}
        />
      ) : null}
      {(generateOpen) ? (
        <AddAudioAssetModal
          guildId={guild.id}
          generateOnly
          initialSourceMode='generate'
          initialKind='music'
          sfxGeneratorAvailable
          elevenlabsAvailable={music?.elevenlabs_audio !== false}
          stableAudioAvailable={music?.stable_audio_generator !== false}
          queueOption={{defaultChecked: true}}
          pending={generateAssetMutation.isPending || queueMutation.isPending}
          onClose={() => setGenerateOpen(false)}
          onSubmitGenerate={async (target, body, queueAfter) => {
            const created = await generateAssetMutation.mutateAsync({target, body});
            if (queueAfter) {
              try {
                await queueMutation.mutateAsync({url: created.url});
                toast(t('music.generated_and_queued', {name: created.name}));
              } catch (err) {
                toast(t('tabletop.generated_sound', {name: created.name}));
                toast(errorMessage(err, translate('music.error')), 'error');
              }
            } else {
              toast(t('tabletop.generated_sound', {name: created.name}));
            }
            setGenerateOpen(false);
          }}
        />
      ) : null}
    </Panel>
  );
}


// what the vote settings make a vote in Discord (someone else's song, half of who's listening), off without DJ mode
// the text is `music.vote.<key>.label`, `.description` and the `.on` / `.off` toasts
const VOTE_SETTINGS: ReadonlyArray<'vote_skip' | 'vote_pause' | 'vote_resume'> = ['vote_skip', 'vote_pause', 'vote_resume'];

// the settings that are a switch
type MusicSwitch = 'dj_only' | 'fair_queue' | 'no_duplicates' | 'pause_alone' | 'stay' | (typeof VOTE_SETTINGS)[number];

// the server's music settings (`music settings` in Discord): who controls the music, the queue's rules and 24/7
function MusicSettings({ guildId, music, editable, busyKey, disabled, run }: {
  guildId: string,
  music: GuildMusic,
  editable: boolean,
  busyKey: string | null,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  // one edit is sent at a time: the switch that was clicked shows what was picked with a spinner (the api answers with
  // the saved settings), the others dim until it's done so a click on one of them isn't silently dropped
  const toggle = (key: MusicSwitch, checked: boolean, success: (value: boolean) => string, off = false) => ({
    checked: (busyKey === key) ? !checked : checked,
    busy: busyKey === key,
    disabled: !editable || off || disabled,
    onChange: (value: boolean) => void run(key, {kind: 'settings', settings: {[key]: value}}, success(value)),
  });
  return (
    <div className='mt-4'>
      <h3 className='mb-2 text-sm font-semibold text-white'>{t('music.settings')}</h3>
      <div className='divide-y divide-line rounded-md border border-line bg-deep'>
        <div className='px-3 py-2.5'>
          <Toggle
            {...toggle('fair_queue', music.fair_queue, (value) => t((value) ? 'music.fair_on' : 'music.fair_off'))}
            label={t('music.fair')}
            description={t('music.fair_description')}
          />
        </div>
        <div className='px-3 py-2.5'>
          <Toggle
            {...toggle('dj_only', music.dj_only, (value) => t((value) ? 'music.dj_on' : 'music.dj_off'))}
            label={t('music.dj')}
            description={t('music.dj_description')}
          />
          <HelpDisclosure summary={t('sections.how_it_works')} className='mt-1'>
            <p>{t('music.dj_description_more')}</p>
          </HelpDisclosure>
          <DjRoleSetting guildId={guildId} music={music} editable={editable} busyKey={busyKey} disabled={disabled} run={run}/>
        </div>
        <div className='px-3 py-2.5'>
          {(music.dj_only) ? (
            <p className='mb-2 text-xs text-subtle'>{t('music.dj_votes')}</p>
          ) : null}
          <div className={cn('space-y-3', music.dj_only && 'opacity-60')}>
            {VOTE_SETTINGS.map((setting) => (
              <Toggle
                key={setting}
                {...toggle(setting, music[setting], (value) => t(`music.vote.${setting}.${(value) ? 'on' : 'off'}` as TranslationKey), music.dj_only)}
                label={t(`music.vote.${setting}.label`)}
                description={t(`music.vote.${setting}.description`)}
              />
            ))}
          </div>
        </div>
        <div className='px-3 py-2.5'>
          <Toggle
            {...toggle('no_duplicates', music.no_duplicates, (value) => t((value) ? 'music.duplicates_on' : 'music.duplicates_off'))}
            label={t('music.duplicates')}
            description={t('music.duplicates_description')}
          />
        </div>
        <MaxDurationSetting music={music} editable={editable} busy={busyKey === 'max_duration'} disabled={disabled} run={run}/>
        {/* the premium ones all look the same on a server without it: locked on what the bot does there (not on what's
            saved, that's kept as it is), a chip on the name and a line under it */}
        <div className='px-3 py-2.5'>
          <Toggle
            {...toggle('stay', music.premium && music.stay, (value) => t((value) ? 'music.stay_on' : 'music.stay_off'), !music.premium)}
            label={<>{t('music.stay')}{(music.premium) ? null : <PremiumChip/>}</>}
            description={t('music.stay_description')}
          />
          {(!music.premium) ? (
            <PremiumNote>{t('music.premium_locked')}</PremiumNote>
          ) : null}
        </div>
        <div className='px-3 py-2.5'>
          <Toggle
            {...toggle('pause_alone', music.pause_alone || !music.premium, (value) => t((value) ? 'music.pause_alone_on' : 'music.pause_alone_off'), !music.premium)}
            label={<>{t('music.pause_alone')}{(music.premium) ? null : <PremiumChip/>}</>}
            description={t('music.pause_alone_description')}
          />
          {(!music.premium) ? (
            <PremiumNote>{t('music.pause_alone_premium')}</PremiumNote>
          ) : null}
        </div>
        <PauseTimeoutSetting music={music} editable={editable} busy={busyKey === 'pause_timeout'} disabled={disabled} run={run}/>
        <CrossfadeSetting music={music} editable={editable} busy={busyKey === 'crossfade'} disabled={disabled} run={run}/>
        <p className='flex items-center gap-2 px-3 py-2.5 text-xs text-subtle'>
          <ListMusic aria-hidden className='size-3.5 shrink-0'/>
          <span>{t((music.premium) ? 'music.queue_limit' : 'music.queue_limit_free', {count: formatNumber(music.queue_limit)})}</span>
        </p>
      </div>
    </div>
  );
}


// the role that makes people DJs. The API doesn't list a server's roles so it's an ID, like the rules. With none picked,
// roles with "NotSoMusic" in their name count. Never @everyone (its ID is the server's), that's DJ mode off
function DjRoleSetting({ guildId, music, editable, busyKey, disabled, run }: {
  guildId: string,
  music: GuildMusic,
  editable: boolean,
  busyKey: string | null,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const saved = music.dj_role_id ?? '';
  const [ draft, setDraft ] = useState(saved);
  // it's fetched again every few seconds, only a change from somewhere else replaces what's typed
  useEffect(() => setDraft(saved), [saved]);

  const everyone = draft === guildId;
  const valid = isSnowflake(draft) && !everyone;
  const changed = draft !== saved;

  return (
    <form
      className='mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start'
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        if (editable && !disabled && valid && changed) {
          void run('dj_role', {kind: 'settings', settings: {dj_role_id: draft}}, t('music.dj_changed'));
        }
      }}
    >
      <Field
        className='flex-1'
        label={t('music.dj_role')}
        hint={t((saved) ? 'music.dj_role_hint' : 'music.dj_role_none_hint')}
        error={(everyone) ? t('music.dj_everyone') : (draft && !isSnowflake(draft)) ? t('rules.bad_id') : null}
      >
        {(props) => (
          <input
            {...props}
            className='input font-mono'
            inputMode='numeric'
            placeholder={t('music.none')}
            value={draft}
            disabled={!editable}
            onChange={(event) => setDraft(event.target.value.replace(/[<>@&!\s]/g, ''))}
            autoComplete='off'
          />
        )}
      </Field>
      {(editable) ? (
        <button type='submit' className='btn btn-secondary shrink-0 sm:mt-[1.625rem] sm:h-[2.375rem]' disabled={disabled || !valid || !changed}>
          {(busyKey === 'dj_role') ? <Spinner className='size-4'/> : null}
          {t((saved) ? 'music.change' : 'music.pick')}
        </button>
      ) : null}
      {(editable && saved) ? (
        <button
          type='button'
          className='btn btn-ghost shrink-0 sm:mt-[1.625rem] sm:h-[2.375rem]'
          disabled={disabled}
          onClick={() => void run('dj_role-none', {kind: 'settings', settings: {dj_role_id: null}}, t('music.dj_none'))}
        >
          {(busyKey === 'dj_role-none') ? <Spinner className='size-4'/> : null}
          {t('music.dj_remove')}
        </button>
      ) : null}
    </form>
  );
}


// how many seconds the end of a song fades into the next, saved a moment after the slider stops moving. It stays usable
// while that's sent so a few arrow key presses in a row all count
function CrossfadeSetting({ music, editable, busy, disabled, run }: {
  music: GuildMusic,
  editable: boolean,
  busy: boolean,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const id = useId();
  const [ draft, setDraft ] = useSliderAutosave(music.crossfade, disabled, (value) => run(
    'crossfade',
    {kind: 'settings', settings: {crossfade: value}},
    (value) ? translate('music.crossfade_on', {seconds: value}) : translate('music.crossfade_off'),
  ));
  // without premium songs play one after the other whatever is saved, so it sits on Off and can't be moved
  const shown = (music.premium) ? draft : 0;

  return (
    <div className='px-3 py-2.5'>
      <div className='flex items-baseline justify-between gap-4'>
        <label htmlFor={id} className='text-sm font-medium text-fg'>{t('music.crossfade')}{(music.premium) ? null : <PremiumChip/>}</label>
        <span className={cn('flex items-center gap-1.5 text-sm tabular-nums', (music.premium) ? 'text-fg' : 'text-subtle')}>
          {(busy) ? <Spinner className='size-3.5'/> : null}
          {(shown) ? `${shown}s` : t('music.off')}
        </span>
      </div>
      <p className='mt-0.5 text-xs text-subtle'>{t('music.crossfade_description')}</p>
      <input
        id={id}
        type='range'
        min={0}
        max={MAX_CROSSFADE}
        step={1}
        value={shown}
        disabled={!editable || !music.premium}
        aria-valuetext={(shown) ? t('music.seconds', {count: shown}) : t('music.off')}
        onChange={(event) => setDraft(Number(event.target.value))}
        className='mt-2 w-full cursor-pointer accent-[#1db954] disabled:cursor-not-allowed disabled:opacity-60'
      />
      <div aria-hidden className='flex justify-between text-xs text-subtle'>
        <span>{t('music.off')}</span>
        <span>{MAX_CROSSFADE}s</span>
      </div>
      {(!music.premium) ? (
        <PremiumNote>{t('music.premium_locked')}</PremiumNote>
      ) : null}
    </div>
  );
}


// how long the bot stays paused before it leaves with the song held, right away up to 5 minutes. 24/7 (with premium)
// stays paused for good, it's kept for when 24/7 is off
function PauseTimeoutSetting({ music, editable, busy, disabled, run }: {
  music: GuildMusic,
  editable: boolean,
  busy: boolean,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const id = useId();
  const [ draft, setDraft ] = useSliderAutosave(music.pause_timeout, disabled, (value) => run(
    'pause_timeout',
    {kind: 'settings', settings: {pause_timeout: value}},
    (value) ? translate('music.pause_timeout_on', {length: formatClock(value * 1000)}) : translate('music.pause_timeout_instant_on'),
  ));

  const stays = music.stay && music.premium;
  return (
    <div className='px-3 py-2.5'>
      <div className='flex items-baseline justify-between gap-4'>
        <label htmlFor={id} className='text-sm font-medium text-fg'>{t('music.pause_timeout')}</label>
        <span className='flex items-center gap-1.5 text-sm text-fg tabular-nums'>
          {(busy) ? <Spinner className='size-3.5'/> : null}
          {(draft) ? formatClock(draft * 1000) : t('music.pause_timeout_instant')}
        </span>
      </div>
      <p className='mt-0.5 text-xs text-subtle'>{t('music.pause_timeout_description')}</p>
      <input
        id={id}
        type='range'
        min={0}
        max={MAX_PAUSE_TIMEOUT}
        step={PAUSE_TIMEOUT_STEP}
        value={draft}
        disabled={!editable}
        aria-valuetext={(draft) ? formatClock(draft * 1000) : t('music.pause_timeout_instant')}
        onChange={(event) => setDraft(Number(event.target.value))}
        className={cn('mt-2 w-full cursor-pointer accent-[#1db954] disabled:cursor-not-allowed disabled:opacity-60', stays && 'opacity-60')}
      />
      <div aria-hidden className='flex justify-between text-xs text-subtle'>
        <span>{t('music.pause_timeout_instant')}</span>
        <span>{formatClock(MAX_PAUSE_TIMEOUT * 1000)}</span>
      </div>
      {(stays) ? (
        <p className='mt-1.5 text-xs text-subtle'>{t('music.pause_timeout_stay')}</p>
      ) : null}
    </div>
  );
}


// A slider's value, saved a moment after it stops moving. Music edits go one at a time (one busy spinner, one pending
// state), so while any is being sent (`disabled`) the save waits and goes out after with the latest value. It's fetched
// again every few seconds and only a change from somewhere else moves the slider, not its own save coming back while
// it was moved further. A failed save goes back to the saved value unless it was moved since
function useSliderAutosave(saved: number, disabled: boolean, save: (value: number) => Promise<boolean>) {
  const [ draft, setDraft ] = useState(saved);
  const sent = useRef<number | null>(null);
  const latestSave = useRef(save);
  latestSave.current = save;

  useEffect(() => {
    if (saved === sent.current) {
      sent.current = null;
      return;
    }
    setDraft(saved);
  }, [saved]);

  useEffect(() => {
    if (draft === saved || disabled) {
      return;
    }
    const timeout = setTimeout(() => {
      sent.current = draft;
      void latestSave.current(draft).then((ok) => {
        if (!ok) {
          sent.current = null;
          setDraft((current) => (current === draft) ? saved : current);
        }
      });
    }, CROSSFADE_SAVE_DELAY);
    return () => clearTimeout(timeout);
  }, [draft, saved, disabled]);

  return [ draft, setDraft ] as const;
}


// the live effects on what's playing (`music effect` in Discord), stacked in order. The bot puts them on, so a change
// shows a moment later. Ones that don't stack with what's on can't be picked (the bot leaves them out anyway). Putting
// one on is a premium perk, taking them off never is
function LiveEffects({ music, effects, editable, busyKey, disabled, run }: {
  music: GuildMusic,
  effects: Array<string>,
  editable: boolean,
  busyKey: string | null,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const id = useId();
  const [ picked, setPicked ] = useState('');
  const full = MAX_MUSIC_EFFECTS <= effects.length;
  const canAdd = music.premium && !full;
  // someone else may have put on one it clashes with meanwhile
  const addable = canAdd && isMusicEffect(picked) && !findMusicEffectClash(picked, effects);

  return (
    <div>
      <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
        <h3 className='text-sm font-semibold text-white'>{t('music.effects')}{(music.premium) ? null : <PremiumChip/>}</h3>
        <div className='flex items-center gap-3 text-xs text-muted tabular-nums'>
          <span>{t('music.effects_count', {count: effects.length, max: MAX_MUSIC_EFFECTS})}</span>
          {(editable && effects.length) ? (
            <button
              type='button'
              className='btn btn-sm btn-ghost'
              disabled={disabled}
              onClick={() => void run('effect_clear', {kind: 'effect', control: {action: 'effect_clear'}}, t('music.effects_cleared'))}
            >
              {(busyKey === 'effect_clear') ? <Spinner className='size-3.5'/> : null}
              {t('common.clear')}
            </button>
          ) : null}
        </div>
      </div>
      {(effects.length) ? (
        // unnumbered, the node runs them in its own order whatever order they were picked in
        <ul className='flex flex-wrap gap-1.5'>
          {effects.map((effect, index) => (
            <li
              key={`${index}:${effect}`}
              title={musicEffectDescription(effect) ?? undefined}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border border-[#1db954]/40 bg-[#1db954]/10 py-0.5 pl-2.5 text-sm text-fg',
                (editable) ? 'pr-1' : 'pr-2.5',
              )}
            >
              <span>{musicEffectName(effect)}</span>
              {(editable) ? (
                <button
                  type='button'
                  aria-label={t('music.effect_remove', {effect: musicEffectName(effect)})}
                  title={t('music.effect_remove', {effect: musicEffectName(effect)})}
                  disabled={disabled}
                  onClick={() => void run(
                    `effect_remove:${index}`,
                    {kind: 'effect', control: {action: 'effect_remove', effect, index}},
                    t('music.effect_removed', {effect: musicEffectName(effect)}),
                  )}
                  className='flex size-5 cursor-pointer items-center justify-center rounded-full text-subtle transition-colors hover:bg-surface-3 hover:text-white disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {(busyKey === `effect_remove:${index}`) ? <Spinner className='size-3'/> : <X aria-hidden className='size-3.5'/>}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-sm text-muted'>{t('music.effects_none')}</p>
      )}
      {(editable) ? (
        <form
          className='mt-2 flex gap-2'
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            if (disabled || !addable) {
              return;
            }
            void run(
              'effect_add',
              {kind: 'effect', control: {action: 'effect_add', effect: picked}},
              t('music.effect_added', {effect: musicEffectName(picked)}),
            ).then((ok) => {
              if (ok) {
                // only if nothing else was picked while it was adding
                setPicked((current) => (current === picked) ? '' : current);
              }
            });
          }}
        >
          <label htmlFor={id} className='sr-only'>{t('music.effect_add_label')}</label>
          <select id={id} className='input min-w-0 flex-1' value={picked} disabled={!canAdd} onChange={(event) => setPicked(event.target.value)}>
            <option value=''>{(full) ? t('music.effects_full', {max: MAX_MUSIC_EFFECTS}) : t('music.effect_pick')}</option>
            {MUSIC_EFFECTS.map((effect) => {
              const clash = findMusicEffectClash(effect, effects);
              return (
                <option key={effect} value={effect} disabled={!!clash} title={(clash) ? musicEffectClashReason(effect, clash) : undefined}>
                  {musicEffectName(effect)} — {(clash) ? t('music.effect_clashes', {other: musicEffectName(clash)}) : musicEffectDescription(effect)}
                </option>
              );
            })}
          </select>
          <button type='submit' className='btn btn-secondary shrink-0' disabled={disabled || !addable}>
            {(busyKey === 'effect_add') ? <Spinner className='size-4'/> : null}
            {t('music.effect_add')}
          </button>
        </form>
      ) : null}
      {(!music.premium) ? (
        <PremiumNote>{t('music.effects_premium')}</PremiumNote>
      ) : null}
      <p className='mt-2 text-xs text-subtle'>{t('music.effects_hint')}</p>
    </div>
  );
}


const MIN_MUSIC_SPEED = 50;
const MAX_MUSIC_SPEED = 200;
const MAX_MUSIC_VOLUME = 200;

// the speed (the pitch kept, `music speed`) and volume (`music volume`) for everyone listening. They're the server's:
// with nothing playing they're what the next session starts with. Anything but 100% needs premium, back to it never does
function MusicSound({ music, editable, busyKey, disabled, run }: {
  music: GuildMusic,
  editable: boolean,
  busyKey: string | null,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  // a playing session's are what's heard, the saved ones otherwise
  const tempo = music.session?.tempo ?? music.sound?.tempo ?? 100;
  const volume = music.session?.volume ?? music.sound?.volume ?? 100;
  const set = (action: 'speed' | 'volume', value: number) => run(
    action,
    {kind: 'sound', control: {action, value}},
    (action === 'speed') ? t('music.speed_set', {speed: speedText(value)}) : t('music.volume_set', {volume: `${value}%`}),
  );

  return (
    <div className='mt-5'>
      <h3 className='mb-2 text-sm font-semibold text-white'>{t('music.sound')}{(music.premium) ? null : <PremiumChip/>}</h3>
      <div className='space-y-3'>
        <SoundSlider
          label={t('music.speed_label')}
          value={tempo}
          min={MIN_MUSIC_SPEED}
          max={MAX_MUSIC_SPEED}
          format={speedText}
          editable={editable && music.premium}
          resettable={editable}
          busy={busyKey === 'speed'}
          disabled={disabled}
          onCommit={(value) => set('speed', value)}
        />
        <SoundSlider
          label={t('music.volume_label')}
          value={volume}
          min={0}
          max={MAX_MUSIC_VOLUME}
          format={(value) => `${value}%`}
          editable={editable && music.premium}
          resettable={editable}
          busy={busyKey === 'volume'}
          disabled={disabled}
          onCommit={(value) => set('volume', value)}
        />
      </div>
      {(!music.premium) ? (
        <PremiumNote>{t('music.sound_premium')}</PremiumNote>
      ) : null}
      <p className='mt-2 text-xs text-subtle'>{t('music.sound_hint')}</p>
    </div>
  );
}

function speedText(percent: number): string {
  return `${percent / 100}×`;
}

// a percent slider, 100 is normal. It's sent once it's let go of (or a key's let go), not every step on the way, and
// shows where it was left until the server's caught up. `resettable` puts it back to 100 without `editable` (premium)
function SoundSlider({ label, value, min, max, format, editable, resettable, busy, disabled, onCommit }: {
  label: string,
  value: number,
  min: number,
  max: number,
  format: (value: number) => string,
  editable: boolean,
  resettable: boolean,
  busy: boolean,
  disabled: boolean,
  onCommit: (value: number) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const id = useId();
  const [ draft, setDraft ] = useState(value);
  useEffect(() => setDraft(value), [value]);
  const commit = (next: number) => {
    if (next === value) {
      return;
    }
    void onCommit(next).then((done) => {
      if (!done) {
        setDraft(value);
      }
    });
  };

  return (
    <div className='flex items-center gap-3'>
      <label htmlFor={id} className='w-16 shrink-0 text-sm text-muted'>{label}</label>
      <input
        id={id}
        type='range'
        min={min}
        max={max}
        step={5}
        value={draft}
        disabled={!editable || disabled}
        onChange={(event) => setDraft(Number(event.target.value))}
        onPointerUp={(event) => commit(Number(event.currentTarget.value))}
        onKeyUp={(event) => commit(Number(event.currentTarget.value))}
        className='h-1.5 min-w-0 flex-1 cursor-pointer accent-[#1db954] disabled:cursor-not-allowed disabled:opacity-50'
      />
      <span className='w-12 shrink-0 text-right text-sm text-fg tabular-nums'>
        {(busy) ? <Spinner className='ml-auto size-3.5'/> : format(draft)}
      </span>
      <button
        type='button'
        className='btn btn-sm btn-ghost shrink-0'
        disabled={!resettable || disabled || (draft === 100 && value === 100)}
        onClick={() => {
          setDraft(100);
          commit(100);
        }}
      >
        {t('music.sound_reset')}
      </button>
    </div>
  );
}

// on the name of a setting that only does anything on a premium server, where the server isn't one
function PremiumChip() {
  const { t } = useI18n();
  return (
    <span className='ml-1.5 inline-flex items-center gap-1 rounded-full bg-code/15 px-1.5 py-px align-middle text-[0.6875rem] font-medium text-code'>
      <NotSoPremiumIcon tier='plus' className='size-3.5'/>
      {t('music.premium_chip')}
    </span>
  );
}

// a setting that's kept without premium but only does anything with it (music's, auto-embed). Staff (the admin server
// modal) can't use their own premium slots on someone's server, `staffText` says what counts instead (music: the Music
// access feature)
export function PremiumNote({ children, staffText }: {children: ReactNode, staffText?: ReactNode}) {
  const { t } = useI18n();
  const staff = useGuildScope() === 'admin';
  return (
    <p className='mt-2 flex items-start gap-2 rounded-md border border-code/30 bg-code/10 px-3 py-2 text-xs text-fg'>
      <NotSoPremiumIcon tier='plus' className='mt-px size-3.5'/>
      <span>
        {children}{' '}
        {(staff) ? (
          (staffText === undefined) ? t('music.premium_feature') : staffText
        ) : (
          <Link to={Routes.DASHBOARD_PREMIUM} className='text-brand-text hover:underline'>{t('music.give_slot')}</Link>
        )}
      </span>
    </p>
  );
}


// the longest song that can be queued, typed as `m:ss` (or `h:mm:ss`), empty for no limit
function MaxDurationSetting({ music, editable, busy, disabled, run }: {
  music: GuildMusic,
  editable: boolean,
  busy: boolean,
  disabled: boolean,
  run: (key: string, action: GuildMusicAction, success?: string) => Promise<boolean>,
}) {
  const { t } = useI18n();
  const saved = (music.max_duration) ? formatClock(music.max_duration * 1000) : '';
  const [ draft, setDraft ] = useState(saved);
  // it's fetched again every few seconds, only a change from somewhere else replaces what's typed
  useEffect(() => setDraft(saved), [saved]);

  const seconds = parseDuration(draft);
  const invalid = Number.isNaN(seconds);
  const tooLong = !invalid && MAX_SONG_LENGTH < seconds;
  const changed = draft.trim() !== saved && (invalid || seconds !== (music.max_duration ?? 0));

  return (
    <form
      className='flex flex-col gap-3 px-3 py-2.5 sm:flex-row sm:items-start'
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        if (!editable || disabled || invalid || tooLong || !changed) {
          return;
        }
        void run(
          'max_duration',
          {kind: 'settings', settings: {max_duration: seconds}},
          (seconds) ? t('music.max_on', {length: formatClock(seconds * 1000)}) : t('music.max_off'),
        );
      }}
    >
      <Field
        className='flex-1'
        label={t('music.max')}
        hint={t('music.max_hint')}
        error={(invalid) ? t('music.max_invalid') : (tooLong) ? t('music.max_too_long') : null}
      >
        {(props) => (
          <input
            {...props}
            className='input font-mono tabular-nums sm:max-w-[12rem]'
            inputMode='numeric'
            placeholder={t('music.no_limit')}
            value={draft}
            disabled={!editable}
            onChange={(event) => setDraft(event.target.value.replace(/[^\d:]/g, ''))}
            autoComplete='off'
          />
        )}
      </Field>
      {(editable) ? (
        <button type='submit' className='btn btn-secondary shrink-0 sm:mt-[1.625rem] sm:h-[2.375rem]' disabled={disabled || invalid || tooLong || !changed}>
          {(busy) ? <Spinner className='size-4'/> : null}
          {t('common.save')}
        </button>
      ) : null}
    </form>
  );
}


// what the bot is doing with the song, the now-playing card's `data-state` (and its `music.<state>` label)
type NowPlayingState = 'not_in_voice' | 'paused_alone' | 'paused' | 'playing';

function NowPlaying({ music, item, fetchedAt, editable, busyKey, disabled, mixLocked, onLoopInDnd, onControl }: {
  music: GuildMusic,
  item: GuildMusicQueueItem,
  fetchedAt: number,
  editable: boolean,
  busyKey: string | null,
  disabled: boolean,
  mixLocked: boolean,
  onLoopInDnd: () => void,
  onControl: (action: 'leave' | 'pause' | 'resume' | 'skip') => void,
}) {
  const { t, rich } = useI18n();
  const session = music.session;
  const paused = !!session?.paused;
  // nobody in the channel can hear it, it carries on by itself once someone can (resuming it here is refused)
  const pausedAlone = paused && !!session?.paused_alone;
  const duration = item.track?.duration ?? 0;
  // the position from when it was fetched, moving on while it plays (it's fetched again every few seconds)
  const [ now, setNow ] = useState(() => Date.now());
  useEffect(() => {
    if (!session || paused) {
      return;
    }
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [session, paused]);
  // the song's own time moves on at the effects' and the speed's pace, the times shown are how long it takes to hear
  const speed = session?.speed || 1;
  const elapsed = (session && !paused) ? Math.max(now - fetchedAt, 0) * speed : 0;
  const position = Math.min((session?.position ?? 0) + elapsed, duration || Infinity);
  const ratio = (duration) ? Math.min(position / duration, 1) : 0;
  const tempo = session?.tempo ?? 100;
  const state: NowPlayingState = (!session) ? 'not_in_voice' : (pausedAlone) ? 'paused_alone' : (paused) ? 'paused' : 'playing';

  return (
    <div data-state={state} className='rounded-lg border border-line bg-deep p-3'>
      <div className='flex items-start gap-3'>
        <TrackCover item={item} className='size-14'/>
        <div className='min-w-0 flex-1'>
          <p className='truncate font-medium text-white'>
            {(item.url.startsWith('http')) ? (
              <a href={item.url} target='_blank' rel='noreferrer' className='hover:underline'>{musicItemTitle(item)}</a>
            ) : musicItemTitle(item)}
          </p>
          <p className='flex min-w-0 flex-wrap items-center gap-x-1.5 text-xs text-subtle'>
            {(item.track?.album) ? <><span className='truncate'>{item.track.album}</span><span aria-hidden>•</span></> : null}
            <span>{t(`music.${state}`)}</span>
            {(tempo !== 100) ? <><span aria-hidden>•</span><span className='tabular-nums'>{t('music.speed', {speed: `${tempo / 100}×`})}</span></> : null}
            <span aria-hidden>•</span>
            <span className='inline-flex items-center gap-1'>{rich('music.requested_by', {user: () => <EntryMention type='user' id={item.discord_id ?? item.user_id}/>})}</span>
          </p>
        </div>
        {(session) ? (
          <div className='flex shrink-0'>
            <IconButton label={t(mixLocked ? 'tabletop.mix_locked' : 'music.loop_in_dnd')} disabled={disabled || mixLocked} onClick={onLoopInDnd}>
              <Dices aria-hidden className='size-4'/>
            </IconButton>
            {(editable) ? (
              <>
                <IconButton label={t((pausedAlone) ? 'music.resume_alone' : (paused) ? 'music.resume' : 'music.pause')} disabled={disabled || pausedAlone} onClick={() => onControl((paused) ? 'resume' : 'pause')}>
                  {(busyKey === 'pause' || busyKey === 'resume') ? <Spinner className='size-3.5'/> : (paused) ? <Play aria-hidden className='size-4'/> : <Pause aria-hidden className='size-4'/>}
                </IconButton>
                <IconButton label={t('music.skip')} disabled={disabled} onClick={() => onControl('skip')}>
                  {(busyKey === 'skip') ? <Spinner className='size-3.5'/> : <SkipForward aria-hidden className='size-4'/>}
                </IconButton>
                <IconButton label={t('music.stop')} danger disabled={disabled} onClick={() => onControl('leave')}>
                  <Square aria-hidden className='size-3.5'/>
                </IconButton>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
      {(duration) ? (
        <div className='mt-3 flex items-center gap-2 text-xs text-subtle tabular-nums'>
          <span className='w-10 text-right'>{formatClock(position / speed)}</span>
          <div
            role='progressbar'
            aria-label={t('music.progress')}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration / speed / 1000)}
            aria-valuenow={Math.round(position / speed / 1000)}
            className='h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3'
          >
            <div className={cn('h-full rounded-full', (paused) ? 'bg-subtle' : 'bg-[#1db954]')} style={{width: `${ratio * 100}%`}}/>
          </div>
          <span className='w-10'>{formatClock(duration / speed)}</span>
        </div>
      ) : null}
    </div>
  );
}


// `items` in the order of `ids` (a drop's, before the api answers), any it doesn't name after them
function orderedBy<T extends {id: string}>(items: Array<T>, ids: Array<string>): Array<T> {
  const byId = new Map(items.map((item) => [item.id, item]));
  const ordered = ids.map((id) => byId.get(id)).filter((item): item is T => !!item);
  return [...ordered, ...items.filter((item) => !ids.includes(item.id))];
}

// how far the pointer goes before a press is a drag (so clicks still click), and the list's edge where it scrolls
const DRAG_THRESHOLD = 5;
const DRAG_SCROLL_EDGE = 40;

interface DragState {
  from: number,
  over: number,
  // the row's own move, the pointer's plus how far the list scrolled
  offset: number,
}

// a list's rows dragged to a new spot with the pointer: the row follows it and the others make room, `onDrop(from, to)`
// on letting go somewhere new. A mouse drags from anywhere on a row but its buttons and links, touch and pens only from
// its `data-drag-handle` (anywhere else scrolls the list). The list scrolls itself near its top and bottom. `keys` are the
// rows' ids: if they change mid-drag (it's fetched again every few seconds) the indices are stale, so nothing is dropped
function useDragReorder(keys: Array<string>, enabled: boolean, onDrop: (from: number, to: number) => void) {
  const listRef = useRef<HTMLOListElement>(null);
  const [ state, setState ] = useState<DragState | null>(null);
  const keysRef = useRef(keys);
  keysRef.current = keys;
  // the room the dragged row takes (its height and the gap after it), measured when it's picked up
  const roomRef = useRef(0);
  const dropRef = useRef(onDrop);
  dropRef.current = onDrop;
  // the window listeners of the drag in progress, taken off if the list goes away mid-drag
  const stopRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRef.current?.(), []);

  const start = (index: number, event: ReactPointerEvent<HTMLLIElement>) => {
    const list = listRef.current;
    const target = event.target as HTMLElement;
    if (!enabled || !list || event.button !== 0 || target.closest('button, a, input, [role=button]')) {
      return;
    }
    if (event.pointerType !== 'mouse' && !target.closest('[data-drag-handle]')) {
      return;
    }
    // no text selection while dragging
    event.preventDefault();
    const rows = Array.from(list.children) as Array<HTMLElement>;
    const listTop = list.getBoundingClientRect().top - list.scrollTop;
    // each row's middle and the room the dragged one takes (its height and the gap), in the list's own coordinates
    const middles = rows.map((row) => {
      const rect = row.getBoundingClientRect();
      return rect.top - listTop + rect.height / 2;
    });
    const step = (rows.length > 1) ? middles[1] - middles[0] : 0;
    const room = rows[index].getBoundingClientRect().height + ((rows.length > 1) ? step - (rows[0].getBoundingClientRect().height + rows[1].getBoundingClientRect().height) / 2 : 0);
    const startY = event.clientY, startScroll = list.scrollTop;
    const startKeys = keysRef.current.join('\n');
    let active = false, current: DragState = {from: index, offset: 0, over: index};

    const update = (clientY: number) => {
      const offset = clientY - startY + list.scrollTop - startScroll;
      const middle = middles[index] + offset;
      let over = 0;
      for (let i = 1; i < middles.length; i++) {
        if (Math.abs(middle - middles[i]) < Math.abs(middle - middles[over])) {
          over = i;
        }
      }
      current = {from: index, offset, over};
      setState(current);
    };
    const move = (moved: PointerEvent) => {
      if (moved.pointerId !== event.pointerId) {
        return;
      }
      // the button was let go where no pointerup reaches (outside the Activity's frame): the drag ends without a drop
      if (moved.pointerType === 'mouse' && !moved.buttons) {
        stop();
        return;
      }
      if (!active && Math.abs(moved.clientY - startY) < DRAG_THRESHOLD) {
        return;
      }
      active = true;
      const rect = list.getBoundingClientRect();
      if (moved.clientY < rect.top + DRAG_SCROLL_EDGE) {
        list.scrollTop -= 10;
      } else if (rect.bottom - DRAG_SCROLL_EDGE < moved.clientY) {
        list.scrollTop += 10;
      }
      update(moved.clientY);
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      stopRef.current = null;
      setState(null);
    };
    const end = (ended: PointerEvent) => {
      if (ended.pointerId !== event.pointerId) {
        return;
      }
      stop();
      if (active && ended.type === 'pointerup' && current.over !== current.from && keysRef.current.join('\n') === startKeys) {
        dropRef.current(current.from, current.over);
      }
    };
    stopRef.current?.();
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    stopRef.current = stop;
    roomRef.current = room;
  };

  const rowProps = (index: number): {onPointerDown: (event: ReactPointerEvent<HTMLLIElement>) => void, style?: CSSProperties} => {
    const onPointerDown = (event: ReactPointerEvent<HTMLLIElement>) => start(index, event);
    if (!state) {
      return {onPointerDown};
    }
    const room = roomRef.current;
    if (index === state.from) {
      return {onPointerDown, style: {transform: `translateY(${state.offset}px)`}};
    }
    // the rows between where it was and where it'd go make room for it
    let shift = 0;
    if (state.from < index && index <= state.over) {
      shift = -room;
    } else if (state.over <= index && index < state.from) {
      shift = room;
    }
    return {onPointerDown, style: {transform: `translateY(${shift}px)`, transition: 'transform 150ms ease'}};
  };

  return {dragging: (state && state.from < keys.length) ? state.from : null, listRef, rowProps};
}


// what a song shows as, a queue item or a music stats entry
export type MusicItemLike = Pick<GuildMusicQueueItem, 'filename' | 'source' | 'track' | 'url'>;

export function TrackCover({ item, className }: {item: MusicItemLike, className?: string}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const thumbnail = item.track?.thumbnail;
  if (thumbnail && thumbnail !== failedUrl) {
    return <img src={thumbnail} alt='' loading='lazy' onError={() => setFailedUrl(thumbnail)} className={cn('shrink-0 rounded object-cover', className)}/>;
  }
  return (
    <div aria-hidden className={cn('flex shrink-0 items-center justify-center rounded bg-surface-3 text-subtle', className)}>
      <Music className='size-1/2'/>
    </div>
  );
}


function IconButton({ label, danger = false, disabled, onClick, children }: {
  label: string,
  danger?: boolean,
  disabled: boolean,
  onClick: () => void,
  children: ReactNode,
}) {
  return (
    <button
      type='button'
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-50',
        (danger) ? 'hover:text-danger-text' : 'hover:text-white',
      )}
    >
      {children}
    </button>
  );
}


// `artist - title` like the bot, a link by its file name (an nsb.gg file's real one, otherwise its url's)
export function musicItemTitle(item: MusicItemLike): string {
  if (item.source === 'opus' && item.track) {
    return (item.track.artist) ? `${item.track.artist} - ${item.track.title}` : item.track.title;
  }
  if (item.filename) {
    return item.filename;
  }
  try {
    const url = new URL(item.url);
    const segment = url.pathname.split('/').filter(Boolean).pop();
    return (segment) ? decodeURIComponent(segment) : url.hostname;
  } catch {
    return item.url;
  }
}


// the longest crossfade (seconds), the API's cap
const MAX_CROSSFADE = 12;
// how long the crossfade and pause timeout sliders wait after they last moved to save (milliseconds)
const CROSSFADE_SAVE_DELAY = 600;
// the longest the bot stays paused before it leaves (seconds), the API's cap, in steps of 15 seconds
const MAX_PAUSE_TIMEOUT = 5 * 60;
const PAUSE_TIMEOUT_STEP = 15;

// the longest a server can limit songs to (seconds), the API's cap
const MAX_SONG_LENGTH = 24 * 60 * 60;

// `10:00` and `1:30:00` to seconds, a bare number is minutes. 0 for empty (no limit), NaN when it isn't a length
function parseDuration(text: string): number {
  const value = text.trim();
  if (!value) {
    return 0;
  }
  if (!/^\d+(:\d{1,2}){0,2}$/.test(value)) {
    return NaN;
  }
  const parts = value.split(':').map(Number);
  if (parts.length === 1) {
    return parts[0] * 60;
  }
  if (parts.slice(1).some((part) => 60 <= part)) {
    return NaN;
  }
  return parts.reduce((total, part) => total * 60 + part, 0);
}

