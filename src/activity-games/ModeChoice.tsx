import { ArrowRight, Dices, DoorOpen, Gamepad2, ListMusic, Music, Pause, Play, SkipForward, Sparkles, UserCog, Volume2, Wand2 } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { currentShell } from '@/activity/shell';

import realmTableIcon from '@/assets/game-icons/realm-table.svg';
import notSoLogo from '@/assets/logos/NotSoLogo.svg';
import deepfryPreview from '@/assets/logos/effects/deepfry.webp';
import magikAnimatedPreview from '@/assets/logos/effects/magik-animated.webp';
import magikStaticPreview from '@/assets/logos/effects/magik.webp';
import rgbSplitPreview from '@/assets/logos/effects/rgb-split.webp';
import vaporwavePreview from '@/assets/logos/effects/vaporwave.webp';
import { GuildIcon } from '@/components/ui/GuildIcon';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { MemberAvatar, MemberFaces } from '@/editor/components/LobbyPeople';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useI18n } from '@/i18n';
import type { GuildMusic } from '@/lib/api/types';
import { useActivityPrefs } from '@/lib/activityPrefs';
import { discordUserTrigger } from '@/lib/discordUser';
import { cn, formatClock, formatNumber } from '@/lib/utils';
import { musicEffectName } from '@/pages/dashboard/servers/musicEffects';

import { SettingsButton } from './ActivitySettings';
import { gameInfo } from './catalog';
import {
  JOIN_TARGETS_SHOWN,
  joinTargetKey,
  useActivityPresence,
  useJoinTargets,
  type ActivityFeed,
  type JoinTarget,
} from './counts';
import { fishingIcon, gameIconOf, MORE_ROOM_GAMES_COUNT, SHOWCASE_GAMES } from './gameIcons';
import { formatVoiceTrackTitle, voiceTrackElapsed, type VoiceMusicQuickAction } from './voiceMusic';


export interface VoiceMusicProps {
  channelName: string,
  guildName: string,
  crossServer?: boolean,
  music: GuildMusic | null,
  loading: boolean,
  fetchedAt: number,
  busyAction: VoiceMusicQuickAction | null,
  error: string | null,
  editable: boolean,
  onControl: (action: VoiceMusicQuickAction) => Promise<void> | void,
  onOpen: () => void,
  onOpenTabletop?: () => void,
}


interface EffectSample {
  id: string,
  label: string,
  src: string,
  stillSrc?: string,
}

const EFFECT_SAMPLES: ReadonlyArray<EffectSample> = [
  {id: 'rgb-split', label: 'RGB Split', src: rgbSplitPreview},
  {id: 'vaporwave', label: 'Vaporwave', src: vaporwavePreview},
  {id: 'deepfry', label: 'Deepfry', src: deepfryPreview},
  {id: 'magik', label: 'Magik', src: magikAnimatedPreview, stillSrc: magikStaticPreview},
];


// A single available game gets the full row. Keep two shortcuts compact even when stacked.
function GameShortcut({ game, onOpen, fishingCount = 0 }: {
  game: 'fishing' | 'realm_table',
  onOpen: () => void,
  fishingCount?: number,
}) {
  const { t, plural } = useI18n();
  const heading = useId();
  const fish = game === 'fishing';
  const active = fish && fishingCount > 0;
  return (
    <section
      aria-labelledby={heading}
      data-fishing-card={fish ? '' : undefined}
      data-realm-table-card={fish ? undefined : ''}
      className={cn(
        'group/shortcut @container rounded-2xl border bg-gradient-to-r via-surface to-surface shadow-[inset_0_1px_0_rgb(255_255_255_/_0.05)]',
        fish ? 'border-[#2c88a8]/55 from-[#132533]' : 'border-[#756042] from-[#2d2519]',
      )}
    >
      <div className='flex h-full items-center justify-between gap-2.5 px-3 py-3.5 @min-[380px]:px-4 @min-[380px]:py-[18px]'>
        <div className='flex min-w-0 items-center gap-2 @min-[348px]:gap-2.5 @min-[380px]:gap-3'>
          <img
            alt=''
            src={fish ? fishingIcon : realmTableIcon}
            width={48}
            height={48}
            draggable={false}
            className={cn(
              'hidden size-9 shrink-0 rounded-[13px] shadow-md ring-1 @min-[324px]:block @min-[348px]:size-[42px] @min-[380px]:size-12',
              fish ? 'ring-[#2c88a8]/45' : 'ring-[#846839]',
            )}
          />
          <div className='min-w-0'>
            <div className='flex flex-wrap items-center gap-x-2 gap-y-0.5'>
              <h2 id={heading} className='font-display text-base leading-tight font-semibold text-white @min-[348px]:text-[17px] @min-[380px]:text-[19px]'>
                {t(fish ? 'games.choice.fishing_title' : 'games.choice.realm_table_title')}
              </h2>
              <span className={cn(
                'rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide',
                fish ? 'border-[#2c88a8]/60 bg-[#2c88a8]/20 text-[#7bc2eb]' : 'border-[#cfb172]/40 bg-[#cfb172]/10 text-[#dfbe7b]',
              )}>
                {t(fish ? 'games.choice.fishing_badge' : 'games.choice.realm_table_badge')}
              </span>
            </div>
            <p className='mt-1 hidden text-sm leading-relaxed text-muted sm:group-only/shortcut:block'>
              {t(fish ? 'games.choice.fishing_description' : 'games.choice.realm_table_description')}
            </p>
            <p className={cn(
              'mt-1 text-xs font-medium tabular-nums @min-[380px]:text-[13px]',
              active ? 'text-success-text' : fish ? 'text-[#7bc2eb]' : 'text-[#d6b77a]',
            )}>
              {active ? plural('games.choice.fishing_playing', fishingCount) : t(fish ? 'games.choice.fishing_idle' : 'games.choice.realm_table_idle')}
            </p>
          </div>
        </div>
        <button
          type='button'
          onClick={onOpen}
          className={cn(
            'btn min-h-11 shrink-0 gap-1 whitespace-nowrap px-2 text-[13px] @min-[380px]:gap-1.5 @min-[380px]:px-3 @min-[380px]:text-sm',
            fish ? 'border border-[#2c88a8]/70 bg-[#2c88a8] text-white hover:bg-[#359abd] active:bg-[#23718d]'
              : 'border border-[#d9b877] bg-[#d9b877] text-[#201708] hover:bg-[#e4c88f] active:bg-[#c2a062]',
          )}
        >
          <span>{t(fish ? 'games.choice.fishing_cta' : 'games.choice.realm_table_cta')}</span>
          <ArrowRight aria-hidden className='size-4'/>
        </button>
      </div>
    </section>
  );
}


// Activity home screen after sign-in from Discord's app launcher: directs people to edit media or play games,
// elevates live friends in rooms (`Jump in with someone`) and call presence, folds Editor/Game rooms into each mode
// portal, and tucks personal/server settings into a compact utility bar at the bottom.
export function ModeChoice({ room, onEdit, onGame, onFish, onRealmTable, onRooms, onJoin, first, lobbyCount = 0, onYourSettings, server, voiceMusic, notice }: {
  room: ActivityFeed,
  onEdit: () => void,
  onGame: () => void,
  onFish?: () => void,
  onRealmTable?: () => void,
  onRooms?: {editor: () => void, games: () => void} | null,
  onJoin?: ((target: JoinTarget) => Promise<void> | void) | null,
  first?: string | null,
  lobbyCount?: number,
  onYourSettings?: (() => void) | null,
  server?: {guild: {id: string, name: string, icon: string | null, premium_tier?: 'plus' | 'max' | null}, onOpen: () => void} | null,
  voiceMusic?: VoiceMusicProps | null,
  notice?: string | null,
}) {
  const { t, plural } = useI18n();
  const presence = useActivityPresence(room);
  const targets = useJoinTargets(room, first ?? null, Boolean(onFish)).slice(0, JOIN_TARGETS_SHOWN);
  const prefs = useActivityPrefs();
  const osReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const reducedMotion = prefs.lessMotion || osReducedMotion;
  const [ selectedEffect, setSelectedEffect ] = useState<string>(EFFECT_SAMPLES[0].id);
  const activeEffect = EFFECT_SAMPLES.find((effect) => effect.id === selectedEffect) ?? EFFECT_SAMPLES[0];
  const effectSrc = (reducedMotion && activeEffect.stillSrc) ? activeEffect.stillSrc : activeEffect.src;
  const editHeadingId = useId();
  const gamesHeadingId = useId();
  const openPremiumPicker = currentShell()?.openPremiumPicker;

  return (
    <div className='mx-auto flex min-h-[var(--editor-height,100dvh)] w-full max-w-4xl flex-col justify-center gap-3.5 px-4 py-4 sm:gap-5 sm:px-6 sm:py-8'>
      <header className='flex flex-col gap-1 sm:gap-1.5'>
        <div className='flex items-center justify-between gap-3'>
          <h1 className='font-display text-2xl font-bold tracking-tight text-white sm:text-4xl'>{t('games.choice.title')}</h1>
          <div className='flex shrink-0 items-center gap-2'>
            {(presence.others.length > 0) ? (
              <div className='hidden items-center gap-2 rounded-full border border-line-strong bg-surface py-1 pr-3 pl-1.5 sm:inline-flex'>
                <MemberFaces members={presence.others} size='size-6' ring='border-surface'/>
                <span className='text-xs font-medium text-fg tabular-nums'>{plural('games.choice.here', presence.others.length)}</span>
              </div>
            ) : null}
            <SettingsButton className='-mr-2 shrink-0'/>
          </div>
        </div>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <p className='max-w-xl text-xs text-muted sm:text-base'>{t('games.choice.description')}</p>
          {(presence.others.length > 0) ? (
            <div className='inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface py-0.5 pr-2.5 pl-1 sm:hidden'>
              <MemberFaces members={presence.others} size='size-5' ring='border-surface'/>
              <span className='text-[11px] font-medium text-fg tabular-nums'>{plural('games.choice.here', presence.others.length)}</span>
            </div>
          ) : null}
        </div>
      </header>

      {(notice) ? (
        <p role='status' className='rounded-xl border border-warning/40 bg-warning/10 px-3.5 py-2.5 text-sm text-warning-text'>
          {notice}
        </p>
      ) : null}

      {(onFish || onRealmTable) ? (
        <div className={cn('grid grid-cols-1 gap-3.5 sm:gap-4', onFish && onRealmTable && 'min-[816px]:grid-cols-2')}>
          {onFish && <GameShortcut game='fishing' onOpen={onFish} fishingCount={presence.fishing.length}/>}
          {onRealmTable && <GameShortcut game='realm_table' onOpen={onRealmTable}/>}
        </div>
      ) : null}

      {(onJoin && targets.length > 0) ? <JoinRows targets={targets} onJoin={onJoin}/> : null}

      {(voiceMusic) ? <VoiceMusicDeck voiceMusic={voiceMusic}/> : null}

      <main className='grid grid-cols-1 items-stretch gap-3.5 sm:gap-4 md:grid-cols-2'>
        <article
          aria-labelledby={editHeadingId}
          className='flex flex-col justify-between gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:gap-4 sm:p-5'
        >
          <div className='flex flex-1 flex-col gap-3 sm:gap-4'>
            <div className='@container flex flex-1 flex-col justify-between gap-2.5 rounded-xl border border-board-edge bg-board-well p-2.5 shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)] sm:min-h-[11rem] sm:gap-3 sm:p-3.5'>
              <div className='flex flex-1 items-center justify-center gap-3 sm:gap-4'>
                <div className='flex flex-col items-center gap-1'>
                  <img src={notSoLogo} alt='' draggable={false} className='size-11 object-contain p-0.5 opacity-85 sm:size-14'/>
                  <span className='text-[11px] font-medium text-subtle'>{t('games.choice.effect_original')}</span>
                </div>
                <ArrowRight aria-hidden className='size-4 shrink-0 text-subtle'/>
                <div className='flex flex-col items-center gap-1'>
                  <span className='flex size-14 items-center justify-center overflow-hidden rounded-xl border border-brand/60 bg-surface p-1.5 shadow-[0_6px_16px_rgb(0_0_0_/_0.5)] sm:size-20'>
                    <img
                      src={effectSrc}
                      alt={t('games.choice.effect_preview_label', {name: activeEffect.label})}
                      draggable={false}
                      className='size-full object-contain'
                    />
                  </span>
                  <span className='text-[11px] font-semibold text-brand-text'>{activeEffect.label}</span>
                </div>
              </div>
              <div role='group' aria-label={t('games.choice.edit_title')} className='grid grid-cols-2 items-center justify-center gap-1.5 @min-[300px]:flex'>
                {EFFECT_SAMPLES.map((effect) => {
                  const selected = effect.id === activeEffect.id;
                  return (
                    <button
                      key={effect.id}
                      type='button'
                      aria-pressed={selected}
                      onClick={() => setSelectedEffect(effect.id)}
                      className={cn(
                        'min-h-10 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:min-h-8 lg:px-2.5',
                        (selected)
                          ? 'border-brand/75 bg-brand/15 text-brand-text'
                          : 'border-line-strong bg-surface text-muted hover:border-subtle/50 hover:text-fg',
                      )}
                    >
                      {effect.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 id={editHeadingId} className='font-display text-xl font-semibold text-white sm:text-2xl'>{t('games.choice.edit_title')}</h2>
              <p className='mt-1 text-xs leading-relaxed text-muted sm:text-sm'>{t('games.choice.edit_description')}</p>
              <div className='mt-1.5 flex min-h-5 items-center gap-2 text-xs font-medium sm:mt-2.5 sm:min-h-6'>
                {(!presence.ready) ? (
                  '\u00a0'
                ) : (presence.editing.length > 0) ? (
                  <>
                    <MemberFaces members={presence.editing} size='size-5' ring='border-surface'/>
                    <span className='inline-flex items-center gap-1.5 truncate text-success-text'>
                      <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/>
                      {plural('games.choice.editing', presence.editing.length)}
                    </span>
                  </>
                ) : (
                  <span className='inline-flex items-center gap-1.5 text-muted'>
                    <Wand2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                    {t('games.choice.edit_idle')}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className='flex flex-wrap items-center gap-2 border-t border-surface-2 pt-2.5 sm:pt-3'>
            <button type='button' onClick={onEdit} className='btn btn-primary min-h-10 flex-1 whitespace-nowrap'>
              {t('games.choice.edit_cta')}
              <ArrowRight aria-hidden className='size-4'/>
            </button>
            {(onRooms) ? (
              <button type='button' onClick={onRooms.editor} className='btn btn-secondary min-h-10 shrink-0 whitespace-nowrap max-[360px]:w-full'>
                <DoorOpen aria-hidden className='size-4 text-muted'/>
                <span>{t('games.choice.rooms_editor')}</span>
                {(lobbyCount > 0) ? (
                  <span className='rounded-full bg-deep px-1.5 py-0.5 font-mono text-[11px] leading-none font-semibold text-fg tabular-nums'>
                    {lobbyCount}
                  </span>
                ) : null}
              </button>
            ) : null}
          </div>
        </article>

        <article
          aria-labelledby={gamesHeadingId}
          className='flex flex-col justify-between gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:gap-4 sm:p-5'
        >
          <div className='flex flex-1 flex-col gap-3 sm:gap-4'>
            <div className='flex flex-1 items-center justify-center rounded-xl border border-board-edge bg-board-well p-2.5 shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)] sm:min-h-[11rem] sm:p-3.5'>
              <ul className='grid w-full max-w-[21rem] grid-cols-5 gap-2 sm:gap-2.5'>
                {SHOWCASE_GAMES.map((game) => (
                  <li key={game.id} className='flex items-center justify-center'>
                    <img
                      src={game.icon}
                      alt=''
                      width={56}
                      height={56}
                      draggable={false}
                      className='aspect-square w-full rounded-[22%] shadow-[0_2px_6px_rgb(0_0_0_/_0.4)]'
                    />
                  </li>
                ))}
                <li className='flex items-center justify-center'>
                  <span
                    aria-label={t('games.choice.more_games', {count: MORE_ROOM_GAMES_COUNT})}
                    className='flex aspect-square w-full items-center justify-center rounded-[22%] border border-line-strong bg-surface-2 font-display text-sm font-bold text-fg tabular-nums'
                  >
                    +{MORE_ROOM_GAMES_COUNT}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h2 id={gamesHeadingId} className='font-display text-xl font-semibold text-white sm:text-2xl'>{t('games.choice.games_title')}</h2>
              <p className='mt-1 text-xs leading-relaxed text-muted sm:text-sm'>{t('games.choice.games_description')}</p>
              <div className='mt-1.5 flex min-h-5 items-center gap-2 text-xs font-medium sm:mt-2.5 sm:min-h-6'>
                {(!presence.ready) ? (
                  '\u00a0'
                ) : (presence.playing.length > 0) ? (
                  <>
                    <MemberFaces members={presence.playing} size='size-5' ring='border-surface'/>
                    <span className='inline-flex items-center gap-1.5 truncate text-success-text'>
                      <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/>
                      {plural('games.choice.playing', presence.playing.length)}
                    </span>
                  </>
                ) : (
                  <span className='inline-flex items-center gap-1.5 text-muted'>
                    <Gamepad2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                    {t('games.choice.games_idle')}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className='flex flex-wrap items-center gap-2 border-t border-surface-2 pt-2.5 sm:pt-3'>
            <button type='button' onClick={onGame} className='btn btn-primary min-h-10 flex-1 whitespace-nowrap'>
              {t('games.choice.games_cta')}
              <ArrowRight aria-hidden className='size-4'/>
            </button>
            {(onRooms) ? (
              <button type='button' onClick={onRooms.games} className='btn btn-secondary min-h-10 shrink-0 whitespace-nowrap max-[360px]:w-full'>
                <DoorOpen aria-hidden className='size-4 text-muted'/>
                <span>{t('games.choice.rooms_games')}</span>
              </button>
            ) : null}
          </div>
        </article>
      </main>

      <footer className='flex flex-wrap items-center justify-center gap-2 empty:hidden'>
        {(onYourSettings) ? (
          <button
            type='button'
            onClick={onYourSettings}
            className='inline-flex min-h-10 items-center gap-2 rounded-xl border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:border-subtle/50 hover:bg-surface-2 hover:text-fg active:bg-surface-3 cursor-pointer'
          >
            <UserCog aria-hidden className='size-4 text-fg'/>
            <span>{t('activity.user.title')}</span>
          </button>
        ) : null}
        {(server) ? (
          <button
            type='button'
            onClick={server.onOpen}
            className='inline-flex min-h-10 max-w-full items-center gap-2 rounded-xl border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:border-subtle/50 hover:bg-surface-2 hover:text-fg active:bg-surface-3 cursor-pointer'
          >
            <GuildIcon guild={server.guild} size={24} className='size-5 rounded-md text-[10px]'/>
            <span>{t('activity.server.title')}</span>
            <span className='hidden max-w-36 truncate text-xs text-subtle min-[360px]:inline'>· {server.guild.name}</span>
            <PremiumBadge tier={server.guild.premium_tier} variant='mark'/>
          </button>
        ) : null}
        {(openPremiumPicker) ? (
          <button
            type='button'
            onClick={() => openPremiumPicker('mode_choice')}
            className='inline-flex min-h-10 items-center gap-2 rounded-xl border border-warning/35 bg-surface px-3.5 py-2 text-sm font-medium text-warning-text transition-colors hover:border-warning/60 hover:bg-surface-2 active:bg-surface-3 cursor-pointer'
          >
            <Sparkles aria-hidden className='size-4'/>
            <span>{t('dash.nav.premium')}</span>
          </button>
        ) : null}
      </footer>
    </div>
  );
}


// Who's in a room here, a row each: their face, what they're in and a Join. One join at a time, the row's button says
// it's on its way (another tap would race it). Rows carry `data-target` (`joinTargetKey`) and `data-state` (`idle`,
// `joining`)
function JoinRows({ targets, onJoin }: {targets: Array<JoinTarget>, onJoin: (target: JoinTarget) => Promise<void> | void}) {
  const { t, plural } = useI18n();
  const [ joining, setJoining ] = useState<string | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const join = (target: JoinTarget) => {
    const key = joinTargetKey(target);
    setJoining(key);
    void Promise.resolve(onJoin(target)).finally(() => {
      // (gone already when the join opened the room)
      if (alive.current) {
        setJoining(null);
      }
    });
  };
  return (
    <section aria-labelledby='mode-choice-join' className='flex flex-col gap-1.5 sm:gap-2'>
      <div className='flex items-center justify-between gap-2 px-0.5'>
        <h2 id='mode-choice-join' className='font-display text-sm font-semibold text-white'>{t('games.choice.join_title')}</h2>
        <span className='inline-flex items-center gap-1.5 text-xs font-medium text-success-text tabular-nums'>
          <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/>
          {plural('games.choice.live_rooms', targets.length)}
        </span>
      </div>
      <ul className={cn('grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-surface-2', (targets.length === 2) && 'sm:grid-cols-2', (targets.length >= 3) && 'sm:grid-cols-2 sm:[&>*:last-child]:col-span-2 lg:grid-cols-3 lg:[&>*:last-child]:col-span-1')}>
        {targets.map((target) => {
          const key = joinTargetKey(target);
          const gameIcon = (target.kind === 'room') ? gameIconOf(target.game) : null;
          const gameTitle = (target.kind === 'room')
            ? t((target.game === 'fishing') ? 'games.choice.fishing_title' : gameInfo(target.game).title)
            : '';
          const what = (target.kind === 'editor') ? t('games.choice.join_editing') : t('games.choice.join_playing', {game: gameTitle});
          const userTrigger = discordUserTrigger(target.member.discord_id ?? '', {stopPropagation: true});
          return (
            <li
              key={key}
              data-target={key}
              data-state={(joining === key) ? 'joining' : 'idle'}
              className='flex items-center gap-2.5 bg-surface px-3 py-2 sm:gap-3 sm:py-2.5'
            >
              {(userTrigger.interactive) ? (
                <button
                  type='button'
                  onClick={userTrigger.onClick}
                  onContextMenu={userTrigger.onContextMenu}
                  aria-label={target.member.username}
                  className='shrink-0 cursor-pointer rounded-full'
                >
                  <MemberAvatar member={target.member} className='size-8 ring-1 ring-line-strong sm:size-9'/>
                </button>
              ) : (
                <MemberAvatar member={target.member} className='size-8 shrink-0 ring-1 ring-line-strong sm:size-9'/>
              )}
              <span className='flex min-w-0 flex-1 flex-col'>
                <span className='flex min-w-0 items-center gap-1'>
                  <span className='truncate text-sm font-semibold text-white'>{target.member.username}</span>
                  <PremiumBadge tier={target.member.premium_tier} variant='mark'/>
                </span>
                <span className='flex items-center gap-1.5 truncate text-xs text-muted'>
                  {(gameIcon) ? (
                    <img src={gameIcon} alt='' width={14} height={14} draggable={false} className='size-3.5 shrink-0 rounded-[22%]'/>
                  ) : (target.kind === 'editor') ? (
                    <Wand2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                  ) : (
                    <Gamepad2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                  )}
                  <span className='truncate'>{what}</span>
                </span>
              </span>
              <button
                type='button'
                onClick={() => join(target)}
                disabled={joining !== null}
                aria-label={t('games.choice.join_label', {name: target.member.username})}
                className='btn btn-primary btn-sm max-sm:min-h-10 shrink-0'
              >
                {(joining === key) ? <Spinner className='size-3.5 border-cta-ink/35 border-t-cta-ink'/> : null}
                {t('games.choice.join')}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}


type VoiceDeckState = 'loading' | 'playing' | 'paused' | 'paused_alone' | 'not_in_voice' | 'idle';

// Prominent voice-channel music strip shown on the Activity home whenever the user is in a voice channel:
// displays live now-playing progress, active effects, stationary Pause/Resume & Skip controls for DJs/admins,
// and a one-tap button directly into the server's Music manager.
function VoiceMusicDeck({ voiceMusic }: {voiceMusic: VoiceMusicProps}) {
  const { t } = useI18n();
  const headingId = useId();
  const { channelName, guildName, crossServer, music, loading, fetchedAt, busyAction, error, editable, onControl, onOpen, onOpenTabletop } = voiceMusic;
  const current = music?.current ?? null;
  const session = music?.session ?? null;
  const isTabletop = session?.mode === 'tabletop';
  const paused = Boolean(session?.paused);
  const pausedAlone = paused && Boolean(session?.paused_alone);

  const [ now, setNow ] = useState(() => Date.now());
  useEffect(() => {
    if (!current || !session || paused) {
      return;
    }
    setNow(Date.now());
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [current, session, paused]);

  const channelLabel = channelName.trim() || t('games.choice.music_channel_fallback');
  const serverPrefix = (crossServer) ? guildName.trim() : '';
  const locationLabel = (serverPrefix) ? `${serverPrefix} · ${channelLabel}` : channelLabel;
  const locationBadgeClass = cn(
    'inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 text-xs font-medium text-fg',
    (serverPrefix) ? 'max-w-56 sm:max-w-72' : 'max-w-44',
  );
  const openLabel = t((editable) ? 'games.choice.music_manage' : 'games.choice.music_view');
  const tabletopButton = (onOpenTabletop) ? (
    <button
      type='button'
      onClick={onOpenTabletop}
      className={cn(
        'btn min-h-10 shrink-0 whitespace-nowrap max-sm:flex-1',
        (isTabletop)
          ? 'border border-brand/45 bg-brand/18 text-brand-text hover:bg-brand/25'
          : 'btn-secondary',
      )}
    >
      <Dices aria-hidden className='size-4'/>
      <span>{t('games.choice.music_tabletop')}</span>
    </button>
  ) : null;

  if (loading && !music) {
    return (
      <section
        aria-labelledby={headingId}
        aria-busy='true'
        data-voice-music='loading'
        className='flex min-h-[5.5rem] flex-col justify-center gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4'
      >
        <h2 id={headingId} className='sr-only'>{t('games.choice.music_title')}</h2>
        <div className='flex min-w-0 flex-1 items-center gap-3'>
          <div className='size-12 shrink-0 rounded-xl border border-board-edge bg-board-well'/>
          <div className='min-w-0 flex-1 space-y-2'>
            <div className='h-4 w-36 rounded bg-surface-2'/>
            <div className='h-3 w-56 max-w-full rounded bg-surface-2'/>
          </div>
        </div>
        <div className='flex shrink-0 flex-wrap items-center gap-2'>
          {tabletopButton}
          <button type='button' onClick={onOpen} className='btn btn-primary min-h-10 shrink-0 whitespace-nowrap max-sm:flex-1'>
            <ListMusic aria-hidden className='size-4'/>
            <span>{openLabel}</span>
            <ArrowRight aria-hidden className='size-4'/>
          </button>
        </div>
      </section>
    );
  }

  if (!current) {
    return (
      <section
        aria-labelledby={headingId}
        data-voice-music={(isTabletop) ? 'tabletop' : 'idle'}
        className='flex min-h-[5.5rem] flex-col gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:p-4'
      >
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex min-w-0 flex-1 items-center gap-3'>
            <div
              aria-hidden
              className={cn(
                'flex size-12 shrink-0 items-center justify-center rounded-xl border border-board-edge bg-board-well shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)]',
                (isTabletop) ? 'text-brand-text' : 'text-success-text',
              )}
            >
              {(isTabletop) ? <Dices className='size-5'/> : <Music className='size-5'/>}
            </div>
            <div className='min-w-0 flex-1'>
              <div className='flex flex-wrap items-center gap-2'>
                <h2 id={headingId} className='font-display text-base font-semibold text-white sm:text-lg'>{t('games.choice.music_title')}</h2>
                <span className={locationBadgeClass} title={locationLabel}>
                  <Volume2 aria-hidden className='size-3.5 shrink-0 text-success-text'/>
                  <span className='truncate'>{locationLabel}</span>
                </span>
                {(isTabletop) ? (
                  <span className='inline-flex items-center gap-1 rounded-full border border-brand/40 bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand-text'>
                    <Dices aria-hidden className='size-3.5 shrink-0'/>
                    <span>{t('games.choice.music_tabletop_badge')}</span>
                  </span>
                ) : null}
              </div>
              <p className='mt-0.5 text-xs leading-relaxed text-muted sm:text-sm'>
                {t((isTabletop) ? 'games.choice.music_tabletop_active_description' : 'games.choice.music_idle_description')}
              </p>
            </div>
          </div>
          <div className='flex shrink-0 flex-wrap items-center gap-2'>
            {tabletopButton}
            <button type='button' onClick={onOpen} className='btn btn-primary min-h-10 shrink-0 whitespace-nowrap max-sm:flex-1'>
              <ListMusic aria-hidden className='size-4'/>
              <span>{openLabel}</span>
              <ArrowRight aria-hidden className='size-4'/>
            </button>
          </div>
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
      </section>
    );
  }

  const state: VoiceDeckState = (!session) ? 'not_in_voice' : (pausedAlone) ? 'paused_alone' : (paused) ? 'paused' : 'playing';
  const statusKey = (state === 'not_in_voice')
    ? 'games.choice.music_not_in_voice'
    : (state === 'paused_alone')
      ? 'games.choice.music_paused_alone'
      : (state === 'paused')
        ? 'games.choice.music_paused'
        : 'games.choice.music_playing';
  const queuedCount = music?.queue.length ?? 0;
  const effects = session?.effects ?? [];
  const shownEffects = effects.slice(0, 2);
  const extraEffects = effects.length - shownEffects.length;
  const { duration, position, ratio, speed } = voiceTrackElapsed(music!, fetchedAt, now);
  const title = formatVoiceTrackTitle(current);
  const busy = busyAction !== null;

  return (
    <section
      aria-labelledby={headingId}
      data-voice-music={(isTabletop) ? 'tabletop' : state}
      className='flex flex-col gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:p-4'
    >
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex min-w-0 flex-1 items-center gap-3'>
          {(current.track?.thumbnail) ? (
            <img
              src={current.track.thumbnail}
              alt=''
              width={56}
              height={56}
              draggable={false}
              className='size-12 shrink-0 rounded-xl border border-board-edge object-cover sm:size-14'
            />
          ) : (
            <div aria-hidden className='flex size-12 shrink-0 items-center justify-center rounded-xl border border-board-edge bg-board-well text-success-text shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)] sm:size-14'>
              <Music className='size-5'/>
            </div>
          )}
          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-1.5'>
              <span className={locationBadgeClass} title={locationLabel}>
                <Volume2 aria-hidden className='size-3.5 shrink-0 text-success-text'/>
                <span className='truncate'>{locationLabel}</span>
              </span>
              {(isTabletop) ? (
                <span className='inline-flex items-center gap-1 rounded-full border border-brand/40 bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand-text'>
                  <Dices aria-hidden className='size-3.5 shrink-0'/>
                  <span>{t('games.choice.music_tabletop_badge')}</span>
                </span>
              ) : (
                <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium', (state === 'playing') ? 'text-success-text' : 'text-muted')}>
                  <span aria-hidden className={cn('size-1.5 shrink-0 rounded-full', (state === 'playing') ? 'bg-success' : 'bg-subtle')}/>
                  <span>{t(statusKey)}</span>
                </span>
              )}
              {(queuedCount > 0) ? (
                <span className='rounded-full bg-deep px-2 py-0.5 font-mono text-[11px] font-medium text-fg tabular-nums'>
                  {t('games.choice.music_up_next', {count: formatNumber(queuedCount)})}
                </span>
              ) : null}
              {shownEffects.map((effect, index) => (
                <span key={`${effect}-${index}`} className='hidden rounded-full border border-brand/40 bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand-text sm:inline-flex'>
                  {musicEffectName(effect)}
                </span>
              ))}
              {(extraEffects > 0) ? (
                <span className='hidden rounded-full border border-brand/40 bg-brand/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-brand-text tabular-nums sm:inline-flex'>
                  {t('games.choice.music_more_effects', {count: extraEffects})}
                </span>
              ) : null}
            </div>
            <h2 id={headingId} className='mt-1 truncate font-display text-base font-semibold text-white sm:text-lg' title={title}>
              {title}
            </h2>
            {(duration > 0) ? (
              <div className='mt-1.5 flex items-center gap-2 text-[11px] text-subtle tabular-nums'>
                <span className='w-9 shrink-0'>{formatClock(position / speed)}</span>
                <div
                  role='progressbar'
                  aria-label={t('games.choice.music_progress')}
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration / speed / 1000)}
                  aria-valuenow={Math.round(position / speed / 1000)}
                  aria-valuetext={`${formatClock(position / speed)} / ${formatClock(duration / speed)}`}
                  className='h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3'
                >
                  <div className={cn('h-full rounded-full', (state === 'playing' && !isTabletop) ? 'bg-success' : 'bg-subtle')} style={{width: `${ratio * 100}%`}}/>
                </div>
                <span className='w-9 shrink-0 text-right'>{formatClock(duration / speed)}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className='flex shrink-0 flex-wrap items-center gap-2'>
          {(editable && session && !isTabletop) ? (
            <>
              <button
                type='button'
                aria-label={t((pausedAlone) ? 'games.choice.music_resume_alone' : (paused) ? 'games.choice.music_resume' : 'games.choice.music_pause')}
                title={t((pausedAlone) ? 'games.choice.music_resume_alone' : (paused) ? 'games.choice.music_resume' : 'games.choice.music_pause')}
                disabled={busy || pausedAlone}
                onClick={() => void onControl((paused) ? 'resume' : 'pause')}
                className='btn btn-secondary size-10 shrink-0 p-0'
              >
                {(busyAction === 'pause' || busyAction === 'resume') ? (
                  <Spinner className='size-4'/>
                ) : (paused) ? (
                  <Play aria-hidden className='size-4'/>
                ) : (
                  <Pause aria-hidden className='size-4'/>
                )}
              </button>
              <button
                type='button'
                aria-label={t('games.choice.music_skip')}
                title={t('games.choice.music_skip')}
                disabled={busy}
                onClick={() => void onControl('skip')}
                className='btn btn-secondary size-10 shrink-0 p-0'
              >
                {(busyAction === 'skip') ? <Spinner className='size-4'/> : <SkipForward aria-hidden className='size-4'/>}
              </button>
            </>
          ) : null}
          {tabletopButton}
          <button type='button' onClick={onOpen} className='btn btn-primary min-h-10 shrink-0 whitespace-nowrap max-sm:flex-1'>
            <ListMusic aria-hidden className='size-4'/>
            <span>{openLabel}</span>
            <ArrowRight aria-hidden className='size-4'/>
          </button>
        </div>
      </div>
      {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
    </section>
  );
}
