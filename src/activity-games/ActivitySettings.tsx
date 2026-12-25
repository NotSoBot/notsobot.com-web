import { Check, ChevronDown, Gamepad2, LayoutGrid, RotateCcw, Settings, SlidersHorizontal, Volume2 } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ComponentType, type KeyboardEvent, type ReactNode, type RefObject } from 'react';

import { currentShell, type ProfileStatus, type ProfileStatusAsk } from '@/activity/shell';
import { GuideInline } from '@/components/guides/GuideBlocks';
import { forgetOpenedGuides } from '@/components/guides/GuideSheet';
import { Modal } from '@/components/ui/Modal';
import { Segmented } from '@/components/ui/Segmented';
import { Toggle } from '@/components/ui/form';
import { useActivityLanguage } from '@/editor/activityLanguage';
import { LANGUAGE_NAMES, useI18n } from '@/i18n';
import {
  CONNECTION_PING_THRESHOLD_MAX,
  CONNECTION_PING_THRESHOLD_MIN,
  CONNECTION_PING_THRESHOLD_STEP,
  setActivityPrefs,
  useActivityPrefs,
  type ActivityPrefs,
  type BowlingRollPref,
  type ConnectionStatsPref,
  type CornholeThrowPref,
  type CupTossThrowPref,
  type DartsThrowPref,
  type LobbyRulesPref,
  type PoolShotPref,
  type StarClusterBallRollPref,
} from '@/lib/activityPrefs';
import { useMountedRef } from '@/lib/uiMachine';
import { cn } from '@/lib/utils';

import { forgetPlayedGames } from './howTo';


// The Activity's settings: a tabbed sheet from a gear on the start screen, Games tab, site header, or room menu,
// saved per viewer on this device (src/lib/activityPrefs.ts). The language isn't picked here: it follows the bot's
// (your NotSoBot setting, your Discord app, the server's setting, the server's Discord language), and the sheet says
// which one it came from and how to change it.
// The Discord profile switch is the shell's (src/activity/shell.ts `profileStatus`, saved on their NotSoBot account):
// both halves' sheets show the same one.

export type SettingsTabId = 'general' | 'sound' | 'games' | 'controller';
export type SettingsGameGroupId = 'backgammon' | 'cards' | 'cup_toss' | 'pool' | 'darts' | 'star_cluster_ball' | 'bowling' | 'cornhole';

const SETTINGS_GAME_BY_SLUG: Readonly<Record<string, SettingsGameGroupId>> = {
  backgammon: 'backgammon',
  cards: 'cards',
  durak: 'cards',
  wild_eights: 'cards',
  'crazy-eights': 'cards',
  poker: 'cards',
  blackjack: 'cards',
  cup_toss: 'cup_toss',
  'cup-toss': 'cup_toss',
  pool: 'pool',
  darts: 'darts',
  star_cluster_ball: 'star_cluster_ball',
  'star-cluster-ball': 'star_cluster_ball',
  bowling: 'bowling',
  cornhole: 'cornhole',
};

/** Map a room game id or URL slug to its per-game settings group, or null when the game has none. */
export function settingsGroupForGame(game?: string | null): SettingsGameGroupId | null {
  if (!game) {
    return null;
  }
  return SETTINGS_GAME_BY_SLUG[game.toLowerCase()] ?? null;
}

/** Infer an active settings game group from `/games/<slug>` or `/guides/<slug>` paths (optional locale prefix). */
export function inferSettingsGameFromPathname(pathname: string): SettingsGameGroupId | null {
  const match = pathname.match(/(?:^|\/)(?:games|guides)\/([^/?#]+)/i);
  return (match) ? settingsGroupForGame(match[1]) : null;
}

// a gear that opens the sheet
export function SettingsButton({ className, activeGame }: {className?: string, activeGame?: string | null}) {
  const { t } = useI18n();
  const [ open, setOpen ] = useState(false);
  return (
    <>
      <button
        type='button'
        aria-label={t('games.settings.open')}
        title={t('games.settings.open')}
        aria-haspopup='dialog'
        onClick={() => setOpen(true)}
        className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-fg', className)}
      >
        <Settings aria-hidden className='size-5'/>
      </button>
      {(open) ? <ActivitySettings activeGame={activeGame} onClose={() => setOpen(false)}/> : null}
    </>
  );
}


const LANGUAGE_SOURCES = {
  setting: 'games.settings.language_setting',
  discord: 'games.settings.language_discord',
  server_setting: 'games.settings.language_server_setting',
  server_discord: 'games.settings.language_server_discord',
  default: 'games.settings.language_default',
} as const;

// The game host provides controller remapping. The Activity shell uses the same sheet without that panel.
const controllerPanels = import.meta.glob<ComponentType<{titleId: string}>>('./ControllerSettings.tsx', {
  eager: true,
  import: 'ControllerTab',
});
const ControllerTab = controllerPanels['./ControllerSettings.tsx'];
const hasController = Boolean(ControllerTab);

const TAB_ORDER: ReadonlyArray<{id: SettingsTabId, icon: typeof SlidersHorizontal, labelKey: string}> = [
  {id: 'general', icon: SlidersHorizontal, labelKey: 'games.settings.tab_general'},
  {id: 'sound', icon: Volume2, labelKey: 'games.settings.tab_sound'},
  {id: 'games', icon: hasController ? LayoutGrid : Gamepad2, labelKey: 'games.settings.tab_games'},
  ...(hasController ? [{id: 'controller' as const, icon: Gamepad2, labelKey: 'games.settings.tab_controller'}] : []),
];

const BASE_GAME_ORDER: ReadonlyArray<SettingsGameGroupId> = [
  'cards',
  'cup_toss',
  'pool',
  'darts',
  'star_cluster_ball',
  'bowling',
  'cornhole',
];


export function ActivitySettings({
  onClose,
  activeGame,
  initialFocus = null,
  initialTab,
}: {
  onClose: () => void,
  activeGame?: string | null,
  initialFocus?: 'connection' | null,
  initialTab?: SettingsTabId,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const prefs = useActivityPrefs();
  const { language, source } = useActivityLanguage();
  // "Show tips again" says it worked until something else changes
  const [ reset, setReset ] = useState(false);
  // the shell's, inside Discord only
  const [ shell ] = useState(() => currentShell());
  const profileStatus = shell?.profileStatus ?? null;

  const activeGroup = useMemo(
    () => settingsGroupForGame(activeGame) ?? ((typeof window !== 'undefined') ? inferSettingsGameFromPathname(window.location.pathname) : null),
    [activeGame],
  );
  const resolvedInitialTab: SettingsTabId = initialTab
    ?? ((initialFocus === 'connection') ? 'general' : (activeGroup) ? 'games' : 'general');

  const [ tab, setTab ] = useState<SettingsTabId>(resolvedInitialTab);
  const [ expandedGames, setExpandedGames ] = useState<ReadonlySet<SettingsGameGroupId>>(
    () => (activeGroup) ? new Set([activeGroup]) : new Set(),
  );
  const [ connectionHighlight, setConnectionHighlight ] = useState(initialFocus === 'connection');

  const bodyRef = useRef<HTMLDivElement>(null);
  const connectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Partial<Record<SettingsTabId, HTMLButtonElement | null>>>({});
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      if (initialFocus === 'connection') {
        connectionRef.current?.scrollIntoView?.({block: 'nearest'});
      }
      return;
    }
    bodyRef.current?.scrollTo?.({top: 0});
  }, [tab, initialFocus]);

  const updatePrefs = (changes: Partial<ActivityPrefs>) => {
    setReset(false);
    setActivityPrefs(changes);
  };

  const toggleGameGroup = (id: SettingsGameGroupId) => {
    setExpandedGames((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TAB_ORDER.findIndex((item) => item.id === tab);
    if (currentIndex === -1) {
      return;
    }
    let nextIndex = -1;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % TAB_ORDER.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TAB_ORDER.length - 1;
    }
    if (nextIndex === -1) {
      return;
    }
    event.preventDefault();
    const nextTab = TAB_ORDER[nextIndex].id;
    setTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <Modal
      contained={hasController}
      anchor={hasController ? 'center' : 'top'}
      labelledBy={titleId}
      onClose={onClose}
      className={hasController
        ? 'h-[min(calc(100dvh-3rem),54rem)] !max-h-none max-w-lg sm:h-[min(calc(100dvh-4rem),56rem)]'
        : 'flex h-[min(36rem,calc(100dvh-4.5rem))] max-w-lg flex-col overflow-hidden sm:h-[min(35rem,calc(100dvh-7rem))]'}
    >
      <div className='shrink-0 border-b border-line px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5'>
        <header className='flex flex-col gap-0.5 pr-10'>
          <h2 id={titleId} className='font-display text-lg font-semibold text-white sm:text-xl'>
            {t('games.settings.title')}
          </h2>
          <p className='text-xs text-muted sm:text-sm'>{t('games.settings.description')}</p>
        </header>

        <div
          role='tablist'
          aria-label={t('games.settings.tabs_label')}
          onKeyDown={onTabKeyDown}
          className={cn('mt-3 grid gap-1 rounded-xl border border-line bg-deep p-1', hasController ? 'grid-cols-2' : 'grid-cols-3')}
        >
          {TAB_ORDER.map((item) => {
            const Icon = item.icon;
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[item.id] = node;
                }}
                id={`${titleId}-tab-${item.id}`}
                type='button'
                role='tab'
                aria-selected={selected}
                aria-controls={`${titleId}-panel-${item.id}`}
                tabIndex={(selected) ? 0 : -1}
                onClick={() => setTab(item.id)}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-center text-xs whitespace-nowrap transition-colors sm:px-3 sm:text-sm',
                  (selected) ? 'bg-surface-3 font-semibold text-white' : 'font-medium text-muted hover:text-fg',
                )}
              >
                <Icon aria-hidden className='hidden size-4 shrink-0 sm:block'/>
                <span className='truncate'>{t(item.labelKey as never)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={bodyRef}
        id={`${titleId}-panel-${tab}`}
        role='tabpanel'
        aria-labelledby={`${titleId}-tab-${tab}`}
        tabIndex={0}
        className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 focus-visible:outline-none sm:px-6 sm:py-5'
      >
        {(tab === 'general') ? (
          <GeneralTab
            titleId={titleId}
            prefs={prefs}
            updatePrefs={updatePrefs}
            reset={reset}
            onResetTips={() => {
              forgetOpenedGuides();
              forgetPlayedGames();
              setReset(true);
            }}
            shellLanguage={(shell) ? {name: LANGUAGE_NAMES[language], sourceKey: LANGUAGE_SOURCES[source]} : null}
            profileStatus={profileStatus}
            connectionRef={connectionRef}
            connectionHighlight={connectionHighlight}
            onConnectionInteract={() => setConnectionHighlight(false)}
          />
        ) : (tab === 'sound') ? (
          <SoundAndFeelTab
            titleId={titleId}
            prefs={prefs}
            updatePrefs={updatePrefs}
          />
        ) : (tab === 'controller' && hasController) ? (
          <ControllerTab titleId={titleId}/>
        ) : (
          <GamesTabPanel
            titleId={titleId}
            prefs={prefs}
            updatePrefs={updatePrefs}
            activeGroup={activeGroup}
            expandedGames={expandedGames}
            onToggleGroup={toggleGameGroup}
          />
        )}
      </div>
    </Modal>
  );
}


function GeneralTab({
  titleId,
  prefs,
  updatePrefs,
  reset,
  onResetTips,
  shellLanguage,
  profileStatus,
  connectionRef,
  connectionHighlight,
  onConnectionInteract,
}: {
  titleId: string,
  prefs: ActivityPrefs,
  updatePrefs: (changes: Partial<ActivityPrefs>) => void,
  reset: boolean,
  onResetTips: () => void,
  shellLanguage: {name: string, sourceKey: (typeof LANGUAGE_SOURCES)[keyof typeof LANGUAGE_SOURCES]} | null,
  profileStatus: ProfileStatus | null,
  connectionRef: RefObject<HTMLElement | null>,
  connectionHighlight: boolean,
  onConnectionInteract: () => void,
}) {
  const { t } = useI18n();
  const rulesOptions: Array<{value: LobbyRulesPref, label: string}> = [
    {value: 'until_played', label: t('games.settings.rules_until_played')},
    {value: 'always', label: t('games.settings.rules_always')},
    {value: 'never', label: t('games.settings.rules_never')},
  ];
  const connectionOptions: Array<{value: ConnectionStatsPref, label: string}> = [
    {value: 'high', label: t('games.settings.connection_high')},
    {value: 'always', label: t('games.settings.connection_always')},
    {value: 'off', label: t('games.settings.connection_off')},
  ];

  return (
    <div className='flex flex-col gap-3.5'>
      <section aria-labelledby={`${titleId}-guides`} className='flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-4'>
        <h3 id={`${titleId}-guides`} className='section-label'>{t('games.settings.guides')}</h3>
        <div className='flex flex-col items-start gap-2'>
          {/* Segmented's label is for screen readers only */}
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.rules')}</span>
          <Segmented
            label={t('games.settings.rules')}
            value={prefs.lobbyRules}
            options={rulesOptions}
            onChange={(value) => updatePrefs({lobbyRules: value as LobbyRulesPref})}
          />
          <p className='text-xs leading-relaxed text-subtle'>{t(`games.settings.rules_${prefs.lobbyRules}_hint`)}</p>
        </div>
        <div className='border-t border-line pt-3'>
          <Toggle
            checked={prefs.guideDots}
            onChange={(guideDots) => updatePrefs({guideDots})}
            label={t('games.settings.dots')}
            description={t('games.settings.dots_hint')}
          />
        </div>
        <div className='flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3'>
          <button
            type='button'
            className='btn btn-secondary btn-sm min-h-9'
            onClick={onResetTips}
          >
            <RotateCcw aria-hidden className='size-4'/>{t('games.settings.reset')}
          </button>
          <span role='status' className='inline-flex min-h-5 items-center gap-1.5 text-xs text-success-text'>
            {(reset) ? <><Check aria-hidden className='size-3.5 shrink-0'/><span>{t('games.settings.reset_done')}</span></> : null}
          </span>
        </div>
      </section>

      <section aria-labelledby={`${titleId}-social`} className='flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-4'>
        <h3 id={`${titleId}-social`} className='section-label'>{t('games.settings.room_social')}</h3>
        <Toggle checked={prefs.showChat} onChange={(showChat) => updatePrefs({showChat})} label={t('games.settings.show_chat')}/>
        <Toggle checked={prefs.chatPreviews} disabled={!prefs.showChat} onChange={(chatPreviews) => updatePrefs({chatPreviews})} label={t('games.settings.chat_previews')}/>
        <Toggle checked={prefs.showReactions} onChange={(showReactions) => updatePrefs({showReactions})} label={t('games.settings.show_reactions')}/>
        <Toggle checked={prefs.reactionSounds} disabled={!prefs.showReactions || !prefs.sound} onChange={(reactionSounds) => updatePrefs({reactionSounds})} label={t('games.settings.reaction_sounds')}/>
      </section>

      <section
        ref={connectionRef}
        aria-labelledby={`${titleId}-connection`}
        data-focused={(connectionHighlight) ? 'true' : undefined}
        className={cn(
          'flex flex-col gap-3 rounded-xl border bg-surface p-4 transition-colors',
          (connectionHighlight) ? 'border-brand-text/60' : 'border-line',
        )}
      >
        <h3 id={`${titleId}-connection`} className='section-label'>{t('games.settings.connection')}</h3>
        <div className='flex flex-col gap-2'>
          <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-2'>
            <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.connection_stats')}</span>
            <Segmented
              label={t('games.settings.connection_stats')}
              value={prefs.connectionStats}
              options={connectionOptions}
              onChange={(value) => {
                onConnectionInteract();
                updatePrefs({connectionStats: value as ConnectionStatsPref});
              }}
            />
          </div>
          <p className='text-xs leading-relaxed text-subtle'>
            {t(`games.settings.connection_${prefs.connectionStats}_hint`, {ms: prefs.connectionPingThreshold})}
          </p>
        </div>
        {(prefs.connectionStats === 'high') ? (
          <div className='border-t border-line pt-3'>
            <RangeRow
              id={`${titleId}-connection-threshold`}
              label={t('games.settings.connection_threshold')}
              valueText={t('games.settings.connection_threshold_value', {ms: prefs.connectionPingThreshold})}
              valueMinWidth='min-w-[4rem]'
              min={CONNECTION_PING_THRESHOLD_MIN}
              max={CONNECTION_PING_THRESHOLD_MAX}
              step={CONNECTION_PING_THRESHOLD_STEP}
              value={prefs.connectionPingThreshold}
              onChange={(connectionPingThreshold) => {
                onConnectionInteract();
                updatePrefs({connectionPingThreshold});
              }}
              hint={t('games.settings.connection_threshold_hint')}
            />
          </div>
        ) : null}
      </section>

      {(shellLanguage) ? (
        <section aria-labelledby={`${titleId}-language`} className='flex flex-col gap-2 rounded-xl border border-line bg-surface p-4'>
          <h3 id={`${titleId}-language`} className='section-label'>{t('games.settings.language')}</h3>
          <div className='flex flex-col gap-1'>
            <span className='text-sm font-semibold text-white'>{shellLanguage.name}</span>
            <p className='text-xs leading-relaxed text-subtle'><GuideInline text={t(shellLanguage.sourceKey)}/></p>
          </div>
        </section>
      ) : null}

      {(profileStatus) ? <ProfileStatusSection status={profileStatus} labelId={`${titleId}-profile`}/> : null}
    </div>
  );
}


function SoundAndFeelTab({
  titleId,
  prefs,
  updatePrefs,
}: {
  titleId: string,
  prefs: ActivityPrefs,
  updatePrefs: (changes: Partial<ActivityPrefs>) => void,
}) {
  const { t } = useI18n();
  return (
    <div className='flex flex-col gap-3.5'>
      <section aria-labelledby={`${titleId}-sound`} className='flex flex-col gap-3 rounded-xl border border-line bg-surface p-4'>
        <h3 id={`${titleId}-sound`} className='section-label'>{t('games.settings.sound')}</h3>
        <Toggle
          checked={prefs.sound}
          onChange={(sound) => updatePrefs({sound})}
          label={t('games.settings.game_sounds')}
          description={t('games.settings.game_sounds_hint')}
        />
        {/* every game's level, Retro's emulator too (src/lib/activityPrefs.ts `volume`); a change plays a card at it */}
        {(prefs.sound) ? (
          <div className='pt-1'>
            <RangeRow
              id={`${titleId}-volume`}
              label={t('games.settings.volume')}
              valueText={`${prefs.volume}%`}
              min={0}
              max={100}
              step={5}
              value={prefs.volume}
              onChange={(volume) => updatePrefs({volume})}
              hint={t('games.settings.volume_hint')}
            />
          </div>
        ) : null}
        {/* Bingo's spoken ball calls (src/lib/activityPrefs.ts `voice`): only heard with Game sounds on */}
        {(prefs.sound) ? (
          <Toggle
            checked={prefs.voice}
            onChange={(voice) => updatePrefs({voice})}
            label={t('games.settings.voice')}
            description={t('games.settings.voice_hint')}
          />
        ) : null}
        <div className='border-t border-line pt-3'>
          <Toggle
            checked={prefs.music}
            onChange={(music) => updatePrefs({music})}
            label={t('games.settings.music')}
            description={t('games.settings.music_hint')}
          />
        </div>
        {(prefs.music) ? (
          <div className='pt-1'>
            <RangeRow
              id={`${titleId}-music-volume`}
              label={t('games.settings.music_volume')}
              valueText={`${prefs.musicVolume}%`}
              min={0}
              max={100}
              step={5}
              value={prefs.musicVolume}
              onChange={(musicVolume) => updatePrefs({musicVolume})}
              hint={t('games.settings.music_volume_hint')}
            />
          </div>
        ) : null}
      </section>

      <section aria-labelledby={`${titleId}-feel`} className='flex flex-col gap-3 rounded-xl border border-line bg-surface p-4'>
        <h3 id={`${titleId}-feel`} className='section-label'>{t('games.settings.feel')}</h3>
        <Toggle
          checked={prefs.vibration}
          onChange={(vibration) => {
            updatePrefs({vibration});
            try {
              if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                navigator.vibrate(vibration ? 12 : 0);
              }
            } catch {
              // ignore host/browser refusals
            }
          }}
          label={t('games.settings.game_vibration')}
          description={t('games.settings.game_vibration_hint')}
        />
        <div className='border-t border-line pt-3'>
          <Toggle
            checked={prefs.lessMotion}
            onChange={(lessMotion) => updatePrefs({lessMotion})}
            label={t('games.settings.less_motion')}
            description={t('games.settings.less_motion_hint')}
          />
        </div>
      </section>
    </div>
  );
}


function RangeRow({
  id,
  label,
  valueText,
  valueMinWidth = 'min-w-[3.25rem]',
  min,
  max,
  step,
  value,
  onChange,
  hint,
}: {
  id: string,
  label: string,
  valueText: string,
  valueMinWidth?: string,
  min: number,
  max: number,
  step: number,
  value: number,
  onChange: (value: number) => void,
  hint: string,
}) {
  return (
    <div className='flex flex-col gap-1.5'>
      <div className='flex items-baseline justify-between gap-4'>
        <label htmlFor={id} className='text-sm font-medium text-fg'>{label}</label>
        <span aria-hidden className={cn('text-right text-sm tabular-nums text-subtle', valueMinWidth)}>{valueText}</span>
      </div>
      <input
        id={id}
        type='range'
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
        className='min-h-11 w-full cursor-pointer accent-[var(--color-brand,#a38546)]'
      />
      <p className='text-xs leading-relaxed text-subtle'>{hint}</p>
    </div>
  );
}


interface GameSettingsEntry {
  id: SettingsGameGroupId,
  title: string,
  summary: string,
  renderBody: () => ReactNode,
}

function GamesTabPanel({
  titleId,
  prefs,
  updatePrefs,
  activeGroup,
  expandedGames,
  onToggleGroup,
}: {
  titleId: string,
  prefs: ActivityPrefs,
  updatePrefs: (changes: Partial<ActivityPrefs>) => void,
  activeGroup: SettingsGameGroupId | null,
  expandedGames: ReadonlySet<SettingsGameGroupId>,
  onToggleGroup: (id: SettingsGameGroupId) => void,
}) {
  const { t } = useI18n();

  const throwOptions: Array<{value: CupTossThrowPref, label: string}> = [
    {value: 'flick', label: t('games.settings.cup_toss_flick')},
    {value: 'pull', label: t('games.settings.cup_toss_pull')},
  ];
  const poolShotOptions: Array<{value: PoolShotPref, label: string}> = [
    {value: 'pull', label: t('games.settings.pool_pull')},
    {value: 'bar', label: t('games.settings.pool_bar')},
  ];
  const dartsThrowOptions: Array<{value: DartsThrowPref, label: string}> = [
    {value: 'flick', label: t('games.settings.darts_flick')},
    {value: 'aim', label: t('games.settings.darts_aim')},
  ];
  const scbRollOptions: Array<{value: StarClusterBallRollPref, label: string}> = [
    {value: 'sling', label: t('games.settings.scb_sling')},
    {value: 'flick', label: t('games.settings.scb_flick')},
  ];
  const bowlingRollOptions: Array<{value: BowlingRollPref, label: string}> = [
    {value: 'flick', label: t('games.settings.bowling_flick')},
    {value: 'meter', label: t('games.settings.bowling_meter')},
  ];
  const cornholeThrowOptions: Array<{value: CornholeThrowPref, label: string}> = [
    {value: 'flick', label: t('games.settings.cornhole_flick')},
    {value: 'meter', label: t('games.settings.cornhole_meter')},
  ];

  const cardsTitle = t('games.settings.cards');
  const cupTossTitle = t('games.settings.cup_toss');
  const poolTitle = t('games.settings.pool');
  const dartsTitle = t('games.settings.darts');
  const scbTitle = t('games.settings.scb');
  const bowlingTitle = t('games.settings.bowling');
  const cornholeTitle = t('games.settings.cornhole');

  const entriesById: Record<SettingsGameGroupId, GameSettingsEntry> = {
    backgammon: {
      id: 'backgammon',
      title: t('backgammon.title'),
      summary: t('backgammon.settings_auto_forced'),
      renderBody: () => <>
        <Toggle checked={prefs.backgammonAutoRoll}
          label={t('backgammon.settings_auto_roll')}
          description={t(prefs.backgammonAutoRoll ? 'backgammon.settings_auto_roll_on_hint' : 'backgammon.settings_auto_roll_off_hint')}
          onChange={backgammonAutoRoll => updatePrefs({backgammonAutoRoll})}/>
        <Toggle checked={prefs.backgammonAutoForced}
          label={t('backgammon.settings_auto_forced')}
          description={t(prefs.backgammonAutoForced ? 'backgammon.settings_auto_forced_on_hint' : 'backgammon.settings_auto_forced_off_hint')}
          onChange={backgammonAutoForced => updatePrefs({backgammonAutoForced})}/>
      </>,
    },
    cards: {
      id: 'cards',
      title: cardsTitle,
      summary: [
        (prefs.fourColourSuits) ? t('games.settings.cards_four_colour_short') : t('games.settings.cards_two_colour'),
        ...(prefs.autoDone ? [t('games.settings.cards_auto_skip_short')] : []),
      ].join(' · '),
      renderBody: () => (
        <>
          <Toggle
            checked={prefs.fourColourSuits}
            onChange={(fourColourSuits) => updatePrefs({fourColourSuits})}
            label={t('games.settings.four_colour')}
            description={t('games.settings.four_colour_hint')}
          />
          <div className='border-t border-line pt-3'>
            <Toggle
              checked={prefs.autoDone}
              onChange={(autoDone) => updatePrefs({autoDone})}
              label={t('games.settings.auto_done')}
              description={t('games.settings.auto_done_hint')}
            />
          </div>
        </>
      ),
    },
    cup_toss: {
      id: 'cup_toss',
      title: cupTossTitle,
      summary: t(`games.settings.cup_toss_${prefs.cupTossThrowStyle}`),
      renderBody: () => (
        <SegmentedControlRow
          groupTitle={cupTossTitle}
          label={t('games.settings.cup_toss_throw')}
          value={prefs.cupTossThrowStyle}
          options={throwOptions}
          onChange={(value) => updatePrefs({cupTossThrowStyle: value as CupTossThrowPref})}
          hint={t(`games.settings.cup_toss_${prefs.cupTossThrowStyle}_hint`)}
        />
      ),
    },
    pool: {
      id: 'pool',
      title: poolTitle,
      summary: t(`games.settings.pool_${prefs.poolShot}`),
      renderBody: () => (
        <SegmentedControlRow
          groupTitle={poolTitle}
          label={t('games.settings.pool_shot')}
          value={prefs.poolShot}
          options={poolShotOptions}
          onChange={(value) => updatePrefs({poolShot: value as PoolShotPref})}
          hint={t(`games.settings.pool_${prefs.poolShot}_hint`)}
        />
      ),
    },
    darts: {
      id: 'darts',
      title: dartsTitle,
      summary: [
        t(`games.settings.darts_${prefs.dartsThrowStyle}`),
        ...(prefs.dartsCheckoutHint ? [t('games.settings.darts_hints_short')] : []),
      ].join(' · '),
      renderBody: () => (
        <>
          <SegmentedControlRow
            groupTitle={dartsTitle}
            label={t('games.settings.darts_throw')}
            value={prefs.dartsThrowStyle}
            options={dartsThrowOptions}
            onChange={(value) => updatePrefs({dartsThrowStyle: value as DartsThrowPref})}
            hint={t(`games.settings.darts_${prefs.dartsThrowStyle}_hint`)}
          />
          <div className='border-t border-line pt-3'>
            <Toggle
              checked={prefs.dartsCheckoutHint}
              onChange={(dartsCheckoutHint) => updatePrefs({dartsCheckoutHint})}
              label={t('games.settings.darts_checkout_hint')}
              description={t('games.settings.darts_checkout_hint_desc')}
            />
          </div>
        </>
      ),
    },
    star_cluster_ball: {
      id: 'star_cluster_ball',
      title: scbTitle,
      summary: t(`games.settings.scb_${prefs.starClusterBallRollStyle}`),
      renderBody: () => (
        <SegmentedControlRow
          groupTitle={scbTitle}
          label={t('games.settings.scb_roll')}
          value={prefs.starClusterBallRollStyle}
          options={scbRollOptions}
          onChange={(value) => updatePrefs({starClusterBallRollStyle: value as StarClusterBallRollPref})}
          hint={t(`games.settings.scb_${prefs.starClusterBallRollStyle}_hint`)}
        />
      ),
    },
    bowling: {
      id: 'bowling',
      title: bowlingTitle,
      summary: t(`games.settings.bowling_${prefs.bowlingRollStyle}`),
      renderBody: () => (
        <SegmentedControlRow
          groupTitle={bowlingTitle}
          label={t('games.settings.bowling_roll')}
          value={prefs.bowlingRollStyle}
          options={bowlingRollOptions}
          onChange={(value) => updatePrefs({bowlingRollStyle: value as BowlingRollPref})}
          hint={t(`games.settings.bowling_${prefs.bowlingRollStyle}_hint`)}
        />
      ),
    },
    cornhole: {
      id: 'cornhole',
      title: cornholeTitle,
      summary: t(`games.settings.cornhole_${prefs.cornholeThrowStyle}`),
      renderBody: () => (
        <SegmentedControlRow
          groupTitle={cornholeTitle}
          label={t('games.settings.cornhole_throw')}
          value={prefs.cornholeThrowStyle}
          options={cornholeThrowOptions}
          onChange={(value) => updatePrefs({cornholeThrowStyle: value as CornholeThrowPref})}
          hint={t(`games.settings.cornhole_${prefs.cornholeThrowStyle}_hint`)}
        />
      ),
    },
  };

  const orderedIds = (activeGroup)
    ? [activeGroup, ...BASE_GAME_ORDER.filter((id) => id !== activeGroup)]
    : BASE_GAME_ORDER;

  return (
    <div className='flex flex-col gap-2.5'>
      {orderedIds.map((id) => {
        const entry = entriesById[id];
        const expanded = expandedGames.has(id);
        const isCurrent = activeGroup === id;
        const headingId = `${titleId}-game-${id}`;
        const panelId = `${titleId}-game-panel-${id}`;
        return (
          <section
            key={id}
            aria-labelledby={headingId}
            data-game-group={id}
            data-current={(isCurrent) ? 'true' : undefined}
            className={cn(
              'rounded-xl border bg-surface transition-colors',
              (isCurrent) ? 'border-brand-text/60' : (expanded) ? 'border-line-strong' : 'border-line',
            )}
          >
            <h3 id={headingId} className='m-0'>
              <button
                type='button'
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => onToggleGroup(id)}
                className={cn(
                  'flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-surface-2/60',
                  (expanded) ? 'rounded-t-xl' : 'rounded-xl',
                )}
              >
                <span className='flex min-w-0 items-center gap-2'>
                  <span className='truncate text-sm font-semibold text-white'>{entry.title}</span>
                  {(isCurrent) ? (
                    <span className='shrink-0 rounded bg-brand/15 px-1.5 py-0.5 text-xs font-semibold text-brand-text'>
                      {t('games.settings.active_game_badge')}
                    </span>
                  ) : null}
                </span>
                <span className='flex shrink-0 items-center gap-2'>
                  <span className='rounded-md bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted'>
                    {entry.summary}
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={cn('size-4 shrink-0 text-subtle transition-transform duration-150', expanded && 'rotate-180')}
                  />
                </span>
              </button>
            </h3>
            {(expanded) ? (
              <div id={panelId} className='flex flex-col gap-3 border-t border-line px-3.5 pt-3 pb-3.5'>
                {entry.renderBody()}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}


function SegmentedControlRow({
  groupTitle,
  label,
  value,
  options,
  onChange,
  hint,
}: {
  groupTitle: string,
  label: string,
  value: string,
  options: Array<{value: string, label: string}>,
  onChange: (value: string) => void,
  hint: string,
}) {
  return (
    <div className='flex flex-col gap-2'>
      <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-2'>
        <span aria-hidden className='text-sm font-medium text-fg'>{label}</span>
        <Segmented
          label={`${groupTitle} — ${label}`}
          value={value}
          options={options}
          onChange={onChange}
        />
      </div>
      <p className='text-xs leading-relaxed text-subtle'>{hint}</p>
    </div>
  );
}


// what the switch says under it after a try: `reopen` (this launch already signed in without it, it's the next one's)
// and `failed` (the api or the network, not their answer). Closing or denying Discord's screen says nothing
const ASK_NOTES: Partial<Record<ProfileStatusAsk, 'games.settings.profile_status_reopen' | 'games.settings.profile_status_failed'>> = {
  reopen: 'games.settings.profile_status_reopen',
  failed: 'games.settings.profile_status_failed',
};

// "Show what I'm doing on my Discord profile": on asks Discord for the permission that makes it show everywhere (its
// own screen), off stops asking. The line itself is sent either way, Discord shows it where it can
function ProfileStatusSection({ status, labelId }: {status: ProfileStatus, labelId: string}) {
  const { t } = useI18n();
  const snapshot = useSyncExternalStore(status.subscribe, status.snapshot, status.snapshot);
  const [ note, setNote ] = useState<ProfileStatusAsk | null>(null);
  const mountedRef = useMountedRef();
  const reqRef = useRef(0);
  const on = snapshot.choice === 'on';
  const noteKey = (note) ? ASK_NOTES[note] : undefined;
  const hint = (snapshot.granted)
    ? t((on) ? 'games.settings.profile_status_granted_hint' : 'games.settings.profile_status_off_granted_hint')
    : t('games.settings.profile_status_hint');
  return (
    <section aria-labelledby={labelId} className='flex flex-col gap-2.5 rounded-xl border border-line bg-surface p-4'>
      <h3 id={labelId} className='section-label'>{t('games.settings.profile')}</h3>
      <Toggle
        checked={on}
        busy={snapshot.asking}
        disabled={snapshot.asking}
        onChange={(value) => {
          const req = ++reqRef.current;
          setNote(null);
          if (!value) {
            status.turnOff();
            return;
          }
          status.turnOn().then(
            (result) => {
              if (mountedRef.current && req === reqRef.current) {
                setNote(result);
              }
            },
            () => {
              if (mountedRef.current && req === reqRef.current) {
                setNote('failed');
              }
            },
          );
        }}
        label={t('games.settings.profile_status')}
        description={hint}
      />
      {(noteKey) ? <p role='status' className='text-xs text-subtle'>{t(noteKey)}</p> : null}
    </section>
  );
}
