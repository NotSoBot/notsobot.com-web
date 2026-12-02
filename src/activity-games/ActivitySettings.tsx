import { Check, RotateCcw, Settings } from 'lucide-react';
import { useId, useState, useSyncExternalStore } from 'react';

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
  type BowlingRollPref,
  type ConnectionStatsPref,
  type CupTossThrowPref,
  type DartsThrowPref,
  type LobbyRulesPref,
  type PoolShotPref,
  type StarClusterBallRollPref,
} from '@/lib/activityPrefs';
import { cn } from '@/lib/utils';

import { forgetPlayedGames } from './howTo';


// The Activity's settings: a sheet from a gear on the start screen and the Games tab, per viewer (src/lib/activityPrefs.ts,
// saved on this device). The language isn't picked here: it follows the bot's (your NotSoBot setting, your Discord app,
// the server's setting, the server's Discord language), and the sheet says which one it came from and how to change it.
// The Discord profile switch is the shell's (src/activity/shell.ts `profileStatus`, saved on their NotSoBot account): both
// halves' sheets show the same one


// a gear that opens the sheet
export function SettingsButton({ className }: {className?: string}) {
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
        className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-fg', className)}
      >
        <Settings aria-hidden className='size-5'/>
      </button>
      {(open) ? <ActivitySettings onClose={() => setOpen(false)}/> : null}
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


export function ActivitySettings({ onClose }: {onClose: () => void}) {
  const { t } = useI18n();
  const titleId = useId();
  const prefs = useActivityPrefs();
  const { language, source } = useActivityLanguage();
  // "Show tips again" says it worked until something else changes
  const [ reset, setReset ] = useState(false);
  // the shell's, inside Discord only
  const [ shell ] = useState(() => currentShell());
  const profileStatus = shell?.profileStatus ?? null;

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

  return (
    <Modal anchor='top' labelledBy={titleId} onClose={onClose} className='max-w-lg'>
      <div className='flex flex-col gap-6 p-4 sm:p-6'>
        <header className='flex flex-col gap-1 pr-10'>
          <h2 id={titleId} className='font-display text-xl font-semibold text-white'>{t('games.settings.title')}</h2>
          <p className='text-sm text-muted'>{t('games.settings.description')}</p>
        </header>

        {(shell) ? (
          <section aria-labelledby={`${titleId}-language`} className='flex flex-col gap-2'>
            <h3 id={`${titleId}-language`} className='section-label'>{t('games.settings.language')}</h3>
            <div className='flex flex-col gap-1 rounded-lg border border-line bg-surface px-4 py-3'>
              <span className='text-sm font-semibold text-white'>{LANGUAGE_NAMES[language]}</span>
              <p className='text-xs leading-relaxed text-subtle'><GuideInline text={t(LANGUAGE_SOURCES[source])}/></p>
            </div>
          </section>
        ) : null}

        <section aria-labelledby={`${titleId}-guides`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-guides`} className='section-label'>{t('games.settings.guides')}</h3>
          <div className='flex flex-col gap-2'>
            {/* Segmented's label is for screen readers only */}
            <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.rules')}</span>
            <Segmented
              label={t('games.settings.rules')}
              value={prefs.lobbyRules}
              options={rulesOptions}
              onChange={(value) => {
                setReset(false);
                setActivityPrefs({lobbyRules: value as LobbyRulesPref});
              }}
            />
            <p className='text-xs text-subtle'>{t(`games.settings.rules_${prefs.lobbyRules}_hint`)}</p>
          </div>
          <Toggle
            checked={prefs.guideDots}
            onChange={(guideDots) => {
              setReset(false);
              setActivityPrefs({guideDots});
            }}
            label={t('games.settings.dots')}
            description={t('games.settings.dots_hint')}
          />
          <div className='flex flex-wrap items-center gap-3'>
            <button
              type='button'
              className='btn btn-secondary btn-sm min-h-10'
              onClick={() => {
                forgetOpenedGuides();
                forgetPlayedGames();
                setReset(true);
              }}
            >
              <RotateCcw aria-hidden className='size-4'/>{t('games.settings.reset')}
            </button>
            <span role='status' className='flex items-center gap-1.5 text-xs text-success-text'>
              {(reset) ? <><Check aria-hidden className='size-3.5'/>{t('games.settings.reset_done')}</> : null}
            </span>
          </div>
        </section>

        {(profileStatus) ? <ProfileStatusSection status={profileStatus} labelId={`${titleId}-profile`}/> : null}

        <section aria-labelledby={`${titleId}-motion`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-motion`} className='section-label'>{t('games.settings.motion')}</h3>
          <Toggle
            checked={prefs.lessMotion}
            onChange={(lessMotion) => {
              setReset(false);
              setActivityPrefs({lessMotion});
            }}
            label={t('games.settings.less_motion')}
            description={t('games.settings.less_motion_hint')}
          />
        </section>

        <section aria-labelledby={`${titleId}-sound`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-sound`} className='section-label'>{t('games.settings.sound')}</h3>
          <Toggle
            checked={prefs.sound}
            onChange={(sound) => {
              setReset(false);
              setActivityPrefs({sound});
            }}
            label={t('games.settings.game_sounds')}
            description={t('games.settings.game_sounds_hint')}
          />
          {/* every game's level, Retro's emulator too (src/lib/activityPrefs.ts `volume`); a change plays a card at it */}
          <div className='flex flex-col gap-2'>
            <div className='flex items-baseline justify-between gap-4'>
              <label htmlFor={`${titleId}-volume`} className={cn('text-sm font-medium text-fg', !prefs.sound && 'opacity-60')}>{t('games.settings.volume')}</label>
              <span aria-hidden className={cn('text-sm tabular-nums text-subtle', !prefs.sound && 'opacity-60')}>{prefs.volume}%</span>
            </div>
            <input
              id={`${titleId}-volume`}
              type='range'
              min={0}
              max={100}
              step={5}
              value={prefs.volume}
              disabled={!prefs.sound}
              aria-valuetext={`${prefs.volume}%`}
              onChange={(event) => {
                setReset(false);
                setActivityPrefs({volume: Number(event.target.value)});
              }}
              className='min-h-11 w-full cursor-pointer accent-[var(--color-brand,#a38546)] disabled:cursor-not-allowed disabled:opacity-60'
            />
            <p className='text-xs text-subtle'>{t('games.settings.volume_hint')}</p>
          </div>
        </section>

        <section aria-labelledby={`${titleId}-vibration`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-vibration`} className='section-label'>{t('games.settings.vibration')}</h3>
          <Toggle
            checked={prefs.vibration}
            onChange={(vibration) => {
              setReset(false);
              setActivityPrefs({vibration});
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
        </section>

        <section aria-labelledby={`${titleId}-connection`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-connection`} className='section-label'>{t('games.settings.connection')}</h3>
          <div className='flex flex-col gap-2'>
            <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.connection_stats')}</span>
            <Segmented
              label={t('games.settings.connection_stats')}
              value={prefs.connectionStats}
              options={connectionOptions}
              onChange={(value) => {
                setReset(false);
                setActivityPrefs({connectionStats: value as ConnectionStatsPref});
              }}
            />
            <p className='text-xs text-subtle'>{t(`games.settings.connection_${prefs.connectionStats}_hint`, {ms: prefs.connectionPingThreshold})}</p>
          </div>
          <div className='flex flex-col gap-2'>
            <div className='flex items-baseline justify-between gap-4'>
              <label htmlFor={`${titleId}-connection-threshold`} className={cn('text-sm font-medium text-fg', prefs.connectionStats !== 'high' && 'opacity-60')}>{t('games.settings.connection_threshold')}</label>
              <span aria-hidden className={cn('text-sm tabular-nums text-subtle', prefs.connectionStats !== 'high' && 'opacity-60')}>{t('games.settings.connection_threshold_value', {ms: prefs.connectionPingThreshold})}</span>
            </div>
            <input
              id={`${titleId}-connection-threshold`}
              type='range'
              min={CONNECTION_PING_THRESHOLD_MIN}
              max={CONNECTION_PING_THRESHOLD_MAX}
              step={CONNECTION_PING_THRESHOLD_STEP}
              value={prefs.connectionPingThreshold}
              disabled={prefs.connectionStats !== 'high'}
              aria-valuetext={t('games.settings.connection_threshold_value', {ms: prefs.connectionPingThreshold})}
              onChange={(event) => {
                setReset(false);
                setActivityPrefs({connectionPingThreshold: Number(event.target.value)});
              }}
              className='min-h-11 w-full cursor-pointer accent-[var(--color-brand,#a38546)] disabled:cursor-not-allowed disabled:opacity-60'
            />
            <p className='text-xs text-subtle'>{t('games.settings.connection_threshold_hint')}</p>
          </div>
        </section>

        <section aria-labelledby={`${titleId}-cards`} className='flex flex-col gap-4'>
          <h3 id={`${titleId}-cards`} className='section-label'>{t('games.settings.cards')}</h3>
          <Toggle
            checked={prefs.fourColourSuits}
            onChange={(fourColourSuits) => {
              setReset(false);
              setActivityPrefs({fourColourSuits});
            }}
            label={t('games.settings.four_colour')}
            description={t('games.settings.four_colour_hint')}
          />
          <Toggle
            checked={prefs.autoDone}
            onChange={(autoDone) => {
              setReset(false);
              setActivityPrefs({autoDone});
            }}
            label={t('games.settings.auto_done')}
            description={t('games.settings.auto_done_hint')}
          />
        </section>

        {/* Cup Toss' throw (the match screen has the same switch beside Rerack) */}
        <section aria-labelledby={`${titleId}-cups`} className='flex flex-col gap-2'>
          <h3 id={`${titleId}-cups`} className='section-label'>{t('games.settings.cup_toss')}</h3>
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.cup_toss_throw')}</span>
          <Segmented
            label={t('games.settings.cup_toss_throw')}
            value={prefs.cupTossThrowStyle}
            options={throwOptions}
            onChange={(value) => {
              setReset(false);
              setActivityPrefs({cupTossThrowStyle: value as CupTossThrowPref});
            }}
          />
          <p className='text-xs text-subtle'>{t(`games.settings.cup_toss_${prefs.cupTossThrowStyle}_hint`)}</p>
        </section>

        {/* Pool's shot (the match screen has the same switch beside the spin face) */}
        <section aria-labelledby={`${titleId}-pool`} className='flex flex-col gap-2'>
          <h3 id={`${titleId}-pool`} className='section-label'>{t('games.settings.pool')}</h3>
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.pool_shot')}</span>
          <Segmented
            label={t('games.settings.pool_shot')}
            value={prefs.poolShot}
            options={poolShotOptions}
            onChange={(value) => {
              setReset(false);
              setActivityPrefs({poolShot: value as PoolShotPref});
            }}
          />
          <p className='text-xs text-subtle'>{t(`games.settings.pool_${prefs.poolShot}_hint`)}</p>
        </section>

        {/* Darts' throw & checkout helper */}
        <section aria-labelledby={`${titleId}-darts`} className='flex flex-col gap-2'>
          <h3 id={`${titleId}-darts`} className='section-label'>{t('games.settings.darts')}</h3>
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.darts_throw')}</span>
          <Segmented
            label={t('games.settings.darts_throw')}
            value={prefs.dartsThrowStyle}
            options={dartsThrowOptions}
            onChange={(value) => {
              setReset(false);
              setActivityPrefs({dartsThrowStyle: value as DartsThrowPref});
            }}
          />
          <p className='text-xs text-subtle'>{t(`games.settings.darts_${prefs.dartsThrowStyle}_hint`)}</p>
          <Toggle
            checked={prefs.dartsCheckoutHint}
            onChange={(dartsCheckoutHint) => {
              setReset(false);
              setActivityPrefs({dartsCheckoutHint});
            }}
            label={t('games.settings.darts_checkout_hint')}
            description={t('games.settings.darts_checkout_hint_desc')}
          />
        </section>

        {/* Star Cluster Ball's roll input */}
        <section aria-labelledby={`${titleId}-scb`} className='flex flex-col gap-2'>
          <h3 id={`${titleId}-scb`} className='section-label'>{t('games.settings.scb')}</h3>
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.scb_roll')}</span>
          <Segmented
            label={t('games.settings.scb_roll')}
            value={prefs.starClusterBallRollStyle}
            options={scbRollOptions}
            onChange={(value) => {
              setReset(false);
              setActivityPrefs({starClusterBallRollStyle: value as StarClusterBallRollPref});
            }}
          />
          <p className='text-xs text-subtle'>{t(`games.settings.scb_${prefs.starClusterBallRollStyle}_hint`)}</p>
        </section>

        {/* Bowling's roll input */}
        <section aria-labelledby={`${titleId}-bowling`} className='flex flex-col gap-2'>
          <h3 id={`${titleId}-bowling`} className='section-label'>{t('games.settings.bowling')}</h3>
          <span aria-hidden className='text-sm font-medium text-fg'>{t('games.settings.bowling_roll')}</span>
          <Segmented
            label={t('games.settings.bowling_roll')}
            value={prefs.bowlingRollStyle}
            options={bowlingRollOptions}
            onChange={(value) => {
              setReset(false);
              setActivityPrefs({bowlingRollStyle: value as BowlingRollPref});
            }}
          />
          <p className='text-xs text-subtle'>{t(`games.settings.bowling_${prefs.bowlingRollStyle}_hint`)}</p>
        </section>
      </div>
    </Modal>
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
  const on = snapshot.choice === 'on';
  const noteKey = (note) ? ASK_NOTES[note] : undefined;
  const hint = (snapshot.granted)
    ? t((on) ? 'games.settings.profile_status_granted_hint' : 'games.settings.profile_status_off_granted_hint')
    : t('games.settings.profile_status_hint');
  return (
    <section aria-labelledby={labelId} className='flex flex-col gap-2'>
      <h3 id={labelId} className='section-label'>{t('games.settings.profile')}</h3>
      <Toggle
        checked={on}
        busy={snapshot.asking}
        disabled={snapshot.asking}
        onChange={(value) => {
          setNote(null);
          if (!value) {
            status.turnOff();
            return;
          }
          status.turnOn().then(setNote, () => setNote('failed'));
        }}
        label={t('games.settings.profile_status')}
        description={hint}
      />
      <p role='status' className='text-xs text-subtle'>{(noteKey) ? t(noteKey) : null}</p>
    </section>
  );
}
