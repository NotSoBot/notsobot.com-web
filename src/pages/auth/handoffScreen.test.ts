import { describe, expect, it } from 'vitest';

import type { AuthStatus } from '@/auth/AuthContext';

import { handoffStateHash, readHandoffLink } from '@/auth/handoff';
import { SiteIds, siteOrigin } from '@/sites';

import {
  HANDOFF_LOGIN_PLACES,
  HANDOFF_SITE_NAMES,
  handoffCodeBody,
  handoffDestination,
  handoffLoginOptions,
  handoffScreen,
  handoffStep,
  type HandoffInput,
  type HandoffRequest,
} from './handoffScreen';
import { extractHandoffSite } from './LoginPage';


const AUTH: ReadonlyArray<AuthStatus> = ['anonymous', 'loading', 'authenticated', 'error'];
const REQUESTS: ReadonlyArray<HandoffRequest> = ['idle', 'sending', 'failed'];

function input(changes: Partial<HandoffInput>): HandoffInput {
  return {authEnabled: true, validLink: true, auth: 'loading', reauth: false, request: 'idle', ...changes};
}


describe('the handoff page', () => {
  it.each(AUTH.flatMap((auth) => REQUESTS.map((request) => [auth, request] as const)))('with auth off says so (%s, %s)', (auth, request) => {
    expect(handoffScreen(input({authEnabled: false, auth, request}))).toBe('disabled');
    expect(handoffStep(input({authEnabled: false, auth, request}))).toBe('wait');
  });

  it.each(AUTH)('turns a bad link away without logging in (%s)', (auth) => {
    expect(handoffScreen(input({validLink: false, auth}))).toBe('bad_link');
    expect(handoffStep(input({validLink: false, auth, reauth: true}))).toBe('wait');
  });

  it('waits while the stored login is checked', () => {
    expect(handoffScreen(input({auth: 'loading'}))).toBe('working');
    expect(handoffStep(input({auth: 'loading'}))).toBe('wait');
    expect(handoffStep(input({auth: 'loading', reauth: true}))).toBe('wait');
  });

  it('logs in first when nobody is', () => {
    expect(handoffScreen(input({auth: 'anonymous'}))).toBe('working');
    expect(handoffStep(input({auth: 'anonymous'}))).toBe('login');
  });

  it('asks for the code once logged in', () => {
    expect(handoffScreen(input({auth: 'authenticated'}))).toBe('working');
    expect(handoffStep(input({auth: 'authenticated'}))).toBe('request');
  });

  it.each(['anonymous', 'authenticated', 'error'] as const)('goes through Discord again for a reauth, whatever the login (%s)', (auth) => {
    expect(handoffStep(input({auth, reauth: true}))).toBe('login');
    expect(handoffScreen(input({auth, reauth: true}))).toBe('working');
  });

  it('fails instead of spinning when the stored login can’t be checked', () => {
    expect(handoffScreen(input({auth: 'error'}))).toBe('failed');
    expect(handoffStep(input({auth: 'error'}))).toBe('wait');
  });

  it.each(AUTH)('does nothing more while the code is on its way (%s)', (auth) => {
    expect(handoffScreen(input({auth, request: 'sending'}))).toBe('working');
    expect(handoffStep(input({auth, request: 'sending'}))).toBe('wait');
  });

  it.each(AUTH)('stays failed after the request failed until it’s tried again (%s)', (auth) => {
    expect(handoffScreen(input({auth, request: 'failed'}))).toBe('failed');
    expect(handoffStep(input({auth, request: 'failed'}))).toBe('wait');
  });

  it('logs in again on Try again when the failed request had cleared the session', () => {
    // a 401 clears the token, Try again puts the request back to idle
    expect(handoffStep(input({auth: 'anonymous', request: 'idle'}))).toBe('login');
  });

  it('asks for guilds only when reauthenticating for the server list', () => {
    expect(handoffLoginOptions(false)).toBeUndefined();
    expect(handoffLoginOptions(true)).toEqual({scopes: ['guilds']});
  });
});


describe('the handoff page for each site', () => {
  const state = 'e'.repeat(43);

  it.each([
    ['games', 'http://games.localhost:5175', 'NotSoGames', 'notsogames'],
    ['studio', 'http://studio.localhost:5177', 'NotSoStudio', 'notsostudio'],
    ['fish', 'http://fish.localhost:5179', 'NotSoFishing', 'notsofish'],
    ['space', 'http://space.localhost:5181', 'NotSoSpace', 'notsospace'],
  ] as const)('asks for a %s code and sends the tab back to that site', async (site, origin, name, place) => {
    const link = {state, site, reauth: false};
    expect(await handoffCodeBody(link)).toEqual({target: site, state_hash: await handoffStateHash(state)});
    expect(siteOrigin(site)).toBe(origin);
    expect(handoffDestination(link, 'es', 'abc')).toBe(`${origin}/es/auth/callback?code=abc&state=${state}`);
    expect(HANDOFF_SITE_NAMES[site]).toBe(name);
    expect(HANDOFF_LOGIN_PLACES[site]).toBe(place);
  });

  it('never takes the origin from the link', () => {
    const link = readHandoffLink(`?state=${state}&site=studio&origin=https://evil.example&redirect_uri=https://evil.example`);
    expect(link).toEqual({state, site: SiteIds.STUDIO, reauth: false});
    expect(handoffDestination(link!, 'en', 'abc')).toBe(`${siteOrigin(SiteIds.STUDIO)}/auth/callback?code=abc&state=${state}`);
  });

  it('extracts the originating site from the login next parameter', () => {
    expect(extractHandoffSite(`/auth/handoff?state=${state}&site=games`)).toBe(SiteIds.GAMES);
    expect(extractHandoffSite(`/es/auth/handoff?state=${state}&site=studio`)).toBe(SiteIds.STUDIO);
    expect(extractHandoffSite(`/auth/handoff?state=${state}&site=fish`)).toBe(SiteIds.FISH);
    expect(extractHandoffSite(`/auth/handoff?state=${state}&site=space`)).toBe(SiteIds.SPACE);
    expect(extractHandoffSite(`/auth/handoff?state=${state}&site=unknown`)).toBe(SiteIds.NOTSOBOT);
    expect(extractHandoffSite('/dashboard')).toBe(SiteIds.NOTSOBOT);
    expect(extractHandoffSite('')).toBe(SiteIds.NOTSOBOT);
  });
});
