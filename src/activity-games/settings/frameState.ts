import type { AuthStatus } from '@/auth/AuthContext';


// Where one of the Activity's settings screens is (src/activity-games/settings/SettingsScreen): whose settings these
// are (the server, the person) still loading, there, or not loaded and why. On the frame as `data-state` and
// `data-failure`, for a test or an agent to read (a form's own state is on its save bar)
export type SettingsFrameState = 'loading' | 'ready' | 'error';

// `not_found`: the api says the server isn't there (or isn't theirs to see), no Retry. `load`: the server didn't load
// (Retry). `session`: who they are couldn't be checked (Retry). `signed_out`: the api turned the Activity's sign-in away,
// it signs in again when it starts over (Reload)
export type SettingsFailure = 'not_found' | 'load' | 'session' | 'signed_out';

export type SettingsFrameView =
  | {state: 'loading' | 'ready', failure: null}
  | {state: 'error', failure: SettingsFailure};


// Server settings: the server's lookup (`useMeGuildQuery`). A server that loaded stays shown while a refetch fails
export function serverFrameView(query: {loaded: boolean, pending: boolean, notFound: boolean}): SettingsFrameView {
  if (query.loaded) {
    return {state: 'ready', failure: null};
  }
  if (query.pending) {
    return {state: 'loading', failure: null};
  }
  return {state: 'error', failure: (query.notFound) ? 'not_found' : 'load'};
}


// Your settings: the session's own user (`useAuth`). The site's dashboard pages sit behind `RequireAuth` and expect a
// user; here nothing sends them to a login page (the Activity signs in by itself), so they wait for one, and a failure
// is said with its way out instead of an empty page
export function userFrameView(status: AuthStatus, hasUser: boolean): SettingsFrameView {
  switch (status) {
    case 'authenticated':
      return (hasUser) ? {state: 'ready', failure: null} : {state: 'loading', failure: null};
    case 'loading':
      return {state: 'loading', failure: null};
    case 'error':
      return {state: 'error', failure: 'session'};
    case 'anonymous':
      return {state: 'error', failure: 'signed_out'};
    default: {
      const unknown: never = status;
      void unknown;
      return {state: 'loading', failure: null};
    }
  }
}


// The Activity renewing its token (src/editor/hosts/activityToken.ts): the site's token is gone for a moment, which on
// its own reads as signed out. Both screens keep the session they had (`had`: one was authenticated before) while the
// renewal is on its way and while the new token's user loads, so nothing unmounts and the signed-out card never
// flashes. A renewal that failed, or wasn't tried, lets go: the failure shows as before
export function holdsSession({ renewing, status, had }: {renewing: boolean, status: AuthStatus, had: boolean}): boolean {
  if (!had || status === 'authenticated') {
    return false;
  }
  return renewing || status === 'loading';
}
