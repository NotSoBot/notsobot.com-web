// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { counterpartOrigin, setServerOrigin, shareOrigin, siteForHost, SiteIds } from './sites';


describe('siteForHost', () => {
  it('picks each site by its hosts', () => {
    expect(siteForHost('notsobot.com')).toEqual({site: SiteIds.NOTSOBOT, kind: 'site'});
    expect(siteForHost('www.notsobot.com')).toEqual({site: SiteIds.NOTSOBOT, kind: 'site'});
    expect(siteForHost('beta.notsobot.com')).toEqual({site: SiteIds.NOTSOBOT, kind: 'site'});
    expect(siteForHost('notsogames.com')).toEqual({site: SiteIds.GAMES, kind: 'site'});
    expect(siteForHost('www.notsogames.com')).toEqual({site: SiteIds.GAMES, kind: 'site'});
    expect(siteForHost('beta.notsogames.com')).toEqual({site: SiteIds.GAMES, kind: 'site'});
    expect(siteForHost('notsostudio.com')).toEqual({site: SiteIds.STUDIO, kind: 'site'});
    expect(siteForHost('www.notsostudio.com')).toEqual({site: SiteIds.STUDIO, kind: 'site'});
    expect(siteForHost('beta.notsostudio.com')).toEqual({site: SiteIds.STUDIO, kind: 'site'});
    expect(siteForHost('notsofish.com')).toEqual({site: SiteIds.FISH, kind: 'site'});
    expect(siteForHost('www.notsofish.com')).toEqual({site: SiteIds.FISH, kind: 'site'});
    expect(siteForHost('beta.notsofish.com')).toEqual({site: SiteIds.FISH, kind: 'site'});
    expect(siteForHost('notsospace.com')).toEqual({site: SiteIds.SPACE, kind: 'site'});
    expect(siteForHost('www.notsospace.com')).toEqual({site: SiteIds.SPACE, kind: 'site'});
    expect(siteForHost('beta.notsospace.com')).toEqual({site: SiteIds.SPACE, kind: 'site'});
  });

  it('knows the dev hosts and ignores case and a trailing dot', () => {
    expect(siteForHost('localhost')).toEqual({site: SiteIds.NOTSOBOT, kind: 'local'});
    expect(siteForHost('127.0.0.1')).toEqual({site: SiteIds.NOTSOBOT, kind: 'local'});
    expect(siteForHost('games.localhost')).toEqual({site: SiteIds.GAMES, kind: 'local'});
    expect(siteForHost('studio.localhost')).toEqual({site: SiteIds.STUDIO, kind: 'local'});
    expect(siteForHost('fish.localhost')).toEqual({site: SiteIds.FISH, kind: 'local'});
    expect(siteForHost('space.localhost')).toEqual({site: SiteIds.SPACE, kind: 'local'});
    expect(siteForHost('NotSoGames.com.')).toEqual({site: SiteIds.GAMES, kind: 'site'});
    expect(siteForHost('NotSoStudio.com.')).toEqual({site: SiteIds.STUDIO, kind: 'site'});
    expect(siteForHost('NotSoFish.com.')).toEqual({site: SiteIds.FISH, kind: 'site'});
    expect(siteForHost('NotSoSpace.com.')).toEqual({site: SiteIds.SPACE, kind: 'site'});
  });

  it('sends the short domains to their site', () => {
    expect(siteForHost('notso.bot')).toEqual({site: SiteIds.NOTSOBOT, kind: 'redirect'});
    expect(siteForHost('www.notso.bot')).toEqual({site: SiteIds.NOTSOBOT, kind: 'redirect'});
    expect(siteForHost('notso.games')).toEqual({site: SiteIds.GAMES, kind: 'redirect'});
    expect(siteForHost('www.notso.games')).toEqual({site: SiteIds.GAMES, kind: 'redirect'});
    expect(siteForHost('notso.studio')).toEqual({site: SiteIds.STUDIO, kind: 'redirect'});
    expect(siteForHost('www.notso.studio')).toEqual({site: SiteIds.STUDIO, kind: 'redirect'});
    expect(siteForHost('notso.fish')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('www.notso.fish')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('notsofishing.com')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('www.notsofishing.com')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('notso.fishing')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('www.notso.fishing')).toEqual({site: SiteIds.FISH, kind: 'redirect'});
    expect(siteForHost('notso.space')).toEqual({site: SiteIds.SPACE, kind: 'redirect'});
    expect(siteForHost('www.notso.space')).toEqual({site: SiteIds.SPACE, kind: 'redirect'});
  });

  it('knows no other host', () => {
    for (const host of ['nsb.gg', 'api.notsobot.com', 'notsogames.com.evil.example', 'evilnotsogames.com', 'notsostudio.com.evil.example', 'other.localhost', '']) {
      expect(siteForHost(host)).toBeNull();
    }
  });
});


describe('counterpartOrigin', () => {
  it('maps production to production, www. to the apex', () => {
    expect(counterpartOrigin('https://notsobot.com', SiteIds.GAMES)).toBe('https://notsogames.com');
    expect(counterpartOrigin('https://www.notsobot.com', SiteIds.GAMES)).toBe('https://notsogames.com');
    expect(counterpartOrigin('https://notsobot.com', SiteIds.STUDIO)).toBe('https://notsostudio.com');
    expect(counterpartOrigin('https://www.notsobot.com', SiteIds.STUDIO)).toBe('https://notsostudio.com');
    expect(counterpartOrigin('https://notsogames.com', SiteIds.NOTSOBOT)).toBe('https://notsobot.com');
    expect(counterpartOrigin('https://www.notsogames.com/play?x=1', SiteIds.NOTSOBOT)).toBe('https://notsobot.com');
    expect(counterpartOrigin('https://notsostudio.com', SiteIds.NOTSOBOT)).toBe('https://notsobot.com');
    expect(counterpartOrigin('https://www.notsostudio.com/editor', SiteIds.GAMES)).toBe('https://notsogames.com');
  });

  it('keeps beta with beta', () => {
    expect(counterpartOrigin('https://beta.notsobot.com', SiteIds.GAMES)).toBe('https://beta.notsogames.com');
    expect(counterpartOrigin('https://beta.notsobot.com', SiteIds.STUDIO)).toBe('https://beta.notsostudio.com');
    expect(counterpartOrigin('https://beta.notsogames.com', SiteIds.NOTSOBOT)).toBe('https://beta.notsobot.com');
    expect(counterpartOrigin('https://beta.notsostudio.com', SiteIds.NOTSOBOT)).toBe('https://beta.notsobot.com');
  });

  it("gives a site its own origin's environment too", () => {
    expect(counterpartOrigin('https://notsogames.com', SiteIds.GAMES)).toBe('https://notsogames.com');
    expect(counterpartOrigin('http://games.localhost:5175', SiteIds.GAMES)).toBe('http://games.localhost:5175');
    expect(counterpartOrigin('https://notsostudio.com', SiteIds.STUDIO)).toBe('https://notsostudio.com');
    expect(counterpartOrigin('http://studio.localhost:5177', SiteIds.STUDIO)).toBe('http://studio.localhost:5177');
  });

  it("maps a dev server to the other repo's dev server (its own port)", () => {
    expect(counterpartOrigin('http://localhost:5173', SiteIds.GAMES)).toBe('http://games.localhost:5175');
    expect(counterpartOrigin('http://localhost:5173', SiteIds.STUDIO)).toBe('http://studio.localhost:5177');
    expect(counterpartOrigin('http://localhost:5173', SiteIds.FISH)).toBe('http://fish.localhost:5179');
    expect(counterpartOrigin('http://localhost:5173', SiteIds.SPACE)).toBe('http://space.localhost:5181');
    expect(counterpartOrigin('http://127.0.0.1:5180', SiteIds.GAMES)).toBe('http://games.localhost:5175');
    expect(counterpartOrigin('http://games.localhost:5175', SiteIds.NOTSOBOT)).toBe('http://localhost:5173');
    expect(counterpartOrigin('http://studio.localhost:5177', SiteIds.NOTSOBOT)).toBe('http://localhost:5173');
    expect(counterpartOrigin('http://fish.localhost:5179', SiteIds.NOTSOBOT)).toBe('http://localhost:5173');
    expect(counterpartOrigin('http://space.localhost:5181', SiteIds.NOTSOBOT)).toBe('http://localhost:5173');
  });

  it('gives nothing for any other origin', () => {
    for (const origin of [
      'https://evil.example',
      'https://notsogames.com.evil.example',
      'http://notsogames.com',
      'https://notsogames.com:8443',
      'https://notso.games',
      'https://notso.studio',
      'javascript:alert(1)',
      'not a url',
      '',
    ]) {
      expect(counterpartOrigin(origin, SiteIds.GAMES)).toBeNull();
    }
  });
});


describe('shareOrigin', () => {
  const at = (origin: string | null, target: typeof SiteIds[keyof typeof SiteIds]) => {
    setServerOrigin(origin);
    try {
      return shareOrigin(target);
    } finally {
      setServerOrigin(null);
    }
  };

  it("gives production's short domain on production (www. too)", () => {
    expect(at('https://notsogames.com', SiteIds.GAMES)).toBe('https://notso.games');
    expect(at('https://www.notsogames.com', SiteIds.GAMES)).toBe('https://notso.games');
    expect(at('https://notsobot.com', SiteIds.GAMES)).toBe('https://notso.games');
    expect(at('https://notsobot.com', SiteIds.NOTSOBOT)).toBe('https://notso.bot');
    expect(at('https://notsostudio.com', SiteIds.STUDIO)).toBe('https://notso.studio');
    expect(at('https://notsobot.com', SiteIds.STUDIO)).toBe('https://notso.studio');
    expect(at('https://notsofish.com', SiteIds.FISH)).toBe('https://notso.fish');
    expect(at('https://notsobot.com', SiteIds.FISH)).toBe('https://notso.fish');
    expect(at('https://notsospace.com', SiteIds.SPACE)).toBe('https://notso.space');
    expect(at('https://notsobot.com', SiteIds.SPACE)).toBe('https://notso.space');
  });

  it('keeps beta and dev servers on their own origin', () => {
    expect(at('https://beta.notsogames.com', SiteIds.GAMES)).toBe('https://beta.notsogames.com');
    expect(at('http://games.localhost:5175', SiteIds.GAMES)).toBe('http://games.localhost:5175');
    expect(at('https://beta.notsostudio.com', SiteIds.STUDIO)).toBe('https://beta.notsostudio.com');
    expect(at('http://studio.localhost:5177', SiteIds.STUDIO)).toBe('http://studio.localhost:5177');
  });

  it("gives production's short domain for any other origin", () => {
    expect(at(null, SiteIds.GAMES)).toBe('https://notso.games');
    expect(at('https://evil.example', SiteIds.GAMES)).toBe('https://notso.games');
    expect(at(null, SiteIds.STUDIO)).toBe('https://notso.studio');
  });
});
