import { Dices, Fish, Flag, LetterText, Music, Settings, Terminal, Wand2 } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

import notSoLogo from '@/assets/logos/NotSoLogo.svg';
import { MemberAvatar } from '@/editor/components/LobbyPeople';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import type { Phase } from './phase';


// When someone tabs out, Discord keeps the Activity running in a small window in the corner (picture in picture), or
// as a tile in a call's grid. The page at that size is a cut-off corner of the full one, so the Activity shows this
// instead: what they're in and the one thing worth glancing at (the edit's preview, the game's round and their score).
// The full page stays mounted underneath (sockets, edits, timers carry on), Discord brings it back when they click in
//
// TODO(set-config): `sdk.commands.setConfig({ use_interactive_pip: true })` (requires `authenticate`) lets pointer
// clicks pass into the PiP iframe instead of expanding back to full view. Keep `false` for Games and Studio so tapping
// PiP returns straight to the round/edit, and consider toggling `true` only if interactive Music/Tabletop Mixer
// transport buttons are added to PiP later.


// the room it's in, for their Discord profile's line (./presence): its name (null for an unnamed one), a password
// room, and one that's theirs alone (Play solo, a solo edit)
export interface PipRoom {
  name: string | null,
  locked: boolean,
  solo: boolean,
}

// someone in the room with them, for the small window's faces: `away` when their game socket's dropped (a dimmed face)
export interface PipPerson {
  user_id: string,
  username: string,
  avatar_url: string | null,
  away?: boolean,
}

export type PipBadge = 'live' | 'paused' | 'browsing';

// what the screen on show says about itself, set by the editor and the game while they're mounted
export type PipStatus =
  | {kind: 'editor', title: string, previewUrl: string | null, previewIsVideo: boolean, people: number, faces: Array<PipPerson>, watching: boolean, room: PipRoom}
  // `letters`: a Letter Trail room (its icon, rounds rather than flags)
  | {kind: 'game', title: string, phase: 'lobby' | 'round' | 'reveal' | 'finished', round: {number: number, total: number} | null, score: number | null, rank: number | null, players: number, faces: Array<PipPerson>, watching: boolean, flagUrl: string | null, letters?: boolean, room: PipRoom}
  | {
    kind: 'music',
    view: 'queue' | 'tabletop' | 'library',
    mode: 'music' | 'tabletop',
    title: string | null,
    artist: string | null,
    thumbnail: string | null,
    paused: boolean,
    timestamps?: {start: number, end?: number},
  }
  | null;


let current: PipStatus = null;
const listeners = new Set<() => void>();

export function setPipStatus(status: PipStatus): void {
  current = status;
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePipStatus(): PipStatus {
  return useSyncExternalStore(subscribe, () => current);
}

// a screen's status while it's mounted, cleared when it goes
export function usePublishPipStatus(status: PipStatus): void {
  const key = JSON.stringify(status);
  useEffect(() => {
    setPipStatus(status);
  }, [key]);
  useEffect(() => () => setPipStatus(null), []);
}


// discord's layout modes (the sdk's LayoutModeTypeObject): 1 the corner window, 2 a call grid's tile
const LAYOUT_PIP = 1;
const LAYOUT_GRID = 2;
// a window this small is the corner one even without the sdk's word (a platform that doesn't send it)
const SMALL_WIDTH = 420;
const SMALL_HEIGHT = 300;

export type LayoutSubscriber = (listener: (layoutMode: number) => void) => (() => void) | null;


// whether the Activity is shown small: Discord's layout mode when it sends one, the window's size otherwise.
// Also locks root document scrolling (`data-pip`) while compact so underlying screens never paint a scrollbar over PipView
export function useCompactLayout(subscribeLayout: LayoutSubscriber | null): boolean {
  const [ layoutMode, setLayoutMode ] = useState<number | null>(null);
  const [ small, setSmall ] = useState(() => isSmallWindow());
  useEffect(() => {
    const onResize = () => setSmall(isSmallWindow());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  useEffect(() => {
    if (!subscribeLayout) {
      return;
    }
    return subscribeLayout(setLayoutMode) ?? undefined;
  }, [subscribeLayout]);
  const compact = (layoutMode === LAYOUT_PIP || layoutMode === LAYOUT_GRID) || (layoutMode !== 0 && small);
  const scrollYRef = useRef(0);
  useEffect(() => {
    if (!compact) {
      return;
    }
    scrollYRef.current = window.scrollY;
    const root = document.documentElement;
    root.dataset.pip = 'true';
    return () => {
      delete root.dataset.pip;
      if (scrollYRef.current > 0) {
        try {
          window.scrollTo(0, scrollYRef.current);
        } catch {
          // non-scrolling test environments
        }
      }
    };
  }, [compact]);
  return compact;
}

function isSmallWindow(): boolean {
  return window.innerWidth <= SMALL_WIDTH && window.innerHeight <= SMALL_HEIGHT;
}


export function PipView({
  phase,
  contained = false,
  statusOverride,
}: {
  phase?: Phase,
  contained?: boolean,
  statusOverride?: PipStatus,
} = {}) {
  const { t, plural } = useI18n();
  const storeStatus = usePipStatus();
  const status = (statusOverride !== undefined) ? statusOverride : storeStatus;
  const shellClass = cn(
    'pip-shell flex flex-col overflow-hidden bg-deep text-fg select-none',
    (contained) ? 'relative size-full' : 'fixed inset-0 z-[150]',
  );

  if (status?.kind === 'editor') {
    const detailText = (status.watching) ? t('editor.pip.watching') : t('editor.pip.editing');
    const peopleCount = (!status.room.solo && status.people > 1) ? status.people : 0;
    return (
      <div data-pip-view='' data-state='editor' className={shellClass} aria-live='polite'>
        <div className='pip-landscape-only relative size-full'>
          {(status.previewUrl) ? (
            (status.previewIsVideo) ? (
              <video src={status.previewUrl} autoPlay loop muted playsInline className='absolute inset-0 size-full object-contain'/>
            ) : (
              <img src={status.previewUrl} alt='' className='absolute inset-0 size-full object-contain'/>
            )
          ) : (
            <div className='absolute inset-0 flex items-center justify-center bg-bg'>
              <Wand2 aria-hidden className='size-10 text-brand-text/60'/>
            </div>
          )}
          <PipBadgePill tone='brand' label={detailText}/>
          {(peopleCount > 0) ? <PipFaces faces={status.faces} count={peopleCount}/> : null}
          <PipBar
            icon={<Wand2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>}
            title={status.title}
            detail={[detailText]}
          />
        </div>
        <PipPortraitCard
          icon={<Wand2 aria-hidden className='size-7 text-brand-text'/>}
          badge={<PipBadgePill inline tone='brand' label={detailText}/>}
          title={status.title}
          subtitle={detailText}
          count={peopleCount}
        />
      </div>
    );
  }

  if (status?.kind === 'game') {
    const roundLine = (status.phase === 'lobby') ? t('editor.pip.game_lobby')
      : (status.phase === 'finished') ? t('editor.pip.game_over')
      : (status.round) ? t((status.letters) ? 'editor.pip.game_round_letters' : 'editor.pip.game_round', {number: status.round.number, total: status.round.total}) : null;
    const detailParts = [
      roundLine,
      (status.watching) ? t('editor.pip.watching')
        : (status.score !== null) ? plural('editor.pip.points', status.score) : null,
      (status.rank !== null && !status.watching && status.phase !== 'lobby' && (status.score ?? 0) > 0) ? t('editor.pip.rank', {rank: status.rank, total: status.players}) : null,
    ].filter((part): part is string => Boolean(part));
    const badgeLabel = (status.watching) ? t('editor.pip.watching') : (status.phase === 'finished') ? t('editor.pip.game_over') : t('editor.pip.live');
    const peopleCount = (!status.room.solo && status.players > 1) ? status.players : 0;
    return (
      <div data-pip-view='' data-state='game' className={shellClass} aria-live='polite'>
        <div className='pip-landscape-only relative size-full bg-bg'>
          {(status.flagUrl && (status.phase === 'round' || status.phase === 'reveal')) ? (
            <img src={status.flagUrl} alt='' className='absolute inset-0 m-auto max-h-[68%] max-w-[82%] object-contain drop-shadow'/>
          ) : (
            <div className='absolute inset-0 flex items-center justify-center'>
              {(status.letters) ? <LetterText aria-hidden className='size-10 text-brand-text/60'/> : <Flag aria-hidden className='size-10 text-success-text/60'/>}
            </div>
          )}
          <PipBadgePill tone={(status.watching) ? 'neutral' : 'success'} label={badgeLabel}/>
          {(peopleCount > 0) ? <PipFaces faces={status.faces} count={peopleCount}/> : null}
          <PipBar
            icon={(status.letters) ? <LetterText aria-hidden className='size-3.5 shrink-0 text-brand-text'/> : <Flag aria-hidden className='size-3.5 shrink-0 text-success-text'/>}
            title={status.title}
            detail={detailParts}
          />
        </div>
        <PipPortraitCard
          icon={(status.letters) ? <LetterText aria-hidden className='size-7 text-brand-text'/> : <Flag aria-hidden className='size-7 text-success-text'/>}
          badge={<PipBadgePill inline tone={(status.watching) ? 'neutral' : 'success'} label={badgeLabel}/>}
          title={status.title}
          subtitle={detailParts[0] ?? t('editor.pip.idle')}
          count={peopleCount}
        />
      </div>
    );
  }

  if (status?.kind === 'music') {
    const title = status.title || t((status.mode === 'tabletop') ? 'editor.presence.tabletop_mixer' : 'editor.presence.music_player');
    const detail = (status.mode === 'tabletop')
      ? [status.title ? t('editor.presence.tabletop_mixer') : t('editor.presence.tabletop_mixing')]
      : [status.artist, (status.paused && status.title) ? t('editor.presence.paused') : ((!status.title) ? t('editor.presence.music_idle') : null)];
    const shown = detail.filter((part): part is string => Boolean(part));
    const badgeLabel = (status.paused && status.title) ? t('editor.pip.paused') : t('editor.pip.live');
    return (
      <div data-pip-view='' data-state='music' className={shellClass} aria-live='polite'>
        <div className='pip-landscape-only relative size-full bg-bg'>
          {(status.thumbnail && status.mode !== 'tabletop') ? (
            <img src={status.thumbnail} alt='' className='absolute inset-0 size-full object-cover opacity-80'/>
          ) : (
            <div className='absolute inset-0 flex items-center justify-center'>
              {(status.mode === 'tabletop') ? <Dices aria-hidden className='size-10 text-brand-text/60'/> : <Music aria-hidden className='size-10 text-success-text/60'/>}
            </div>
          )}
          <PipBadgePill tone={(status.paused) ? 'warning' : 'success'} label={badgeLabel}/>
          <PipBar
            icon={(status.mode === 'tabletop') ? <Dices aria-hidden className='size-3.5 shrink-0 text-brand-text'/> : <Music aria-hidden className='size-3.5 shrink-0 text-success-text'/>}
            title={title}
            detail={shown}
          />
        </div>
        <PipPortraitCard
          icon={(status.mode === 'tabletop') ? <Dices aria-hidden className='size-7 text-brand-text'/> : <Music aria-hidden className='size-7 text-success-text'/>}
          badge={<PipBadgePill inline tone={(status.paused) ? 'warning' : 'success'} label={badgeLabel}/>}
          title={title}
          subtitle={shown.join(' • ') || t('editor.pip.idle')}
          count={0}
        />
      </div>
    );
  }

  // Screen-aware fallback when no editor/music status is active
  const fallback = fallbackForPhase(phase, t);
  return (
    <div data-pip-view='' data-state={fallback.state} className={shellClass} aria-live='polite'>
      <div className='flex flex-1 flex-col items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_50%_35%,rgb(163_133_70_/_0.14),transparent_70%)] p-3 text-center'>
        {fallback.visual}
        <span className='max-w-full truncate text-sm font-semibold text-white'>{fallback.title}</span>
        <span className='max-w-full truncate text-xs text-muted'>{fallback.subtitle}</span>
      </div>
    </div>
  );
}


function fallbackForPhase(phase: Phase | undefined, t: ReturnType<typeof useI18n>['t']): {
  state: string,
  visual: ReactNode,
  title: string,
  subtitle: string,
} {
  switch (phase?.kind) {
    case 'studio_frame':
      // the studio half shows its own small view over its frame; this is only ever up for a moment before it does
      return {
        state: 'hub',
        visual: <Wand2 aria-hidden className='size-9 text-brand-text'/>,
        title: t('editor.title'),
        subtitle: t('editor.pip.idle'),
      };
    case 'server_settings':
      return {
        state: 'hub',
        visual: <Settings aria-hidden className='size-9 text-brand-text'/>,
        title: t('editor.presence.settings'),
        subtitle: t('editor.presence.server_settings'),
      };
    case 'user_settings':
      return {
        state: 'hub',
        visual: <Settings aria-hidden className='size-9 text-brand-text'/>,
        title: t('editor.presence.settings'),
        subtitle: t('editor.presence.personal_settings'),
      };
    case 'games_frame':
      return {
        state: 'hub',
        visual: <Terminal aria-hidden className='size-9 text-brand-text'/>,
        title: t('editor.presence.games'),
        subtitle: t('editor.pip.idle'),
      };
    case 'fish_frame':
      return {
        state: 'hub',
        visual: <Fish aria-hidden className='size-9 text-brand-text'/>,
        title: t('games.choice.fishing_title'),
        subtitle: t('editor.pip.idle'),
      };
    default:
      return {
        state: 'idle',
        visual: <img src={notSoLogo} alt='' className='size-10'/>,
        title: 'NotSoBot',
        subtitle: t('editor.pip.idle'),
      };
  }
}


function PipBadgePill({ tone, label, inline = false }: {
  tone: 'brand' | 'success' | 'warning' | 'neutral',
  label: string,
  inline?: boolean,
}) {
  const colors = (tone === 'success') ? 'border-success/40 bg-success/20 text-success-text'
    : (tone === 'warning') ? 'border-warning/40 bg-warning/20 text-warning-text'
    : (tone === 'brand') ? 'border-brand/40 bg-brand/20 text-brand-text'
    : 'border-white/15 bg-black/65 text-white/90';
  return (
    <span className={cn(
      'inline-flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide backdrop-blur-sm',
      colors,
      !inline && 'absolute top-1.5 left-1.5 z-10',
    )}>
      <span className='truncate'>{label}</span>
    </span>
  );
}


function PipPortraitCard({ icon, badge, title, subtitle, count }: {
  icon: ReactNode,
  badge: ReactNode,
  title: string,
  subtitle: string,
  count: number,
}) {
  const { plural } = useI18n();
  return (
    <div className='pip-portrait-only relative flex-1 flex-col items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_50%_30%,rgb(255_255_255_/_0.05),transparent_70%)] px-2 py-2.5 text-center'>
      <div className='flex size-11 items-center justify-center rounded-xl border border-white/10 bg-surface shadow-sm'>
        {icon}
      </div>
      <div className='flex max-w-full flex-wrap items-center justify-center gap-1'>
        {badge}
        {(count > 0) ? (
          <span className='rounded-full border border-white/15 bg-black/65 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums'>
            {count}
            <span className='sr-only'> {plural('editor.pip.people', count)}</span>
          </span>
        ) : null}
      </div>
      <span className='line-clamp-2 max-w-full text-xs leading-tight font-semibold text-white'>{title}</span>
      <span className='max-w-full truncate text-[11px] text-white/75'>{subtitle}</span>
    </div>
  );
}


// how many faces the small window's corner shows; the number beside them is everyone
const PIP_FACES = 4;

// who's in the room with them, in the top corner: the first few faces overlapping, then how many there are in all
function PipFaces({ faces, count }: {faces: Array<PipPerson>, count: number}) {
  const { plural } = useI18n();
  const label = plural('editor.pip.people', count);
  return (
    <div title={label} className='absolute top-1.5 right-1.5 z-10 flex items-center gap-1.5 rounded-full bg-black/70 py-0.5 pr-2 pl-0.5 backdrop-blur-sm'>
      <span className='flex -space-x-1.5'>
        {faces.slice(0, PIP_FACES).map((person) => (
          <MemberAvatar key={person.user_id} member={person} className={cn('size-5 border-2 border-black/80', person.away && 'opacity-40 grayscale')}/>
        ))}
      </span>
      <span aria-hidden className='text-xs font-semibold text-white tabular-nums'>{count}</span>
      <span className='sr-only'>{label}</span>
    </div>
  );
}


function PipBar({ icon, title, detail }: {icon: ReactNode, title: string, detail: Array<string | null>}) {
  const shown = detail.filter((part): part is string => Boolean(part));
  return (
    <div className='absolute inset-x-0 bottom-0 z-10 flex flex-col gap-0.5 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-2.5 pt-7 pb-2'>
      <span className='flex min-w-0 items-center gap-1.5 text-sm font-semibold text-white'>
        {icon}<span className='truncate'>{title}</span>
      </span>
      {(shown.length) ? (
        <span className='truncate text-xs text-white/80'>
          {shown.join(' • ')}
        </span>
      ) : null}
    </div>
  );
}
