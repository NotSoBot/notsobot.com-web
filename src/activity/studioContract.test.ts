import { describe, expect, it, vi } from 'vitest';

import type { Phase } from './phase';
import type { ShellLobby, StudioLaunch, StudioSavedPage } from './shell';
import { createStudioContract } from './studioContract';


function setup(initial: Phase) {
  let phase = initial;
  const saved: Array<StudioSavedPage> = [];
  const lobbies: Array<ShellLobby> = [];
  const setPhase = vi.fn((next: Phase) => {
    phase = next;
  });
  const studio = createStudioContract({
    phase: () => phase,
    taken: new WeakSet(),
    setPhase,
    savePage: (page) => saved.push(page),
    sdk: {},
    lobbies: () => lobbies,
  });
  return {
    studio,
    saved,
    lobbies,
    setPhase,
    go: (next: Phase) => {
      phase = next;
    },
  };
}

const studioFrame = (launch: StudioLaunch = {screen: 'lobbies'}): Phase => ({kind: 'studio_frame', launch});


describe('takeStudioLaunch', () => {
  it('hands each studio_frame phase\'s launch over once', () => {
    const launch: StudioLaunch = {screen: 'media', url: 'https://cdn.nsb.gg/a.png', surface: 'edit_media'};
    const { studio } = setup(studioFrame(launch));
    expect(studio.contract.takeStudioLaunch()).toBe(launch);
    expect(studio.contract.takeStudioLaunch()).toBeNull();
  });

  it('hands a new phase\'s launch over again, even an equal one', () => {
    const { studio, go } = setup(studioFrame());
    expect(studio.contract.takeStudioLaunch()).toEqual({screen: 'lobbies'});
    go(studioFrame());
    expect(studio.contract.takeStudioLaunch()).toEqual({screen: 'lobbies'});
  });

  it('is null on any other screen', () => {
    const { studio, go } = setup({kind: 'choice'});
    expect(studio.contract.takeStudioLaunch()).toBeNull();
    go({kind: 'games_frame', launch: {screen: 'tab'}});
    expect(studio.contract.takeStudioLaunch()).toBeNull();
  });
});


describe('onStudioLaunch', () => {
  it('a launch while the studio half is on screen and listening: the phase changes, the half is told, and it is not handed over again', () => {
    const { studio, setPhase } = setup(studioFrame());
    const listener = vi.fn();
    studio.contract.onStudioLaunch(listener);
    const next = studioFrame({screen: 'editor', documentId: 'doc-1', solo: false});
    expect(studio.deliver(next)).toBe(true);
    expect(setPhase).toHaveBeenCalledWith(next);
    expect(listener).toHaveBeenCalledWith({screen: 'editor', documentId: 'doc-1', solo: false});
    expect(studio.contract.takeStudioLaunch()).toBeNull();
  });

  it('nothing for the half while it is not on screen, or not listening, or the launch is not its own', () => {
    const listener = vi.fn();
    const away = setup({kind: 'choice'});
    away.studio.contract.onStudioLaunch(listener);
    expect(away.studio.deliver(studioFrame())).toBe(false);

    const deaf = setup(studioFrame());
    expect(deaf.studio.deliver(studioFrame())).toBe(false);

    const games = setup(studioFrame());
    games.studio.contract.onStudioLaunch(listener);
    expect(games.studio.deliver({kind: 'games_frame', launch: {screen: 'tab'}})).toBe(false);

    expect(listener).not.toHaveBeenCalled();
    expect(away.setPhase).not.toHaveBeenCalled();
    expect(deaf.setPhase).not.toHaveBeenCalled();
    expect(games.setPhase).not.toHaveBeenCalled();
  });

  it('lets go of a listener that unsubscribed, and of all of them on clear', () => {
    const { studio } = setup(studioFrame());
    const gone = vi.fn();
    const cleared = vi.fn();
    studio.contract.onStudioLaunch(gone)();
    studio.contract.onStudioLaunch(cleared);
    studio.clear();
    expect(studio.deliver(studioFrame())).toBe(false);
    expect(gone).not.toHaveBeenCalled();
    expect(cleared).not.toHaveBeenCalled();
  });
});


describe('reportStudioPage', () => {
  it('saves the studio half\'s page while it is on screen', () => {
    const { studio, saved } = setup(studioFrame());
    studio.contract.reportStudioPage({screen: 'editor', documentId: 'doc-2', solo: true});
    expect(saved).toEqual([{screen: 'editor', documentId: 'doc-2', solo: true}]);
  });

  it('ignores a page from a frame kept hidden (any other screen)', () => {
    const { studio, saved, go } = setup({kind: 'choice'});
    studio.contract.reportStudioPage({screen: 'lobbies'});
    go({kind: 'games_frame', launch: {screen: 'tab'}});
    studio.contract.reportStudioPage({screen: 'start', mode: 'solo'});
    expect(saved).toEqual([]);
  });
});


describe('lobbies', () => {
  it('is the room list as the socket last said, read when asked', () => {
    const { studio, lobbies } = setup(studioFrame());
    expect(studio.contract.lobbies()).toEqual([]);
    lobbies.push({id: 'doc-3'} as ShellLobby);
    expect(studio.contract.lobbies()).toEqual([{id: 'doc-3'}]);
  });
});
