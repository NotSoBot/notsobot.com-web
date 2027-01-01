import { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { renderHook, unmountAll } from '@/test/renderHook';


// the module keeps its copy and its storage listener at module level: a fresh one per test
type Prefs = typeof import('./activityPrefs');
const KEY = 'nsb.activity.prefs';

async function load(): Promise<Prefs> {
  vi.resetModules();
  return await import('./activityPrefs');
}

// the other half's page (the games half, same origin) saving: storage changes, then this page hears of it
function saveFromOtherPage(value: string | null): void {
  if (value === null) {
    window.localStorage.removeItem(KEY);
  } else {
    window.localStorage.setItem(KEY, value);
  }
  window.dispatchEvent(new StorageEvent('storage', {key: KEY, newValue: value}));
}

beforeEach(() => {
  window.localStorage.clear();
  delete document.documentElement.dataset.motion;
});

afterEach(() => {
  unmountAll();
  window.localStorage.clear();
});


describe('activityPrefs', () => {
  it('reads what was saved, and the defaults for what is missing or not ours', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({lobbyRules: 'never', guideDots: 'yes'}));
    const { activityPrefs } = await load();
    expect(activityPrefs()).toEqual({showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true, lobbyRules: 'never', guideDots: true, lessMotion: false, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: 35, vibration: true, cupTossThrowStyle: 'flick', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: 150, playerColor: null, playerIcon: null});
  });

  it('keeps music off when saved false, and clamps musicVolume to 0-100 with default 35', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({music: false, musicVolume: 64.4}));
    const first = (await load()).activityPrefs();
    expect(first.music).toBe(false);
    expect(first.musicVolume).toBe(64);
    window.localStorage.setItem(KEY, JSON.stringify({music: 'no', musicVolume: 145}));
    const second = (await load()).activityPrefs();
    expect(second.music).toBe(true);
    expect(second.musicVolume).toBe(100);
    window.localStorage.setItem(KEY, JSON.stringify({musicVolume: -10}));
    expect((await load()).activityPrefs().musicVolume).toBe(0);
    window.localStorage.setItem(KEY, JSON.stringify({musicVolume: 'quiet'}));
    expect((await load()).activityPrefs().musicVolume).toBe(35);
  });

  it('keeps vibration off when saved false, and defaults to true for non-booleans', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({vibration: false}));
    expect((await load()).activityPrefs().vibration).toBe(false);
    window.localStorage.setItem(KEY, JSON.stringify({vibration: 'off'}));
    expect((await load()).activityPrefs().vibration).toBe(true);
  });

  it('reads a saved volume inside 0-100, whole, and the default for one that isn’t a number', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({volume: 140}));
    expect((await load()).activityPrefs().volume).toBe(100);
    window.localStorage.setItem(KEY, JSON.stringify({volume: -3}));
    expect((await load()).activityPrefs().volume).toBe(0);
    window.localStorage.setItem(KEY, JSON.stringify({volume: 37.6}));
    expect((await load()).activityPrefs().volume).toBe(38);
    window.localStorage.setItem(KEY, JSON.stringify({volume: 'loud'}));
    expect((await load()).activityPrefs().volume).toBe(100);
  });

  it('keeps Cup Toss\' throw style, flick unless it\'s pull', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({cupTossThrowStyle: 'pull'}));
    expect((await load()).activityPrefs().cupTossThrowStyle).toBe('pull');
    window.localStorage.setItem(KEY, JSON.stringify({cupTossThrowStyle: 'yeet'}));
    expect((await load()).activityPrefs().cupTossThrowStyle).toBe('flick');
  });

  it.each(['pull', 'bar'])('ignores the old Pool shot setting %s and keeps unrelated preferences', async (poolShot) => {
    window.localStorage.setItem(KEY, JSON.stringify({poolShot, volume: 37}));
    const { activityPrefs, setActivityPrefs } = await load();
    expect(activityPrefs()).not.toHaveProperty('poolShot');
    expect(activityPrefs().volume).toBe(37);
    setActivityPrefs({music: false});
    expect(JSON.parse(window.localStorage.getItem(KEY)!)).not.toHaveProperty('poolShot');
  });

  it('keeps connectionStats, high unless always or off, and clamps connectionPingThreshold to 50-500', async () => {
    expect((await load()).activityPrefs().connectionStats).toBe('high');
    expect((await load()).activityPrefs().connectionPingThreshold).toBe(150);
    window.localStorage.setItem(KEY, JSON.stringify({connectionStats: 'always', connectionPingThreshold: 25}));
    expect((await load()).activityPrefs().connectionStats).toBe('always');
    expect((await load()).activityPrefs().connectionPingThreshold).toBe(50);
    window.localStorage.setItem(KEY, JSON.stringify({connectionStats: 'off', connectionPingThreshold: 999}));
    expect((await load()).activityPrefs().connectionStats).toBe('off');
    expect((await load()).activityPrefs().connectionPingThreshold).toBe(500);
    window.localStorage.setItem(KEY, JSON.stringify({connectionStats: 'invalid', connectionPingThreshold: 123.6}));
    expect((await load()).activityPrefs().connectionStats).toBe('high');
    expect((await load()).activityPrefs().connectionPingThreshold).toBe(124);
    window.localStorage.setItem(KEY, JSON.stringify({connectionPingThreshold: 'fast'}));
    expect((await load()).activityPrefs().connectionPingThreshold).toBe(150);
  });

  it('a value that is not json reads as the defaults', async () => {
    window.localStorage.setItem(KEY, '{nope');
    const { activityPrefs, DEFAULT_ACTIVITY_PREFS } = await load();
    expect(activityPrefs()).toEqual(DEFAULT_ACTIVITY_PREFS);
  });

  it('a change goes onto what the other page saved since, not this page\'s first read', async () => {
    const { activityPrefs, setActivityPrefs } = await load();
    expect(activityPrefs().lessMotion).toBe(false);
    // the games half turned on Less motion without this page hearing of it
    window.localStorage.setItem(KEY, JSON.stringify({lobbyRules: 'until_played', guideDots: true, lessMotion: true}));
    setActivityPrefs({guideDots: false});
    expect(JSON.parse(window.localStorage.getItem(KEY)!)).toEqual({showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true, lobbyRules: 'until_played', guideDots: false, lessMotion: true, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: 35, vibration: true, cupTossThrowStyle: 'flick', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: 150, playerColor: null, playerIcon: null});
  });

  it('the other page saving is read again, re-renders what shows them and applies its Less motion', async () => {
    const { useActivityPrefs } = await load();
    const { result } = renderHook(() => useActivityPrefs());
    expect(result.current.lessMotion).toBe(false);
    act(() => saveFromOtherPage(JSON.stringify({lobbyRules: 'always', guideDots: true, lessMotion: true})));
    expect(result.current).toEqual({showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true, lobbyRules: 'always', guideDots: true, lessMotion: true, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: 35, vibration: true, cupTossThrowStyle: 'flick', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: 150, playerColor: null, playerIcon: null});
    expect(document.documentElement.dataset.motion).toBe('reduce');
  });

  it('another key changing leaves the copy alone', async () => {
    const { activityPrefs } = await load();
    const before = activityPrefs();
    window.dispatchEvent(new StorageEvent('storage', {key: 'nsb.activity.other', newValue: '1'}));
    expect(activityPrefs()).toBe(before);
  });

  it('storage that refuses writes keeps every change of the visit', async () => {
    const { activityPrefs, setActivityPrefs } = await load();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    setActivityPrefs({lessMotion: true});
    setActivityPrefs({guideDots: false});
    expect(activityPrefs()).toEqual({showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true, lobbyRules: 'until_played', guideDots: false, lessMotion: true, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: 35, vibration: true, cupTossThrowStyle: 'flick', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: 150, playerColor: null, playerIcon: null});
  });

  it('storage that cannot be read at all keeps the defaults and the visit\'s changes', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    const { activityPrefs, setActivityPrefs, DEFAULT_ACTIVITY_PREFS } = await load();
    expect(activityPrefs()).toEqual(DEFAULT_ACTIVITY_PREFS);
    setActivityPrefs({lobbyRules: 'never'});
    setActivityPrefs({lessMotion: true});
    expect(activityPrefs()).toEqual({showChat: true, chatPreviews: true, showReactions: true, reactionSounds: true, lobbyRules: 'never', guideDots: true, lessMotion: true, fourColourSuits: false, autoDone: true, backgammonAutoRoll: false, backgammonAutoForced: true, sound: true, volume: 100, voice: true, music: true, musicVolume: 35, vibration: true, cupTossThrowStyle: 'flick', dartsThrowStyle: 'flick', dartsCheckoutHint: true, starClusterBallRollStyle: 'sling', bowlingRollStyle: 'flick', cornholeThrowStyle: 'flick', connectionStats: 'high', connectionPingThreshold: 150, playerColor: null, playerIcon: null});
  });

  it('preserves valid playerColor and playerIcon saved by the games half and resets invalid ones to null', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({playerColor: 'seat_ink.jade', playerIcon: 'player_icon.trophy'}));
    const { activityPrefs, setActivityPrefs } = await load();
    expect(activityPrefs().playerColor).toBe('seat_ink.jade');
    expect(activityPrefs().playerIcon).toBe('player_icon.trophy');
    setActivityPrefs({guideDots: false});
    const saved = JSON.parse(window.localStorage.getItem(KEY)!);
    expect(saved.guideDots).toBe(false);
    expect(saved.playerColor).toBe('seat_ink.jade');
    expect(saved.playerIcon).toBe('player_icon.trophy');

    window.localStorage.setItem(KEY, JSON.stringify({playerColor: 'not-a-color', playerIcon: 42}));
    const reloaded = (await load()).activityPrefs();
    expect(reloaded.playerColor).toBeNull();
    expect(reloaded.playerIcon).toBeNull();
  });
});
