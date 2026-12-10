import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';
import type { RoomEvent, RoomMember } from '@/editor/room';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';

import { DIRECT_INVITE_TOAST_MS, DirectInviteToastHost } from './DirectInviteToastHost';


let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeAll(async () => {
  setActiveLanguage('en', await loadDictionary('en'));
  await loadDashboardText();
});

beforeEach(() => {
  vi.useFakeTimers();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  if (root) {
    act(() => root!.unmount());
    root = null;
  }
  container?.remove();
  container = null;
  vi.useRealTimers();
});

function fakeRoom(members: Array<RoomMember> = [{user_id: '100', username: 'you', avatar_url: null}]) {
  const listeners = new Set<(event: RoomEvent) => void>();
  return {
    you: '100',
    members,
    emit(event: RoomEvent) {
      for (const fn of [...listeners]) {
        fn(event);
      }
    },
    subscribe(fn: (event: RoomEvent) => void) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
    sendMessage: () => true,
  };
}

describe('DirectInviteToastHost', () => {
  it('stacks newest on top up to three, mutes a sender for the session, and auto-expires after 30s', () => {
    const room = fakeRoom();
    const joined: Array<string> = [];
    act(() => {
      root!.render(createElement(DirectInviteToastHost, {room, lobbies: [], onJoinInvite: (code) => joined.push(code)}));
    });

    for (let i = 1; i <= 4; i++) {
      act(() => {
        room.emit({
          t: 'invite_received',
          code: `code0000000${i}`,
          kind: 'game',
          room_id: `r-${i}`,
          name: `Room ${i}`,
          game: 'chess',
          game_name: 'Chess',
          locked: false,
          watch_only: false,
          inviter: {user_id: `u-${i}`, username: `player${i}`, avatar_url: null},
          expires_at: Date.now() + 86_400_000,
        });
      });
    }

    const codes = () => [...document.querySelectorAll<HTMLElement>('[data-invite-toast]')].map((el) => el.getAttribute('data-invite-toast'));
    // Newest on top, capped at 3 shown
    expect(codes()).toEqual(['code00000004', 'code00000003', 'code00000002']);

    // Mute player4 -> removes player4's toast (bringing code00000001 into the 3-slot view) and ignores future invites from u-4
    const muteBtn = [...document.querySelectorAll<HTMLButtonElement>('[data-invite-toast="code00000004"] button')].find((b) => b.textContent?.includes('Mute'))!;
    act(() => muteBtn.click());
    expect(codes()).toEqual(['code00000003', 'code00000002', 'code00000001']);

    act(() => {
      room.emit({
        t: 'invite_received',
        code: 'code00000099',
        kind: 'game',
        room_id: 'r-99',
        name: 'Spam',
        game: 'chess',
        game_name: 'Chess',
        locked: false,
        watch_only: false,
        inviter: {user_id: 'u-4', username: 'player4', avatar_url: null},
        expires_at: Date.now() + 86_400_000,
      });
    });
    expect(codes()).toEqual(['code00000003', 'code00000002', 'code00000001']);

    // Join immediately when not currently in any room
    const joinBtn = [...document.querySelectorAll<HTMLButtonElement>('[data-invite-toast="code00000003"] button')].find((b) => b.textContent === 'Join')!;
    act(() => joinBtn.click());
    expect(joined).toEqual(['code00000003']);

    // Auto-expires remaining toasts after 30s
    act(() => {
      vi.advanceTimersByTime(DIRECT_INVITE_TOAST_MS + 200);
    });
    expect(codes()).toEqual([]);
  });

  it('asks before leaving when the recipient is already in a room', () => {
    const room = fakeRoom([
      {user_id: '100', username: 'you', avatar_url: null, playing: {room_id: 'current-pool', game: 'pool'}},
    ]);
    const joined: Array<string> = [];
    act(() => {
      root!.render(createElement(DirectInviteToastHost, {room, lobbies: [], onJoinInvite: (code) => joined.push(code)}));
    });

    act(() => {
      room.emit({
        t: 'invite_received',
        code: 'codeChess123',
        kind: 'game',
        room_id: 'other-chess',
        name: 'Friday Club',
        game: 'chess',
        game_name: 'Chess',
        locked: true,
        watch_only: false,
        inviter: {user_id: '202', username: 'beebo', avatar_url: null},
        expires_at: Date.now() + 86_400_000,
      });
    });

    const joinBtn = [...document.querySelectorAll<HTMLButtonElement>('[data-invite-toast="codeChess123"] button')].find((b) => b.textContent === 'Join')!;
    act(() => joinBtn.click());
    // Not joined yet: confirmation dialog is up
    expect(joined).toEqual([]);
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog?.textContent).toContain('Leave Pool and join?');

    const confirmBtn = [...dialog!.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent === 'Join')!;
    act(() => confirmBtn.click());
    expect(joined).toEqual(['codeChess123']);
  });
});
