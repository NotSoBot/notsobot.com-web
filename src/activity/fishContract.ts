import type { ActivityShell, FishLaunch, FishSavedPage } from './shell';
import type { Phase } from './phase';


// The fishing half's part of the shell's contract (./shell.ts `takeFishLaunch`, `onFishLaunch`, `reportFishPage`), on
// its own so it can be tested without the Discord SDK and the screens. ./ActivityShell.tsx puts these on
// `window.__nsbActivityShell` next to the games and studio halves'.
export type FishContract = Required<Pick<ActivityShell, 'takeFishLaunch' | 'onFishLaunch' | 'reportFishPage'>>;

export interface FishContractDeps {
  phase: () => Phase,
  taken: WeakSet<Phase>,
  setPhase: (phase: Phase) => void,
  savePage: (page: FishSavedPage) => void,
}

export function createFishContract(deps: FishContractDeps): {
  contract: FishContract,
  deliver: (next: Phase) => boolean,
  clear: () => void,
} {
  const listeners = new Set<(launch: FishLaunch) => void>();
  const contract: FishContract = {
    takeFishLaunch: () => {
      const current = deps.phase();
      if (current.kind !== 'fish_frame' || deps.taken.has(current)) {
        return null;
      }
      deps.taken.add(current);
      return current.launch;
    },
    onFishLaunch: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    reportFishPage: (page) => {
      if (deps.phase().kind !== 'fish_frame') {
        return;
      }
      deps.savePage(page);
    },
  };
  const deliver = (next: Phase): boolean => {
    if (next.kind !== 'fish_frame' || deps.phase().kind !== 'fish_frame' || listeners.size === 0) {
      return false;
    }
    deps.taken.add(next);
    deps.setPhase(next);
    for (const listener of [...listeners]) {
      listener(next.launch);
    }
    return true;
  };
  return {contract, deliver, clear: () => listeners.clear()};
}
