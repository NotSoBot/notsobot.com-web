import { ChevronDown, Eye, Lock, User, Users } from 'lucide-react';
import { useId, useState } from 'react';

import { Toggle } from '@/components/ui/form';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { ROOM_MAX_EDITORS } from '../room';
import { MIN_PASSWORD_LENGTH, PasswordInput } from './SaveTemplate';


// who a new edit in the Activity is for: just me (a document of their own, nobody else sees it), everyone (a room
// anyone in the activity can join) or everyone with the password
export type LobbyMode = 'solo' | 'public' | 'password';

const LOBBY_MODES: ReadonlyArray<LobbyMode> = ['solo', 'public', 'password'];
// the api's `MAX_LOBBY_NAME_LENGTH`
export const MAX_ROOM_NAME_LENGTH = 40;


// a password room needs one at least MIN_PASSWORD_LENGTH long, everything else is ready as it is
export function roomSettingsReady(mode: LobbyMode, password: string, keepsPassword: boolean = false): boolean {
  if (mode !== 'password' || (keepsPassword && !password)) {
    return true;
  }
  return MIN_PASSWORD_LENGTH <= password.length;
}


// Just me / Everyone / Password, the room's name and its password: the start screen's and Fork's
export function RoomSettingsFields({ mode, onModeChange, name, onNameChange, password, onPasswordChange, watchOnly, onWatchOnlyChange, modes = LOBBY_MODES, keepsPassword = false, disabled = false, modeHint, watchOnlyHint, namePlaceholder, folded = false }: {
  // the choices shown, a room's own settings leave out Just me
  modes?: ReadonlyArray<LobbyMode>,
  // a password room's settings: an empty password keeps the one it has
  keepsPassword?: boolean,
  // what they'd change is already on its way (the start screen while it uploads): shown, not changeable
  disabled?: boolean,
  mode: LobbyMode,
  onModeChange: (value: LobbyMode) => void,
  name: string,
  onNameChange: (value: string) => void,
  password: string,
  onPasswordChange: (value: string) => void,
  // a room only its creator changes, everyone else watches (and can fork it). Absent: no switch
  watchOnly?: boolean,
  onWatchOnlyChange?: (value: boolean) => void,
  // other wording for another kind of room (the Activity's game rooms)
  modeHint?: (mode: LobbyMode) => string,
  watchOnlyHint?: string,
  namePlaceholder?: string,
  // the start screen, under the media: who it's for stays out, the name and watch only fold into Room options (a
  // password room's options are always open, it can't start without one)
  folded?: boolean,
}) {
  const { t } = useI18n();
  const nameId = useId();
  const passwordId = useId();
  const optionsId = useId();
  const modeLabelId = useId();
  const [ optionsOpen, setOptionsOpen ] = useState(false);
  const optionsShown = !folded || optionsOpen || mode === 'password';
  const summaryText = [name.trim(), (watchOnly) ? t('editor.room.watch_only') : ''].filter(Boolean).join(' · ') || t('editor.session.room_options_hint');
  return (
    <div className={cn('flex flex-col gap-2.5', disabled && 'opacity-60')}>
      <fieldset disabled={disabled} className='contents'>
      {(folded) ? <p id={modeLabelId} className='text-sm font-medium text-fg'>{t('editor.session.mode')}</p> : null}
      <div role='radiogroup' aria-label={(folded) ? undefined : t('editor.session.mode')} aria-labelledby={(folded) ? modeLabelId : undefined} className={cn('grid gap-1 rounded-lg border border-line bg-deep p-1', (modes.length === 3) ? 'grid-cols-3' : 'grid-cols-2')}>
        {modes.map((value) => {
          const active = mode === value;
          const Icon = (value === 'solo') ? User : (value === 'public') ? Users : Lock;
          return (
            <button
              key={value}
              type='button'
              role='radio'
              aria-checked={active}
              onClick={() => onModeChange(value)}
              className={cn(
                'flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 text-sm font-semibold transition-colors',
                (active) ? 'bg-surface-3 text-white shadow-sm ring-1 ring-brand/60' : 'text-muted hover:text-fg',
              )}
            >
              <Icon aria-hidden className={cn('size-4 shrink-0', active && 'text-brand-text')}/>
              <span className='truncate'>{t(`editor.session.mode_${value}`)}</span>
            </button>
          );
        })}
      </div>
      <p className='text-xs text-subtle'>{(modeHint) ? modeHint(mode) : t(`editor.session.mode_${mode}_hint`, {limit: ROOM_MAX_EDITORS})}</p>
      {(folded && mode !== 'solo' && mode !== 'password') ? (
        <button
          type='button'
          aria-expanded={optionsOpen}
          aria-controls={optionsId}
          onClick={() => setOptionsOpen((value) => !value)}
          className='flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-line-strong px-3 py-2 text-left text-sm font-semibold text-fg transition-colors hover:bg-surface-3'
        >
          <span className='flex min-w-0 flex-col'>
            <span>{t('editor.session.room_options')}</span>
            <span className='truncate text-xs font-normal text-subtle'>{summaryText}</span>
          </span>
          <ChevronDown aria-hidden className={cn('size-4 shrink-0 text-muted transition-transform', optionsOpen && 'rotate-180')}/>
        </button>
      ) : null}
      <div id={optionsId} className={cn('flex flex-col gap-3', !optionsShown && 'hidden')}>
      {(mode !== 'solo') ? (
        <div>
          <label htmlFor={nameId} className='mb-1.5 block text-sm font-medium text-fg'>{t('editor.session.room_name')}</label>
          <input
            id={nameId}
            value={name}
            maxLength={MAX_ROOM_NAME_LENGTH}
            autoComplete='off'
            placeholder={namePlaceholder ?? t('editor.session.room_name_placeholder')}
            onChange={(event) => onNameChange(event.target.value)}
            className='input'
          />
        </div>
      ) : null}
      {(mode === 'password') ? (
        <div>
          <label htmlFor={passwordId} className='mb-1.5 block text-sm font-medium text-fg'>{t('editor.session.lobby_password')}</label>
          <PasswordInput id={passwordId} value={password} onChange={onPasswordChange} autoComplete='new-password' placeholder={(keepsPassword) ? t('editor.room.password_keep') : t('editor.session.lobby_password_placeholder')}/>
          {(password && password.length < MIN_PASSWORD_LENGTH) ? (
            <p className='mt-1.5 text-xs text-danger-text'>{t('editor.template.password_short', {count: MIN_PASSWORD_LENGTH})}</p>
          ) : null}
        </div>
      ) : null}
      {(mode !== 'solo' && onWatchOnlyChange) ? (
        <div className='rounded-xl border border-line-strong bg-surface p-3'>
          <Toggle
            checked={Boolean(watchOnly)}
            onChange={onWatchOnlyChange}
            disabled={disabled}
            label={(
              <span className='inline-flex items-center gap-1.5'>
                <Eye aria-hidden className='size-4 text-muted'/>
                {t('editor.room.watch_only')}
              </span>
            )}
            description={watchOnlyHint ?? t('editor.room.watch_only_hint')}
          />
        </div>
      ) : null}
      </div>
      </fieldset>
    </div>
  );
}
