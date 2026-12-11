import { describe, expect, it } from 'vitest';

import {
  ACTIVITY_PAGE_STORAGE_KEY,
  initialGamesPageOf,
  initialStudioPageOf,
  launchStampOf,
  loadRestorableActivityPage,
  MAX_STORED_SCOPES,
  phaseOfSavedPage,
  SAME_CHANNEL_FALLBACK_TTL_MS,
  SAME_INSTANCE_TTL_MS,
  saveActivityPage,
  savedPageOfPhase,
  validateServerSettingsPath,
  validateUserSettingsPath,
  type ActivityLaunchStamp,
  type ActivityPageScope,
  type ActivityPageStorage,
  type SavedActivityPage,
} from './page';


function memoryStorage(): ActivityPageStorage {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

const SCOPE: ActivityPageScope = {
  instanceId: 'i-1',
  channelId: 'ch-1',
  guildId: 'g-1',
  appChannel: false,
};

const STAMP: ActivityLaunchStamp = {
  customId: null,
  launchStoredAt: 1_700_000_000,
};


describe('launchStampOf', () => {
  it('extracts trimmed customId and finite stored_at', () => {
    expect(launchStampOf('  invite:abc  ', {stored_at: 1234.5})).toEqual({
      customId: 'invite:abc',
      launchStoredAt: 1234.5,
    });
  });

  it('normalizes empty or invalid inputs to null', () => {
    expect(launchStampOf('   ', {stored_at: Number.NaN})).toEqual({customId: null, launchStoredAt: null});
    expect(launchStampOf(undefined, null)).toEqual({customId: null, launchStoredAt: null});
  });
});


describe('path validators', () => {
  it('accepts valid server settings paths for the matching guild only', () => {
    expect(validateServerSettingsPath('123', '/dashboard/communities/123')).toBe('/dashboard/communities/123');
    expect(validateServerSettingsPath('123', '/dashboard/communities/123/discord/music?view=tabletop')).toBe('/dashboard/communities/123/discord/music?view=tabletop');
    expect(validateServerSettingsPath('123', '/dashboard/communities/123?tab=1')).toBe('/dashboard/communities/123?tab=1');
    expect(validateServerSettingsPath('123', '/dashboard/communities/1234')).toBeUndefined();
    expect(validateServerSettingsPath('123', '/dashboard/communities/999/discord/music')).toBeUndefined();
    expect(validateServerSettingsPath('123', '/dashboard/servers/123')).toBeUndefined();
    expect(validateServerSettingsPath('123', '/leave')).toBeUndefined();
    expect(validateServerSettingsPath('123', '/dashboard')).toBeUndefined();
  });

  it('accepts valid user settings paths and rejects excluded routes', () => {
    expect(validateUserSettingsPath('/dashboard')).toBe('/dashboard');
    expect(validateUserSettingsPath('/dashboard/settings')).toBe('/dashboard/settings');
    expect(validateUserSettingsPath('/dashboard/tags?page=2')).toBe('/dashboard/tags?page=2');
    expect(validateUserSettingsPath('/dashboard/premium')).toBeUndefined();
    expect(validateUserSettingsPath('/dashboard/premium/checkout')).toBeUndefined();
    expect(validateUserSettingsPath('/dashboard/communities')).toBeUndefined();
    expect(validateUserSettingsPath('/dashboard/communities/123')).toBeUndefined();
    expect(validateUserSettingsPath('/dashboard/servers')).toBeUndefined();
    expect(validateUserSettingsPath('/dashboard/servers/123')).toBeUndefined();
    expect(validateUserSettingsPath('/leave')).toBeUndefined();
    expect(validateUserSettingsPath('/games')).toBeUndefined();
  });
});


describe('initialGamesPageOf and savedPageOfPhase', () => {
  it('maps GamesLaunch variants to initial GamesSavedPage', () => {
    for (const launch of [{screen: 'room', roomId: 'r-1', backTo: 'activity'}, {screen: 'rooms', backTo: 'activity'}] as const) {
      expect(initialGamesPageOf(launch)).toEqual(launch);
    }
    expect(initialGamesPageOf({screen: 'tab'})).toEqual({screen: 'tab'});
    expect(initialGamesPageOf({screen: 'rooms', game: 'chess', notice: 'gone'})).toEqual({screen: 'rooms', game: 'chess'});
    expect(initialGamesPageOf({screen: 'room', roomId: 'r-1'})).toEqual({screen: 'room', roomId: 'r-1'});
    expect(initialGamesPageOf({screen: 'carry', carry: {difficulty: 'hard', has_flag: true}})).toEqual({
      screen: 'carry',
      carry: {difficulty: 'hard', has_flag: true},
    });
    expect(initialGamesPageOf({screen: 'solo', game: 'hold_line'})).toEqual({screen: 'screen', kind: 'hold_line'});
    expect(initialGamesPageOf({screen: 'linux', sessionId: 's-1'})).toEqual({screen: 'linux', sessionId: 's-1'});
    expect(initialGamesPageOf({screen: 'play', game: 'drop_four'})).toEqual({screen: 'tab'});
    expect(initialGamesPageOf({screen: 'restore', page: {screen: 'screen', kind: 'retro'}})).toEqual({
      screen: 'screen',
      kind: 'retro',
    });
  });

  it('maps Activity phases and strips transient fields', () => {
    expect(savedPageOfPhase({kind: 'loading', step: 'sdk'})).toBeNull();
    expect(savedPageOfPhase({kind: 'failed', message: 'editor.activity.failed'})).toBeNull();
    expect(savedPageOfPhase({kind: 'choice', notice: 'expired'})).toEqual({kind: 'choice'});
    expect(savedPageOfPhase({kind: 'studio_frame', launch: {screen: 'lobbies', notice: 'kicked'}})).toEqual({
      kind: 'studio_frame',
      page: {screen: 'lobbies'},
    });
    expect(savedPageOfPhase({kind: 'studio_frame', launch: {screen: 'editor', documentId: 'doc-1', solo: false, fill: true}})).toEqual({
      kind: 'studio_frame',
      page: {screen: 'editor', documentId: 'doc-1', solo: false},
    });
    // what the studio half reported wins over its launch
    expect(
      savedPageOfPhase(
        {kind: 'studio_frame', launch: {screen: 'lobbies'}},
        {studioPage: {screen: 'start', mode: 'password'}},
      ),
    ).toEqual({kind: 'studio_frame', page: {screen: 'start', mode: 'password'}});
    expect(
      savedPageOfPhase(
        {kind: 'server_settings', guildId: '123', initialTab: 'music'},
        {settingsPath: '/dashboard/communities/123/discord/music?view=tabletop'},
      ),
    ).toEqual({kind: 'server_settings', guildId: '123', path: '/dashboard/communities/123/discord/music?view=tabletop'});
    expect(
      savedPageOfPhase({kind: 'user_settings'}, {settingsPath: '/dashboard/premium'}),
    ).toEqual({kind: 'user_settings'});
    expect(
      savedPageOfPhase(
        {kind: 'games_frame', launch: {screen: 'tab'}},
        {gamesPage: {screen: 'room', roomId: 'rm-9', watch: true, game: 'chess'}},
      ),
    ).toEqual({kind: 'games_frame', page: {screen: 'room', roomId: 'rm-9', watch: true, game: 'chess'}});
  });
});


describe('initialStudioPageOf', () => {
  it('preserves the Activity home destination before the Studio frame reports its page', () => {
    const room = {screen: 'editor', documentId: 'd', solo: false, backTo: 'activity'} as const;
    expect(initialStudioPageOf(room)).toEqual(room);
    const start = {screen: 'start', mode: 'public', backTo: 'activity'} as const;
    expect(initialStudioPageOf(start)).toEqual(start);
  });

  it('is the screen of each StudioLaunch, never its notice or questions', () => {
    expect(initialStudioPageOf({screen: 'lobbies', notice: 'gone'})).toEqual({screen: 'lobbies'});
    expect(initialStudioPageOf({screen: 'start', mode: 'solo'})).toEqual({screen: 'start', mode: 'solo'});
    expect(initialStudioPageOf({screen: 'editor', documentId: 'd-1', solo: true, fill: true})).toEqual({screen: 'editor', documentId: 'd-1', solo: true});
    // launched on something: a new edit for everyone
    expect(initialStudioPageOf({screen: 'template', code: 'AbC'})).toEqual({screen: 'start', mode: 'public'});
    expect(initialStudioPageOf({screen: 'media', url: 'https://cdn.nsb.gg/a.png', surface: 'edit_media'})).toEqual({screen: 'start', mode: 'public'});
  });
});


describe('phaseOfSavedPage', () => {
  it('hands a saved studio page back to the studio half as its launch', () => {
    expect(phaseOfSavedPage({kind: 'studio_frame', page: {screen: 'editor', documentId: 'doc-9', solo: false}}, 'g-1')).toEqual({
      kind: 'studio_frame',
      launch: {screen: 'editor', documentId: 'doc-9', solo: false},
    });
    expect(phaseOfSavedPage({kind: 'studio_frame', page: {screen: 'start', mode: 'solo'}}, null)).toEqual({
      kind: 'studio_frame',
      launch: {screen: 'start', mode: 'solo'},
    });
  });

  it('restores the games half, the choice and the settings, a server\'s only in that server', () => {
    expect(phaseOfSavedPage({kind: 'games_frame', page: {screen: 'rooms'}}, 'g-1')).toEqual({kind: 'games_frame', launch: {screen: 'restore', page: {screen: 'rooms'}}});
    expect(phaseOfSavedPage({kind: 'choice'}, null)).toEqual({kind: 'choice'});
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123', path: '/dashboard/communities/123/discord/music'}, '123')).toEqual({
      kind: 'server_settings',
      guildId: '123',
      initialPath: '/dashboard/communities/123/discord/music',
    });
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123', path: '/dashboard/communities/123/discord/music?view=tabletop'}, null, '123')).toEqual({
      kind: 'server_settings',
      guildId: '123',
      initialPath: '/dashboard/communities/123/discord/music?view=tabletop',
    });
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123', path: '/dashboard/communities/123/discord/music?view=tabletop'}, '999', '123')).toEqual({
      kind: 'server_settings',
      guildId: '123',
      initialPath: '/dashboard/communities/123/discord/music?view=tabletop',
    });
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123'}, '999', '888')).toBeNull();
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123'}, '999')).toBeNull();
    expect(phaseOfSavedPage({kind: 'server_settings', guildId: '123'}, null)).toBeNull();
    expect(phaseOfSavedPage({kind: 'user_settings', path: '/dashboard/premium'}, null)).toEqual({kind: 'user_settings', initialPath: undefined});
  });
});


describe('saveActivityPage and loadRestorableActivityPage', () => {
  it('restores by exact instanceId within SAME_INSTANCE_TTL_MS', () => {
    const storage = memoryStorage();
    const page: SavedActivityPage = {kind: 'studio_frame', page: {screen: 'editor', documentId: 'doc-42', solo: true}};
    saveActivityPage({scope: SCOPE, stamp: STAMP, page}, 10_000, storage);

    const restored = loadRestorableActivityPage(
      {scope: SCOPE, stamp: STAMP, hasPendingJoin: false},
      10_000 + SAME_INSTANCE_TTL_MS - 1,
      storage,
    );
    expect(restored).toEqual({
      page,
      matchedBy: 'instance',
      ageMs: SAME_INSTANCE_TTL_MS - 1,
    });
  });

  it('expires exact instanceId match after SAME_INSTANCE_TTL_MS', () => {
    const storage = memoryStorage();
    saveActivityPage({scope: SCOPE, stamp: STAMP, page: {kind: 'studio_frame', page: {screen: 'lobbies'}}}, 10_000, storage);

    expect(
      loadRestorableActivityPage(
        {scope: SCOPE, stamp: STAMP, hasPendingJoin: false},
        10_000 + SAME_INSTANCE_TTL_MS + 1,
        storage,
      ),
    ).toBeNull();
  });

  it('restores via channel fallback on solo pop-out when instanceId changes within 45s', () => {
    const storage = memoryStorage();
    const page: SavedActivityPage = {kind: 'games_frame', page: {screen: 'screen', kind: 'hold_line'}};
    saveActivityPage({scope: SCOPE, stamp: STAMP, page}, 10_000, storage);

    const poppedScope: ActivityPageScope = {...SCOPE, instanceId: 'i-popped-out'};
    expect(
      loadRestorableActivityPage(
        {scope: poppedScope, stamp: STAMP, hasPendingJoin: false},
        10_000 + SAME_CHANNEL_FALLBACK_TTL_MS,
        storage,
      ),
    ).toEqual({
      page,
      matchedBy: 'channel',
      ageMs: SAME_CHANNEL_FALLBACK_TTL_MS,
    });

    expect(
      loadRestorableActivityPage(
        {scope: poppedScope, stamp: STAMP, hasPendingJoin: false},
        10_000 + SAME_CHANNEL_FALLBACK_TTL_MS + 1,
        storage,
      ),
    ).toBeNull();
  });

  it('does not use channel fallback when channelId is null or appChannel/guildId differs', () => {
    const storage = memoryStorage();
    saveActivityPage(
      {scope: {instanceId: 'i-1', channelId: null, guildId: 'g-1', appChannel: false}, stamp: STAMP, page: {kind: 'studio_frame', page: {screen: 'lobbies'}}},
      10_000,
      storage,
    );
    expect(
      loadRestorableActivityPage(
        {scope: {instanceId: 'i-2', channelId: null, guildId: 'g-1', appChannel: false}, stamp: STAMP, hasPendingJoin: false},
        12_000,
        storage,
      ),
    ).toBeNull();

    saveActivityPage({scope: SCOPE, stamp: STAMP, page: {kind: 'studio_frame', page: {screen: 'lobbies'}}}, 10_000, storage);
    expect(
      loadRestorableActivityPage(
        {scope: {...SCOPE, instanceId: 'i-2', appChannel: true}, stamp: STAMP, hasPendingJoin: false},
        12_000,
        storage,
      ),
    ).toBeNull();
  });

  it('skips restore when hasPendingJoin is true', () => {
    const storage = memoryStorage();
    saveActivityPage({scope: SCOPE, stamp: STAMP, page: {kind: 'studio_frame', page: {screen: 'lobbies'}}}, 10_000, storage);

    expect(
      loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: true}, 12_000, storage),
    ).toBeNull();
  });

  it('respects customId and launchStoredAt precedence on pop-out vs new launches', () => {
    const storage = memoryStorage();
    const stamp: ActivityLaunchStamp = {customId: 'play:chess', launchStoredAt: 1_700_000_000};
    const page: SavedActivityPage = {kind: 'games_frame', page: {screen: 'room', roomId: 'r-5'}};
    saveActivityPage({scope: SCOPE, stamp, page}, 10_000, storage);

    // Same customId restores
    expect(loadRestorableActivityPage({scope: SCOPE, stamp, hasPendingJoin: false}, 12_000, storage)?.page).toEqual(page);
    // Stripped customId on pop-out restores
    expect(
      loadRestorableActivityPage(
        {scope: SCOPE, stamp: {customId: null, launchStoredAt: 1_700_000_000}, hasPendingJoin: false},
        12_000,
        storage,
      )?.page,
    ).toEqual(page);
    // New explicit customId cancels restore
    expect(
      loadRestorableActivityPage(
        {scope: SCOPE, stamp: {customId: 'invite:new', launchStoredAt: 1_700_000_000}, hasPendingJoin: false},
        12_000,
        storage,
      ),
    ).toBeNull();
    // Newer bot launch cancels restore
    expect(
      loadRestorableActivityPage(
        {scope: SCOPE, stamp: {customId: null, launchStoredAt: 1_700_000_005}, hasPendingJoin: false},
        12_000,
        storage,
      ),
    ).toBeNull();
  });

  it('restores every studio page, and drops a saved studio page that is not one', () => {
    const pages: Array<SavedActivityPage> = [
      {kind: 'studio_frame', page: {screen: 'lobbies'}},
      {kind: 'studio_frame', page: {screen: 'start', mode: 'password'}},
      {kind: 'studio_frame', page: {screen: 'editor', documentId: 'doc-7', solo: false}},
    ];
    for (const page of pages) {
      const storage = memoryStorage();
      saveActivityPage({scope: SCOPE, stamp: STAMP, page}, 10_000, storage);
      expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 12_000, storage)?.page).toEqual(page);
    }
    for (const bad of [
      {screen: 'start', mode: 'everyone'},
      {screen: 'editor', documentId: '', solo: false},
      {screen: 'editor', documentId: 'doc-7'},
      {screen: 'template', code: 'AbC'},
      null,
    ]) {
      const storage = memoryStorage();
      storage.setItem(ACTIVITY_PAGE_STORAGE_KEY, JSON.stringify([{scope: SCOPE, stamp: STAMP, page: {kind: 'studio_frame', page: bad}, savedAt: 10_000}]));
      expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 12_000, storage), JSON.stringify(bad)).toBeNull();
    }
    // the editor's old pages, saved before the studio half
    const storage = memoryStorage();
    storage.setItem(ACTIVITY_PAGE_STORAGE_KEY, JSON.stringify([{scope: SCOPE, stamp: STAMP, page: {kind: 'lobbies'}, savedAt: 10_000}]));
    expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 12_000, storage)).toBeNull();
  });

  it('restores every fish page, and drops a malformed fish page', () => {
    const pages: Array<SavedActivityPage> = [
      {kind: 'fish_frame', page: {screen: 'cove'}},
      {kind: 'fish_frame', page: {screen: 'room', roomId: 'cove-7', invitedOnly: true}},
    ];
    for (const page of pages) {
      const storage = memoryStorage();
      saveActivityPage({scope: SCOPE, stamp: STAMP, page}, 10_000, storage);
      expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 12_000, storage)?.page).toEqual(page);
    }
    for (const bad of [
      {screen: 'room', roomId: ''},
      {screen: 'unknown'},
      null,
    ]) {
      const storage = memoryStorage();
      storage.setItem(ACTIVITY_PAGE_STORAGE_KEY, JSON.stringify([{scope: SCOPE, stamp: STAMP, page: {kind: 'fish_frame', page: bad}, savedAt: 10_000}]));
      expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 12_000, storage)).toBeNull();
    }
  });

  it('handles corrupted JSON, throwing storage, and prunes to MAX_STORED_SCOPES', () => {
    const storage = memoryStorage();
    storage.setItem(ACTIVITY_PAGE_STORAGE_KEY, '{not-json');
    expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 10_000, storage)).toBeNull();

    for (let i = 0; i < MAX_STORED_SCOPES + 3; i += 1) {
      saveActivityPage(
        {
          scope: {instanceId: `i-${i}`, channelId: `ch-${i}`, guildId: 'g-1', appChannel: false},
          stamp: STAMP,
          page: {kind: 'choice'},
        },
        10_000 + i,
        storage,
      );
    }
    const stored = JSON.parse(storage.getItem(ACTIVITY_PAGE_STORAGE_KEY) ?? '[]') as Array<unknown>;
    expect(stored).toHaveLength(MAX_STORED_SCOPES);

    const throwing: ActivityPageStorage = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(() => saveActivityPage({scope: SCOPE, stamp: STAMP, page: {kind: 'choice'}}, 10_000, throwing)).not.toThrow();
    expect(loadRestorableActivityPage({scope: SCOPE, stamp: STAMP, hasPendingJoin: false}, 10_000, throwing)).toBeNull();
  });
});
