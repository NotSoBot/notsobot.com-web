import { describe, expect, it, vi } from 'vitest';

import { splitLanguagePath } from '../src/i18n/languages';
import { DASHBOARD_COMMUNITY_TABS, MOVED_TO_STUDIO_ROUTES, PAGE_ROUTES } from '../src/routes';
import { PAGE_ALIASES, type PageKey } from '../src/seo';
import { findPage, looksLikeFile, PAGE_LIST, serveFile } from './pages';


const keyOf = (path: string) => findPage(PAGE_LIST, path)?.key ?? null;


describe('findPage', () => {
  // the first match wins, so a `:param` route listed before a static one would take its path
  it('resolves every route to its own page', () => {
    for (const key of Object.keys(PAGE_ROUTES) as Array<PageKey>) {
      const path = PAGE_ROUTES[key].replace(/:[A-Za-z]+/g, 'x1');
      expect([ path, keyOf(path) ]).toEqual([ path, key ]);
    }
  });

  // the worker 301s these to notsostudio.com before it looks for a page (worker/index.ts)
  it('has no page for what moved to notsostudio.com', () => {
    for (const route of [...Object.values(MOVED_TO_STUDIO_ROUTES), '/docs/mediascript']) {
      expect(keyOf(route.replace(/:[A-Za-z]+/g, 'x1'))).toBeNull();
    }
  });

  it('ignores case and trailing slashes, like react router', () => {
    expect(keyOf('/PREMIUM')).toBe('PREMIUM');
    expect(keyOf('/premium//')).toBe('PREMIUM');
    expect(keyOf('/')).toBe('HOME');
  });

  it('knows the aliases and a server\'s tabs', () => {
    for (const [ path, key ] of Object.entries(PAGE_ALIASES)) {
      expect(keyOf(path)).toBe(key);
    }
    for (const tab of DASHBOARD_COMMUNITY_TABS) {
      expect(keyOf(`/dashboard/communities/123/${tab}`)).toBe('DASHBOARD_COMMUNITY');
    }
  });

  it('takes a command id with dots in it as the command page', () => {
    expect(keyOf('/commands/media.iv.manipulation.caption')).toBe('COMMAND');
    expect(keyOf('/commands/media.iv.manipulation.caption/slash')).toBe('COMMAND_TYPE');
  });

  it('is null for anything else', () => {
    expect(keyOf('/nope')).toBeNull();
    expect(keyOf('/premium/extra')).toBeNull();
  });
});


// What renderPage does with a path before it renders: a page, a file static assets has, or the not-found page with a
// 404 (no file, no page). Content routes whose item is missing stay pages (a 200 keeps Discord's link embed)
describe('unknown paths', () => {
  it.each([ '/x.php', '/wp-admin', '/wp-login.php', '/.env', '/foo.asp', '/es/x.php', '/admin/config.json', '/premium/extra' ])(
    '%s is no page', (path) => {
      expect(keyOf(splitLanguagePath(path).path)).toBeNull();
    },
  );

  it.each([
    ['/tags/directory/999999', 'TAG_DIRECTORY_ITEM'],
    ['/commands/not.a.command', 'COMMAND'],
  ])('%s stays its content page while its item is missing', (path, key) => {
    expect(keyOf(path)).toBe(key);
  });

  it.each([
    ['/x.php', true],
    ['/.env', true],
    ['/favicon.svg', true],
    ['/wp-admin', false],
    ['/premium', false],
  ])('%s looks like a file: %s', (path, file) => {
    expect(looksLikeFile(path)).toBe(file);
  });
});


describe('serveFile', () => {
  const assets = (status: number) => {
    const body = new ReadableStream({start: (controller) => controller.close()});
    const cancel = vi.spyOn(body, 'cancel');
    const fetch = vi.fn(async (_request: Request) => new Response(body, {status}));
    return {fetch, cancel};
  };

  it('serves a file static assets has as-is', async () => {
    const fake = assets(200);
    const response = await serveFile(new Request('https://notsobot.com/favicon.svg'), fake);
    expect(response?.status).toBe(200);
    expect(fake.fetch).toHaveBeenCalledOnce();
  });

  it.each([ 'GET', 'HEAD' ])('gives a %s of a missing file back to the not-found page, the 404 let go unread', async (method) => {
    const fake = assets(404);
    await expect(serveFile(new Request('https://notsobot.com/x.php', {method}), fake)).resolves.toBeNull();
    expect(fake.cancel).toHaveBeenCalled();
  });

  it('leaves other methods to static assets', async () => {
    const fake = assets(404);
    const response = await serveFile(new Request('https://notsobot.com/x.php', {method: 'POST'}), fake);
    expect(response?.status).toBe(404);
  });

  it('passes a redirect through (/index.html to /)', async () => {
    const fake = {fetch: async () => new Response(null, {status: 307, headers: {location: '/'}})};
    const response = await serveFile(new Request('https://notsobot.com/index.html'), fake);
    expect(response?.status).toBe(307);
  });
});
