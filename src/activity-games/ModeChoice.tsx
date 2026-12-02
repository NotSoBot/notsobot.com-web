import { ArrowRight, DoorOpen, Gamepad2, UserCog, Wand2 } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import notSoLogo from '@/assets/logos/NotSoLogo.svg';
import deepfryPreview from '@/assets/logos/effects/deepfry.webp';
import magikAnimatedPreview from '@/assets/logos/effects/magik-animated.webp';
import magikStaticPreview from '@/assets/logos/effects/magik.webp';
import rgbSplitPreview from '@/assets/logos/effects/rgb-split.webp';
import vaporwavePreview from '@/assets/logos/effects/vaporwave.webp';
import { GuildIcon } from '@/components/ui/GuildIcon';
import { Spinner } from '@/components/ui/Spinner';
import { MemberAvatar, MemberFaces } from '@/editor/components/LobbyPeople';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useI18n } from '@/i18n';
import { useActivityPrefs } from '@/lib/activityPrefs';
import { cn } from '@/lib/utils';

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
import { gameIconOf, MORE_ROOM_GAMES_COUNT, SHOWCASE_GAMES } from './gameIcons';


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


// Activity home screen after sign-in from Discord's app launcher: directs people to edit media or play games,
// elevates live friends in rooms (`Jump in with someone`) and call presence, folds Editor/Game rooms into each mode
// portal, and tucks personal/server settings into a compact utility bar at the bottom.
export function ModeChoice({ room, onEdit, onGame, onRooms, onJoin, first, lobbyCount = 0, onYourSettings, server, notice }: {
  room: ActivityFeed,
  onEdit: () => void,
  onGame: () => void,
  onRooms?: {editor: () => void, games: () => void} | null,
  onJoin?: ((target: JoinTarget) => Promise<void> | void) | null,
  first?: string | null,
  lobbyCount?: number,
  onYourSettings?: (() => void) | null,
  server?: {guild: {id: string, name: string, icon: string | null}, onOpen: () => void} | null,
  notice?: string | null,
}) {
  const { t, plural } = useI18n();
  const presence = useActivityPresence(room);
  const targets = useJoinTargets(room, first ?? null).slice(0, JOIN_TARGETS_SHOWN);
  const prefs = useActivityPrefs();
  const osReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const reducedMotion = prefs.lessMotion || osReducedMotion;
  const [ selectedEffect, setSelectedEffect ] = useState<string>(EFFECT_SAMPLES[0].id);
  const activeEffect = EFFECT_SAMPLES.find((effect) => effect.id === selectedEffect) ?? EFFECT_SAMPLES[0];
  const effectSrc = (reducedMotion && activeEffect.stillSrc) ? activeEffect.stillSrc : activeEffect.src;
  const editHeadingId = useId();
  const gamesHeadingId = useId();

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

      {(onJoin && targets.length > 0) ? <JoinRows targets={targets} onJoin={onJoin}/> : null}

      <main className='grid items-stretch gap-3.5 sm:gap-4 md:grid-cols-2'>
        <article
          aria-labelledby={editHeadingId}
          className='flex flex-col justify-between gap-3 rounded-2xl border border-line-strong bg-surface p-3.5 sm:gap-4 sm:p-5'
        >
          <div className='flex flex-1 flex-col gap-3 sm:gap-4'>
            <div className='flex flex-1 flex-col justify-between gap-2.5 rounded-xl border border-board-edge bg-board-well p-2.5 shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)] sm:min-h-[11rem] sm:gap-3 sm:p-3.5'>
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
              <div role='group' aria-label={t('games.choice.edit_title')} className='flex flex-wrap items-center justify-center gap-1.5 lg:flex-nowrap'>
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
                  <span className='inline-flex items-center gap-1.5 truncate text-muted'>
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
              <button type='button' onClick={onRooms.editor} className='btn btn-secondary min-h-10 shrink-0 whitespace-nowrap'>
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
                  <span className='inline-flex items-center gap-1.5 truncate text-muted'>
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
              <button type='button' onClick={onRooms.games} className='btn btn-secondary min-h-10 shrink-0 whitespace-nowrap'>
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
            <span className='max-w-36 truncate text-xs text-subtle'>· {server.guild.name}</span>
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
          const what = (target.kind === 'editor') ? t('games.choice.join_editing') : t('games.choice.join_playing', {game: t(gameInfo(target.game).title)});
          return (
            <li
              key={key}
              data-target={key}
              data-state={(joining === key) ? 'joining' : 'idle'}
              className='flex items-center gap-2.5 bg-surface px-3 py-2 sm:gap-3 sm:py-2.5'
            >
              <MemberAvatar member={target.member} className='size-8 shrink-0 ring-1 ring-line-strong sm:size-9'/>
              <span className='flex min-w-0 flex-1 flex-col'>
                <span className='truncate text-sm font-semibold text-white'>{target.member.username}</span>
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
