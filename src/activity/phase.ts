import type { FishLaunch, GamesLaunch, StudioLaunch } from '@/activity/shell';
import type { RoomScreen } from '@/editor/room';
import type { ServerTab } from '@/pages/dashboard/servers/guildMeta';


// Which screen the Activity's shell is on (./ActivityShell.tsx) and how it moves between them: the phases, the reducer
// every screen change goes through, and which phases count as the same screen. Its own file so it can be tested without
// the Discord SDK and the screens, and so ActivityShell.tsx exports only components (React Fast Refresh)


// the startup steps, a failure names the one it stopped at. `signin` is the one from the proxy headers, `authorize` →
// `login` → `authenticate` only run when it fails
export type Step = 'sdk' | 'ready' | 'signin' | 'authorize' | 'login' | 'authenticate' | 'context';

export type Phase =
  // startup, and the step it's on (the screen's `data-step`: where a launch that hangs stopped)
  | {kind: 'loading', step: Step}
  // the end: nothing puts another screen over it (`nextPhase`), Reload starts the Activity over
  | {
    kind: 'failed',
    message: 'editor.activity.not_in_discord' | 'editor.activity.failed' | 'editor.activity.not_ready' | 'editor.activity.denied',
    // what went wrong, shown small under the message to everyone: the step it stopped at and the api's or the sdk's error
    detail?: string,
  }
  // the mode choice, the editor or the games: what the app launcher opens on (./launch), and where both halves go back
  // to. `notice`: an invite that couldn't be opened
  | {kind: 'choice', notice?: string}
  // the games half (notsogames.com's, ./shell.ts): an iframe at /games/ that does everything games, through this page's
  // SDK and socket. `launch`: what it opens on, handed over once (`takeLaunch`)
  | {kind: 'games_frame', launch: GamesLaunch}
  // the studio half (notsostudio.com's, ./shell.ts): an iframe at /studio/ with the editor's room list, its start screen
  // and the editor, the same way. `launch`: what it opens on, handed over once (`takeStudioLaunch`)
  | {kind: 'studio_frame', launch: StudioLaunch}
  // the fishing half (notsofish.com's, ./shell.ts): an iframe at /fish/ with Stillwater Cove and room invites
  | {kind: 'fish_frame', launch: FishLaunch}
  // the server's dashboard pages and your own, from the mode choice (src/activity-games/server and user)
  | {kind: 'server_settings', guildId: string, initialTab?: ServerTab, initialMusicView?: 'queue' | 'tabletop' | 'library', initialPath?: string}
  | {kind: 'user_settings', initialPath?: string};

// where each phase is, said over the socket for everyone's start screen counts (src/activity-games/counts.ts): anywhere
// in the games is games. The studio half says its own (starting or in an edit is editing, its room list neither), so the
// shell says nothing for it (`null`, and ActivityShell doesn't send it)
export const PHASE_SCREENS: Record<Phase['kind'], RoomScreen | null> = {
  loading: null,
  failed: null,
  choice: null,
  games_frame: 'games',
  studio_frame: null,
  fish_frame: 'games',
  server_settings: null,
  user_settings: null,
};

// Every screen change goes through `nextPhase`. `from`: the phase that asked, for the changes that come later (a join's
// answer, a new room): when that's not the phase on screen any more they went somewhere else meanwhile, and it's
// dropped instead of taking them out of where they are. `step`: startup moved on, nothing once it's over
export type PhaseChange = {to: Phase, from?: Phase} | {step: Step};

// whether they're still where `a` was. Startup is one wait whatever step it's on
export function isSamePhase(a: Phase, b: Phase): boolean {
  return a === b || (a.kind === 'loading' && b.kind === 'loading');
}

export function nextPhase(current: Phase, change: PhaseChange): Phase {
  // the end, whatever was still on its way (the first screen, a join)
  if (current.kind === 'failed') {
    return current;
  }
  if ('step' in change) {
    return (current.kind === 'loading' && current.step !== change.step) ? {kind: 'loading', step: change.step} : current;
  }
  if (change.from && !isSamePhase(change.from, current)) {
    return current;
  }
  return change.to;
}
