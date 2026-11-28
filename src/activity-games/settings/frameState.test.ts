import { describe, expect, it } from 'vitest';

import type { AuthStatus } from '@/auth/AuthContext';

import { holdsSession, serverFrameView, userFrameView, type SettingsFrameView } from './frameState';


describe('serverFrameView', () => {
  it.each<[string, {loaded: boolean, pending: boolean, notFound: boolean}, SettingsFrameView]>([
    ['loading the server', {loaded: false, pending: true, notFound: false}, {state: 'loading', failure: null}],
    ['the server loaded', {loaded: true, pending: false, notFound: false}, {state: 'ready', failure: null}],
    ['a server that failed to load', {loaded: false, pending: false, notFound: false}, {state: 'error', failure: 'load'}],
    ['a server the api says is not there', {loaded: false, pending: false, notFound: true}, {state: 'error', failure: 'not_found'}],
  ])('%s', (_, query, view) => {
    expect(serverFrameView(query)).toEqual(view);
  });
});


describe('userFrameView', () => {
  it.each<[AuthStatus, boolean, SettingsFrameView]>([
    ['loading', false, {state: 'loading', failure: null}],
    ['authenticated', true, {state: 'ready', failure: null}],
    ['authenticated', false, {state: 'loading', failure: null}],
    // a /me that failed (a blip in Discord's proxy) is the session's failure, with Retry: not an empty page
    ['error', false, {state: 'error', failure: 'session'}],
    // the api turned the Activity's token away: nothing sends it to a login page in here, it signs in again on Reload
    ['anonymous', false, {state: 'error', failure: 'signed_out'}],
  ])('%s with a user: %s', (status, hasUser, view) => {
    expect(userFrameView(status, hasUser)).toEqual(view);
  });

  it('only shows the pages once there is a user', () => {
    const statuses: Array<AuthStatus> = ['loading', 'authenticated', 'error', 'anonymous'];
    for (const status of statuses) {
      expect(userFrameView(status, false).state).not.toBe('ready');
    }
  });
});


describe('holdsSession', () => {
  it.each<[string, {renewing: boolean, status: AuthStatus, had: boolean}, boolean]>([
    ['the token dropped, renewal on its way', {renewing: true, status: 'anonymous', had: true}, true],
    ['the new token is in, its user loading', {renewing: false, status: 'loading', had: true}, true],
    ['the new token\'s user is there', {renewing: false, status: 'authenticated', had: true}, false],
    ['the renewal failed or was skipped', {renewing: false, status: 'anonymous', had: true}, false],
    ['the new token\'s user failed to load', {renewing: false, status: 'error', had: true}, false],
    ['nothing was shown before', {renewing: true, status: 'anonymous', had: false}, false],
    ['the first load', {renewing: false, status: 'loading', had: false}, false],
  ])('%s', (_, input, held) => {
    expect(holdsSession(input)).toBe(held);
  });
});
