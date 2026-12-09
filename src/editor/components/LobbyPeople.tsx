import { ChevronDown, DoorClosed, Eye, Lock, MicOff, Settings2, UserX } from 'lucide-react';
import { useId, useRef, useState } from 'react';

import { Chip } from '@/components/ui/Chip';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { useDismiss } from '@/hooks/useDismiss';
import { useI18n } from '@/i18n';
import { useIsUserSpeaking, useVoiceParticipant } from '@/lib/activityVoice';
import { userDefaultAvatarUrl } from '@/lib/discord';
import { discordUserTrigger } from '@/lib/discordUser';
import { cn } from '@/lib/utils';

import { ROOM_MAX_EDITORS, type EditorRoom, type RoomMember } from '../room';
import { canModerateRoom, CloseRoomDialog, RoomSettingsDialog } from './RoomModeration';


// how many faces show before the rest become "+N"
const SHOWN_FACES = 4;
// the header's people list is w-68 (272px), and keeps this far from the screen's edge
const LIST_WIDTH = 272;
const LIST_EDGE_GAP = 8;


// Discord's default avatar for an id, null for ids that aren't snowflakes (web guests). Room members carry no
// discriminator, so legacy-tag users get the id's one, which can be a different colour from what Discord shows them
function defaultAvatarUrl(userId: string): string | null {
  if (!/^\d+$/.test(userId)) {
    return null;
  }
  return userDefaultAvatarUrl({id: userId, discriminator: '0'});
}


export function MemberAvatar({ member, className, speakingRing = true }: {member: Pick<RoomMember, 'user_id' | 'discord_id' | 'username' | 'avatar_url'>, className?: string, speakingRing?: boolean}) {
  // the urls that failed to load: a stored avatar hash goes stale once they change it (the cdn 404s), then Discord's
  // default avatar stands in, and if that fails too, their initial
  const [failed, setFailed] = useState<ReadonlyArray<string>>([]);
  const discordId = member.discord_id ?? '';
  const speaking = useIsUserSpeaking(discordId) && speakingRing;
  const speakingClass = (speaking) ? 'ring-2 ring-emerald-400 ring-offset-1 ring-offset-deep transition-shadow' : undefined;
  const fallback = defaultAvatarUrl(discordId);
  const src = [member.avatar_url, fallback].find((url): url is string => !!url && !failed.includes(url));
  if (src) {
    return (
      <img
        src={src}
        alt=''
        className={cn('rounded-full bg-surface object-cover', className, speakingClass)}
        onError={() => setFailed((urls) => [...urls, src])}
      />
    );
  }
  return (
    <span aria-hidden className={cn('flex items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-ink', className, speakingClass)}>
      {member.username.charAt(0).toUpperCase()}
    </span>
  );
}


// a row of faces, the first few and "+N", for lobby cards and the editor's header
export function MemberFaces({ members, size = 'size-7', ring = 'border-deep' }: {members: Array<RoomMember>, size?: string, ring?: string}) {
  const shown = members.slice(0, SHOWN_FACES);
  const more = members.length - shown.length;
  return (
    <span className='flex -space-x-2'>
      {shown.map((member) => <MemberAvatar key={member.user_id} member={member} className={cn('border-2', size, ring)}/>)}
      {(more > 0) ? (
        <span className={cn('flex items-center justify-center rounded-full border-2 bg-surface-3 text-xs font-semibold text-fg tabular-nums', size, ring)}>+{more}</span>
      ) : null}
    </span>
  );
}


// What's open from the header's faces: the list, or one of the dialogs it leads to (the list stays under them and is
// what they close back to). What a dialog is about is as it was when it opened: the room's name, the person to remove
type PeoplePanel =
  | {kind: 'list'}
  | {kind: 'settings'}
  | {kind: 'close', name: string}
  | {kind: 'remove', member: RoomMember, pending: boolean, error: string | null};


// The header's "who's editing this": only this room's editors (others in the activity are in other rooms or choosing
// one), tap for the whole list. Its creator and server moderators also remove people from it and close it here
export function LobbyPeople({ editors, room, documentId, ownerId, roomName, lobbyName, locked, watchOnly = false }: {
  editors: Array<RoomMember>,
  room: EditorRoom,
  documentId: string,
  ownerId: string,
  roomName: string,
  // the room's own settings, for its creator's Room settings
  lobbyName: string | null,
  locked: boolean,
  watchOnly?: boolean,
}) {
  const { t } = useI18n();
  const you = room.you;
  const [ panel, setPanel ] = useState<PeoplePanel | null>(null);
  // which edge of the faces the list hangs from. The header wraps, so on a phone the faces start a row at the left
  // and a list hung from their right edge ran off the screen; it's picked from where they are when it opens
  const [ align, setAlign ] = useState<'start' | 'end'>('end');
  const moderates = canModerateRoom(room, ownerId);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  // only the list itself: a dialog over it has its own Escape and backdrop
  useDismiss(rootRef, panel?.kind === 'list', () => setPanel(null));

  const backToList = () => setPanel({kind: 'list'});
  // (outside the faces below: with nobody listed for a moment, which is what a reconnect looks like to someone alone in
  // their room, an open dialog used to go and come back empty)
  const dialogs = (
    <>
      {(panel?.kind === 'settings') ? <RoomSettingsDialog room={room} documentId={documentId} name={lobbyName} locked={locked} watchOnly={watchOnly} onClose={backToList}/> : null}
      {(panel?.kind === 'close') ? <CloseRoomDialog room={room} documentId={documentId} name={panel.name} onClose={backToList}/> : null}
      {(panel?.kind === 'remove') ? (
        // removed is kept out of the room (for days): asked first, about whoever was pressed (the list moves as people
        // come and go)
        <ConfirmDialog
          title={t('editor.room.remove', {name: panel.member.username})}
          confirmLabel={t('editor.room.remove', {name: panel.member.username})}
          pending={panel.pending}
          error={panel.error}
          onConfirm={async () => {
            const { member } = panel;
            setPanel({kind: 'remove', member, pending: true, error: null});
            const result = await room.kick(documentId, member.user_id);
            setPanel((current) => {
              if (current?.kind !== 'remove' || current.member.user_id !== member.user_id) {
                return current;
              }
              return (result.ok) ? {kind: 'list'} : {kind: 'remove', member, pending: false, error: result.message};
            });
          }}
          onClose={backToList}
        />
      ) : null}
    </>
  );

  const label = t('editor.session.editing_count', {count: editors.length, limit: ROOM_MAX_EDITORS});
  // the same root with or without anyone listed (a reconnect's `ready` lists nobody for a moment): a different one
  // each way had React remount an open dialog on both flips, and what was typed in it went
  return (
    <div ref={rootRef} data-state={panel?.kind ?? 'closed'} className={(editors.length) ? 'relative' : 'contents'}>
      {(editors.length) ? (
      <>
      <button
        type='button'
        aria-expanded={panel !== null}
        aria-controls={listId}
        aria-label={label}
        title={label}
        onClick={() => {
          const rect = rootRef.current?.getBoundingClientRect();
          if (rect) {
            // the list's width (w-68) and a little room from the screen's edge
            setAlign((rect.right >= LIST_WIDTH + LIST_EDGE_GAP) ? 'end' : 'start');
          }
          setPanel((current) => (current) ? null : {kind: 'list'});
        }}
        className='inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-surface px-2 py-1 text-xs font-medium text-fg transition-colors hover:border-subtle/50 hover:bg-surface-2'
      >
        <MemberFaces members={editors} size='size-6' ring='border-surface'/>
        <span className='inline-flex items-center gap-1.5 whitespace-nowrap text-success-text tabular-nums'>
          <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/>
          {editors.length}/{ROOM_MAX_EDITORS}
        </span>
        <ChevronDown aria-hidden className={cn('size-3.5 text-muted transition-transform', panel && 'rotate-180')}/>
      </button>
      {(panel) ? (
        <div
          id={listId}
          data-align={align}
          className={cn(
            'absolute top-full z-30 mt-1.5 w-68 max-w-[calc(100vw-1rem)] rounded-xl border border-line-strong bg-surface p-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)]',
            (align === 'end') ? 'right-0' : 'left-0',
          )}
        >
          <div className='border-b border-line-strong px-2 pt-1 pb-2'>
            <p className='truncate text-sm font-semibold text-white'>{roomName}</p>
            <div className='mt-1 flex flex-wrap items-center gap-1.5'>
              <span className='text-xs text-muted tabular-nums'>{label}</span>
              {(locked) ? (
                <Chip>
                  <Lock aria-hidden className='mr-1 size-3 text-brand-text'/>
                  {t('editor.session.visibility_password')}
                </Chip>
              ) : null}
              {(watchOnly) ? (
                <Chip tone='brand'>
                  <Eye aria-hidden className='mr-1 size-3'/>
                  {t('editor.room.watch_only')}
                </Chip>
              ) : null}
            </div>
          </div>
          <ul className='mt-1.5 flex max-h-64 flex-col gap-0.5 overflow-y-auto'>
            {editors.map((member) => (
              <LobbyPersonRow
                key={member.user_id}
                member={member}
                isOwner={member.user_id === ownerId}
                isYou={member.user_id === you}
                canRemove={moderates && member.user_id !== you && member.user_id !== ownerId}
                onRemove={() => setPanel({kind: 'remove', member, pending: false, error: null})}
              />
            ))}
          </ul>
          {(ownerId === you || moderates) ? (
            <div className='mt-1.5 flex flex-col gap-1 border-t border-line-strong pt-1.5'>
              {(ownerId === you) ? (
                <button
                  type='button'
                  onClick={() => setPanel({kind: 'settings'})}
                  className='flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm font-semibold text-fg transition-colors hover:bg-surface-3'
                >
                  <Settings2 aria-hidden className='size-4 text-muted'/>{t('editor.room.settings')}
                </button>
              ) : null}
              {(moderates) ? (
                <button
                  type='button'
                  onClick={() => setPanel({kind: 'close', name: roomName})}
                  className='flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm font-semibold text-danger-text transition-colors hover:bg-danger/15'
                >
                  <DoorClosed aria-hidden className='size-4'/>{t('editor.room.close_or_delete')}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
      </>
      ) : null}
      {dialogs}
    </div>
  );
}

function LobbyPersonRow({ member, isOwner, isYou, canRemove, onRemove }: {
  member: RoomMember,
  isOwner: boolean,
  isYou: boolean,
  canRemove: boolean,
  onRemove: () => void,
}) {
  const { t } = useI18n();
  const discordId = member.discord_id ?? '';
  const trigger = discordUserTrigger(discordId);
  const voice = useVoiceParticipant(discordId);
  const muted = Boolean(voice?.self_mute || voice?.mute);
  const identity = (
    <>
      <MemberAvatar member={member} className='size-6 shrink-0'/>
      <span className='min-w-0 flex-1 truncate text-sm text-fg'>{member.username}</span>
      {(muted) ? <MicOff aria-hidden className='size-3.5 shrink-0 text-subtle'/> : null}
    </>
  );
  return (
    <li className='flex min-h-9 items-center gap-2 rounded-md px-1.5'>
      {(trigger.interactive) ? (
        <button
          type='button'
          onClick={trigger.onClick}
          onContextMenu={trigger.onContextMenu}
          className='flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md py-1 text-left transition-colors hover:text-white'
        >
          {identity}
        </button>
      ) : identity}
      <PremiumBadge tier={member.premium_tier} variant='mark'/>
      {(isOwner) ? <Chip tone='brand'>{t('editor.room.creator')}</Chip> : null}
      {(isYou) ? <Chip>{t('editor.session.you')}</Chip> : null}
      {(canRemove) ? (
        <button
          type='button'
          aria-label={t('editor.room.remove', {name: member.username})}
          title={t('editor.room.remove', {name: member.username})}
          onClick={onRemove}
          className='flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-danger/15 hover:text-danger-text'
        >
          <UserX aria-hidden className='size-4'/>
        </button>
      ) : null}
    </li>
  );
}
