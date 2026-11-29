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
    expect(activityPrefs()).toEqual({lobbyRules: 'never', guideDots: true, lessMotion: false, fourColourSuits: false, autoDone: true, sound: true});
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
    expect(JSON.parse(window.localStorage.getItem(KEY)!)).toEqual({lobbyRules: 'until_played', guideDots: false, lessMotion: true, fourColourSuits: false, autoDone: true, sound: true});
  });

  it('the other page saving is read again, re-renders what shows them and applies its Less motion', async () => {
    const { useActivityPrefs } = await load();
    const { result } = renderHook(() => useActivityPrefs());
    expect(result.current.lessMotion).toBe(false);
    act(() => saveFromOtherPage(JSON.stringify({lobbyRules: 'always', guideDots: true, lessMotion: true})));
    expect(result.current).toEqual({lobbyRules: 'always', guideDots: true, lessMotion: true, fourColourSuits: false, autoDone: true, sound: true});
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
    expect(activityPrefs()).toEqual({lobbyRules: 'until_played', guideDots: false, lessMotion: true, fourColourSuits: false, autoDone: true, sound: true});
  });

  it('storage that cannot be read at all keeps the defaults and the visit\'s changes', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    const { activityPrefs, setActivityPrefs, DEFAULT_ACTIVITY_PREFS } = await load();
    expect(activityPrefs()).toEqual(DEFAULT_ACTIVITY_PREFS);
    setActivityPrefs({lobbyRules: 'never'});
    setActivityPrefs({lessMotion: true});
    expect(activityPrefs()).toEqual({lobbyRules: 'never', guideDots: true, lessMotion: true, fourColourSuits: false, autoDone: true, sound: true});
  });
});
