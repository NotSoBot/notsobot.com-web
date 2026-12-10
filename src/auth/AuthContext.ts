import { createContext, useContext } from 'react';

import type { UserMe } from '@/lib/api';

import type { DiscordOptionalScope } from './scopes';


/**
 * - `anonymous`: no token stored
 * - `loading`: token stored, `/users/@me` in flight (a `retry()` after an error too)
 * - `authenticated`: token verified, `user` is set
 * - `error`: token stored but the API could not be reached (token is kept, `retry()` to try again)
 */
export type AuthStatus = 'anonymous' | 'loading' | 'authenticated' | 'error';


// what started a login, sent with Umami's `LoginStart` (src/lib/analytics.ts). one per button or page that calls `login`
export type LoginPlace =
  // the navbar's "Log in with Discord"
  | 'navbar'
  // `/auth/login`, a link to it or a protected page sending someone there (its `page` is where it leads)
  | 'login-page'
  // notsogames.com's, notsostudio.com's, notsofish.com's and notsospace.com's "Sign in with Discord" handoffs
  | 'notsogames'
  | 'notsostudio'
  | 'notsofish'
  | 'notsospace'
  // a report button, or the "log in" in a logged out report dialog
  | 'report'
  | 'report-dialog'
  // the template hub's Try and Report when logged out
  | 'hub-try'
  | 'hub-report'
  // the tag directory's Add to Server button, and its `?add=true` link (the tag embed's button in Discord)
  | 'tag-add'
  | 'tag-add-link'
  // asking again for the `guilds` scope: the add-tag dialog, the servers list's notice, its scope/grant card
  | 'tag-add-servers'
  | 'servers-missing'
  | 'servers-scope';

export interface LoginOptions {
  // optional Discord scopes to ask for on top of `identify` (`guilds` for the server list), ones this browser already
  // granted are asked for again either way
  scopes?: Array<DiscordOptionalScope>,
  // the page `LoginStart` says it started on (a path, with or without its language prefix), the current one when unset
  page?: string,
}


export interface AuthContextValue {
  status: AuthStatus,
  user: UserMe | null,
  token: string | null,
  isAuthenticated: boolean,
  // set when the user logs out on purpose (from the moment they ask, only read once `anonymous`), so protected pages go
  // home instead of straight back to Discord
  loggedOut: boolean,
  // navigates to `/auth/login` (or straight to Discord OAuth when `options.scopes` is given); returns to `returnTo`
  login: (place: LoginPlace, returnTo?: string, options?: LoginOptions) => void,
  // full-page redirect directly to Discord OAuth via `/api/auth/login`
  loginWithDiscord: (place: LoginPlace, returnTo?: string, options?: LoginOptions) => void,
  // revokes the session server-side (best effort) and clears local state
  logout: () => Promise<void>,
  // stores a token handed back by OAuth callback or native sign-in
  completeLogin: (token: string, user?: UserMe) => void,
  retry: () => void,
}


export const AuthContext = createContext<AuthContextValue | null>(null);


export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return value;
}
