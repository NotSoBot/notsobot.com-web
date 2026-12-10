import { BellOff, Eye, Gamepad2, Lock, Terminal, Wand2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { gameInfo } from '@/activity-games/catalog';
import { gameIconOf } from '@/activity-games/gameIcons';
import type { GameKind } from '@/activity-games/protocol';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import type { ReceivedDirectInvite } from '@/editor/invites';
import type { DirectInviteSocketRoom } from '@/editor/invites';
import type { EditorLobby } from '@/editor/types';
import { useI18n, type TranslationKey } from '@/i18n';


export const DIRECT_INVITE_TOAST_MS = 30_000;
export const MAX_DIRECT_INVITE_TOASTS = 3;

interface InviteToastItem {
  id: string,
  invite: ReceivedDirectInvite,
  expiresAt: number,
}

function inviteTargetTitle(invite: ReceivedDirectInvite, t: (key: TranslationKey, vars?: Record<string, string | number>) => string): string {
  const kindTitle = (invite.kind === 'editor')
    ? t('editor.invite.toast_editor_room')
    : (invite.kind === 'linux')
      ? t('editor.invite.toast_linux_room')
      : (invite.game === 'fishing')
        ? t('games.choice.fishing_title')
        : (invite.game_name || t(gameInfo(invite.game as GameKind | null).title));
  return (invite.name) ? `${invite.name} · ${kindTitle}` : kindTitle;
}

function currentRoomName(
  room: DirectInviteSocketRoom,
  lobbies: ReadonlyArray<EditorLobby>,
  linuxSessionId: string | null,
  invite: ReceivedDirectInvite,
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string,
): string | null {
  const youId = room.you;
  const mine = (youId) ? room.members.find((entry) => entry.user_id === youId) ?? null : null;
  if (mine?.playing && !(invite.kind === 'game' && mine.playing.room_id === invite.room_id)) {
    return (mine.playing.game === 'fishing')
      ? t('games.choice.fishing_title')
      : t(gameInfo(mine.playing.game as GameKind).title);
  }
  if (mine?.editing && !(invite.kind === 'editor' && mine.editing === invite.room_id)) {
    const lobby = lobbies.find((entry) => entry.id === mine.editing);
    return lobby?.name || t('editor.invite.toast_editor_room');
  }
  if (linuxSessionId && !(invite.kind === 'linux' && linuxSessionId === invite.room_id)) {
    return t('editor.invite.toast_linux_room');
  }
  return null;
}

let toastSeq = 0;

export function DirectInviteToastHost({ room, lobbies, linuxSessionId, onJoinInvite }: {
  room: DirectInviteSocketRoom,
  lobbies: ReadonlyArray<EditorLobby>,
  linuxSessionId?: () => string | null,
  onJoinInvite: (code: string) => void,
}) {
  const { t } = useI18n();
  const mutedRef = useRef<Set<string>>(new Set());
  const [ toasts, setToasts ] = useState<Array<InviteToastItem>>([]);
  const [ confirming, setConfirming ] = useState<{invite: ReceivedDirectInvite, fromRoom: string} | null>(null);

  useEffect(() => room.subscribe((event) => {
    if (event.t !== 'invite_received') {
      return;
    }
    if (mutedRef.current.has(event.inviter.user_id) || event.expires_at <= Date.now()) {
      return;
    }
    const invite: ReceivedDirectInvite = {
      code: event.code,
      kind: event.kind,
      room_id: event.room_id,
      name: event.name,
      game: event.game,
      game_name: event.game_name,
      locked: event.locked,
      watch_only: event.watch_only,
      inviter: event.inviter,
      expires_at: event.expires_at,
    };
    const item: InviteToastItem = {
      id: `inv-toast-${++toastSeq}`,
      invite,
      expiresAt: Math.min(event.expires_at, Date.now() + DIRECT_INVITE_TOAST_MS),
    };
    setToasts((prev) => [
      item,
      ...prev.filter((existing) => !(
        existing.invite.inviter.user_id === invite.inviter.user_id
        && existing.invite.kind === invite.kind
        && existing.invite.room_id === invite.room_id
      )),
    ]);
  }), [room]);

  useEffect(() => {
    if (toasts.length === 0) {
      return;
    }
    const soonest = Math.min(...toasts.map((item) => item.expiresAt));
    const delay = Math.max(50, soonest - Date.now());
    const timer = window.setTimeout(() => {
      const now = Date.now();
      setToasts((prev) => prev.filter((item) => item.expiresAt > now));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const dismiss = (id: string) => setToasts((prev) => prev.filter((item) => item.id !== id));

  const muteSender = (userId: string) => {
    mutedRef.current.add(userId);
    setToasts((prev) => prev.filter((item) => item.invite.inviter.user_id !== userId));
  };

  const handleJoin = (item: InviteToastItem) => {
    const activeRoom = currentRoomName(room, lobbies, linuxSessionId?.() ?? null, item.invite, t);
    dismiss(item.id);
    if (activeRoom !== null) {
      setConfirming({invite: item.invite, fromRoom: activeRoom});
      return;
    }
    onJoinInvite(item.invite.code);
  };

  const visible = toasts.slice(0, MAX_DIRECT_INVITE_TOASTS);

  return (
    <>
      <div
        role='region'
        aria-live='polite'
        aria-label={t('editor.invite.toast_region')}
        data-invite-toasts
        className='pointer-events-none fixed top-[calc(4.25rem+var(--sait,0px))] right-3 z-50 flex w-[min(22rem,calc(100vw-1.5rem))] flex-col gap-2 [[data-pip]_&]:hidden'
      >
        {visible.map((item) => {
          const { invite } = item;
          const iconUrl = (invite.kind === 'game') ? gameIconOf(invite.game as GameKind | 'fishing' | null) : null;
          const targetTitle = inviteTargetTitle(invite, t);
          return (
            <div
              key={item.id}
              data-invite-toast={invite.code}
              className='pointer-events-auto flex flex-col gap-2.5 rounded-xl border border-line-strong bg-bg/95 p-3 shadow-xl shadow-black/50 backdrop-blur'
            >
              <div className='flex items-start gap-2.5'>
                <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-fg'>
                  {(iconUrl) ? (
                    <img src={iconUrl} alt='' className='size-6 object-contain'/>
                  ) : (invite.kind === 'editor') ? (
                    <Wand2 aria-hidden className='size-4'/>
                  ) : (invite.kind === 'linux') ? (
                    <Terminal aria-hidden className='size-4'/>
                  ) : (
                    <Gamepad2 aria-hidden className='size-4'/>
                  )}
                </span>
                <div className='min-w-0 flex-1'>
                  <p className='truncate text-xs text-muted'>
                    {t('editor.invite.toast_from', {name: invite.inviter.username})}
                  </p>
                  <p className='mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-white'>
                    <span className='min-w-0 truncate' title={targetTitle}>{targetTitle}</span>
                    {(invite.locked) ? <Lock aria-hidden className='size-3.5 shrink-0 text-subtle'/> : null}
                    {(invite.watch_only) ? <Eye aria-hidden className='size-3.5 shrink-0 text-subtle'/> : null}
                  </p>
                </div>
                <button
                  type='button'
                  aria-label={t('editor.invite.toast_dismiss')}
                  title={t('editor.invite.toast_dismiss')}
                  onClick={() => dismiss(item.id)}
                  className='-mt-1 -mr-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-white'
                >
                  <X aria-hidden className='size-4'/>
                </button>
              </div>
              <div className='flex items-center justify-between gap-2'>
                <button
                  type='button'
                  onClick={() => muteSender(invite.inviter.user_id)}
                  className='inline-flex min-h-11 min-w-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-left text-xs text-subtle transition-colors hover:bg-surface-2 hover:text-fg'
                >
                  <BellOff aria-hidden className='size-3.5 shrink-0'/>
                  <span className='truncate'>{t('editor.invite.toast_mute')}</span>
                </button>
                <button
                  type='button'
                  onClick={() => handleJoin(item)}
                  className='btn btn-primary min-h-11 shrink-0 px-4 text-xs font-semibold'
                >
                  {t('editor.invite.toast_join')}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {(confirming) ? (
        <ConfirmDialog
          tone='primary'
          title={t('editor.invite.leave_confirm_title', {room: confirming.fromRoom})}
          description={t('editor.invite.leave_confirm_body', {target: inviteTargetTitle(confirming.invite, t)})}
          confirmLabel={t('editor.invite.toast_join')}
          onConfirm={() => {
            const code = confirming.invite.code;
            setConfirming(null);
            onJoinInvite(code);
          }}
          onClose={() => setConfirming(null)}
        />
      ) : null}
    </>
  );
}
