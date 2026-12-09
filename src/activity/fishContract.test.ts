import { describe, expect, it, vi } from 'vitest';

import { createFishContract } from './fishContract';
import type { Phase } from './phase';
import type { FishLaunch, FishSavedPage } from './shell';


function setup(initial: Phase) {
  let phase = initial;
  const saved: Array<FishSavedPage> = [];
  const setPhase = vi.fn((next: Phase) => {
    phase = next;
  });
  const fish = createFishContract({
    phase: () => phase,
    taken: new WeakSet(),
    setPhase,
    savePage: (page) => saved.push(page),
  });
  return {
    fish,
    saved,
    setPhase,
    go: (next: Phase) => {
      phase = next;
    },
  };
}

const fishFrame = (launch: FishLaunch = {screen: 'cove'}): Phase => ({kind: 'fish_frame', launch});


describe('takeFishLaunch', () => {
  it('hands each fish_frame phase\'s launch over once', () => {
    const launch: FishLaunch = {screen: 'room', roomId: 'cove-1', invitedOnly: true};
    const { fish } = setup(fishFrame(launch));
    expect(fish.contract.takeFishLaunch()).toBe(launch);
    expect(fish.contract.takeFishLaunch()).toBeNull();
  });

  it('hands a new phase\'s launch over again', () => {
    const { fish, go } = setup(fishFrame());
    expect(fish.contract.takeFishLaunch()).toEqual({screen: 'cove'});
    go(fishFrame());
    expect(fish.contract.takeFishLaunch()).toEqual({screen: 'cove'});
  });

  it('is null on any other screen', () => {
    const { fish, go } = setup({kind: 'choice'});
    expect(fish.contract.takeFishLaunch()).toBeNull();
    go({kind: 'games_frame', launch: {screen: 'tab'}});
    expect(fish.contract.takeFishLaunch()).toBeNull();
  });
});


describe('onFishLaunch', () => {
  it('delivers a new launch directly when the fishing frame is already active', () => {
    const { fish, setPhase } = setup(fishFrame());
    const listener = vi.fn();
    fish.contract.onFishLaunch(listener);
    const next = fishFrame({screen: 'room', roomId: 'cove-2', invitedOnly: false});
    expect(fish.deliver(next)).toBe(true);
    expect(setPhase).toHaveBeenCalledWith(next);
    expect(listener).toHaveBeenCalledWith({screen: 'room', roomId: 'cove-2', invitedOnly: false});
    expect(fish.contract.takeFishLaunch()).toBeNull();
  });

  it('ignores non-fish phases or cleared listeners', () => {
    const listener = vi.fn();
    const { fish } = setup(fishFrame());
    fish.contract.onFishLaunch(listener)();
    expect(fish.deliver(fishFrame())).toBe(false);
    fish.contract.onFishLaunch(listener);
    expect(fish.deliver({kind: 'studio_frame', launch: {screen: 'lobbies'}})).toBe(false);
    fish.clear();
    expect(fish.deliver(fishFrame())).toBe(false);
    expect(listener).not.toHaveBeenCalled();
  });
});


describe('reportFishPage', () => {
  it('saves only while the fishing frame is active', () => {
    const { fish, saved, go } = setup(fishFrame());
    fish.contract.reportFishPage({screen: 'room', roomId: 'cove-1', invitedOnly: true});
    go({kind: 'choice'});
    fish.contract.reportFishPage({screen: 'cove'});
    expect(saved).toEqual([{screen: 'room', roomId: 'cove-1', invitedOnly: true}]);
  });
});
