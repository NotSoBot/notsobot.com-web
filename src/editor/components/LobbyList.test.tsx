import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';

import type { EditorApi, EditorHost } from '../api';
import type { EditorRoom, RoomMember } from '../room';
import type { EditorCatalogue, EditorLobby } from '../types';
import { LobbyList } from './LobbyList';


const catalogue: EditorCatalogue = {
  effects: [
    {id: 'deepfry', group: 'distort', name: 'Deepfry', kinds: ['image'], params: [], temporal: false, ml: false, command_id: null, thumbnail: null},
    {id: 'vaporwave', group: 'style', name: 'Vaporwave', kinds: ['image'], params: [], temporal: false, ml: false, command_id: null, thumbnail: null},
  ],
  groups: ['style', 'distort'],
  limits: {max_stroke_points: 100, max_strokes: 20, max_text_length: 200},
  version: 1,
};

const members: Array<RoomMember> = [
  {user_id: 'u1', username: 'alice', avatar_url: null, screen: 'editor', editing: 'room-pub'},
  {user_id: 'u2', username: 'bob', avatar_url: null, screen: 'editor', editing: 'room-lock'},
];

const publicLobby: EditorLobby = {
  id: 'room-pub',
  name: 'Friday fry',
  filename: 'cat.png',
  creator: {user_id: 'u1', username: 'alice', avatar_url: null},
  kind: 'image',
  steps: ['deepfry', 'vaporwave'],
  editors: [members[0]],
  limit: 10,
  locked: false,
  watch_only: false,
  preview: null,
  user_id: 'u1',
  created: 200,
};

const lockedLobby: EditorLobby = {
  id: 'room-lock',
  name: 'Secret stash',
  filename: null,
  creator: {user_id: 'u2', username: 'bob', avatar_url: null},
  kind: 'image',
  steps: [],
  editors: [members[1]],
  limit: 10,
  locked: true,
  watch_only: true,
  preview: null,
  user_id: 'u2',
  created: 100,
};

function makeRoom(you = 'u3'): EditorRoom {
  return {
    you,
    members,
    moderator: false,
    subscribe: () => () => undefined,
  } as unknown as EditorRoom;
}

function makeHost(lobbies: Array<EditorLobby>, failOnce = false): {host: EditorHost, activityMock: ReturnType<typeof vi.fn>} {
  let failed = false;
  const activityMock = vi.fn(async () => {
    if (failOnce && !failed) {
      failed = true;
      throw new Error('offline');
    }
    return {
      instance_id: 'inst-1',
      guild_id: 'guild-1',
      channel_id: 'chan-1',
      users: ['u1', 'u2', 'u3'],
      launch: null,
      lobbies,
      owner: false,
      locales: {setting: null, server_setting: null, server_discord: null},
    };
  });
  const api: Pick<EditorApi, 'effects' | 'activity'> = {
    effects: async () => catalogue,
    activity: activityMock,
  };
  return {
    host: {api: api as EditorApi, errorOf: () => null, premiumUrl: '/premium', templateUrl: (code) => code},
    activityMock,
  };
}

let root: Root | null = null;
let container: HTMLElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

async function renderBrowser(options: {
  lobbies?: Array<EditorLobby>,
  failOnce?: boolean,
  onJoin?: (id: string, password?: string) => Promise<{result: 'ok' | 'wrong' | 'locked' | 'full' | 'kicked' | 'gone'}>,
} = {}) {
  const lobbies = options.lobbies ?? [publicLobby, lockedLobby];
  const { host, activityMock } = makeHost(lobbies, options.failOnce);
  const room = makeRoom();
  const onJoin = options.onJoin ?? vi.fn(async () => ({result: 'ok' as const}));
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <LobbyList
        host={host}
        room={room}
        instanceId='inst-1'
        initial={options.failOnce ? [] : lobbies}
        onJoin={onJoin}
        onNew={() => undefined}
        onSolo={() => undefined}
      />,
    );
  });
  return {activityMock, onJoin};
}

describe('LobbyList', () => {
  it('opens a modal to unlock a password room without shifting cards', async () => {
    const onJoin = vi.fn(async (_id: string, password?: string) => (password === '1234' ? {result: 'ok' as const} : {result: 'wrong' as const}));
    await renderBrowser({onJoin});

    const lockedCard = container!.querySelector('[data-lobby-id="room-lock"]')!;
    const joinBtn = lockedCard.querySelector<HTMLButtonElement>('button.btn')!;
    await act(async () => {
      joinBtn.click();
    });

    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog).not.toBeNull();
    // inline password form must not live inside the card
    expect(lockedCard.querySelector('input[type="password"]')).toBeNull();

    const input = dialog.querySelector<HTMLInputElement>('input[type="password"]')!;
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
      setter.call(input, '1234');
      input.dispatchEvent(new Event('input', {bubbles: true}));
    });
    await act(async () => {
      dialog.querySelector('form')!.dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
    });

    expect(onJoin).toHaveBeenCalledWith('room-lock', '1234');
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });

  it('shows empty state when no rooms exist and retries on fetch failure', async () => {
    const { activityMock } = await renderBrowser({lobbies: [], failOnce: true});
    expect(container!.querySelector('[data-state="failed"]')).not.toBeNull();

    const retryBtn = container!.querySelector<HTMLButtonElement>('[role="alert"] button')!;
    await act(async () => {
      retryBtn.click();
    });

    expect(activityMock).toHaveBeenCalledTimes(2);
    expect(container!.querySelector('[data-state="ready"]')).not.toBeNull();
    expect(container!.textContent).toContain('editor.session.no_lobbies_title');
  });

  it('filters by search and clears filters cleanly', async () => {
    await renderBrowser();
    const searchInput = container!.querySelector<HTMLInputElement>('input[type="search"]')!;
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
      setter.call(searchInput, 'Vaporwave');
      searchInput.dispatchEvent(new Event('input', {bubbles: true}));
    });
    expect(container!.querySelectorAll('[data-lobby-id]').length).toBe(1);
    expect(container!.querySelector('[data-lobby-id="room-pub"]')).not.toBeNull();

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
      setter.call(searchInput, 'nonexistent');
      searchInput.dispatchEvent(new Event('input', {bubbles: true}));
    });
    expect(container!.querySelectorAll('[data-lobby-id]').length).toBe(0);
    const clearBtn = Array.from(container!.querySelectorAll('button')).find((btn) => btn.textContent?.includes('editor.session.clear_filters'))!;
    await act(async () => {
      clearBtn.click();
    });
    expect(container!.querySelectorAll('[data-lobby-id]').length).toBe(2);
  });
});
