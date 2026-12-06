import type { ActivityShell, ShellLobby, StudioLaunch, StudioSavedPage } from './shell';
import { shareContent } from './shareContent';
import type { Phase } from './phase';


// The studio half's part of the shell's contract (./shell.ts `takeStudioLaunch`, `onStudioLaunch`, `reportStudioPage`,
// `shareContent`, `lobbies`), on its own so it can be tested without the Discord SDK and the screens. ./ActivityShell.tsx
// puts these on `window.__nsbActivityShell` next to the games half's
export type StudioContract = Required<Pick<ActivityShell, 'takeStudioLaunch' | 'onStudioLaunch' | 'reportStudioPage' | 'shareContent' | 'lobbies'>>;

export interface StudioContractDeps {
  // the phase on screen
  phase: () => Phase,
  // the phases whose launch was taken already (shared with the games half's `takeLaunch`: a phase is one or the other)
  taken: WeakSet<Phase>,
  // to another screen
  setPhase: (phase: Phase) => void,
  // the studio half's page, to save for a pop-out (only while it's on screen)
  savePage: (page: StudioSavedPage) => void,
  // Discord's SDK: `SHARE_CONTENT`'s answer comes back to this page's window
  sdk: unknown,
  // the room list as the socket last said
  lobbies: () => ReadonlyArray<ShellLobby>,
}

export function createStudioContract(deps: StudioContractDeps): {
  contract: StudioContract,
  // a new launch for the studio half while it's on screen and listening (`onStudioLaunch`): the phase changes and the
  // half is told, true. Otherwise nothing happens here, false: the caller changes the phase and the half's frame takes
  // the launch when it's shown
  deliver: (next: Phase) => boolean,
  // the listeners let go (the shell's startup was cleaned up)
  clear: () => void,
} {
  const listeners = new Set<(launch: StudioLaunch) => void>();
  const contract: StudioContract = {
    // its launch, once per time it's opened (per `studio_frame` phase)
    takeStudioLaunch: () => {
      const current = deps.phase();
      if (current.kind !== 'studio_frame' || deps.taken.has(current)) {
        return null;
      }
      deps.taken.add(current);
      return current.launch;
    },
    onStudioLaunch: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    // a frame kept hidden after they left it says nothing: its page would replace the one on screen
    reportStudioPage: (page) => {
      if (deps.phase().kind !== 'studio_frame') {
        return;
      }
      deps.savePage(page);
    },
    shareContent: (args) => shareContent(deps.sdk, args),
    lobbies: () => deps.lobbies(),
  };
  const deliver = (next: Phase): boolean => {
    if (next.kind !== 'studio_frame' || deps.phase().kind !== 'studio_frame' || listeners.size === 0) {
      return false;
    }
    // told now, so the frame doesn't take it again when it's next shown
    deps.taken.add(next);
    deps.setPhase(next);
    for (const listener of [...listeners]) {
      listener(next.launch);
    }
    return true;
  };
  return {contract, deliver, clear: () => listeners.clear()};
}
