// Which page a path is, for the worker's metatags, canonical url and status. Kept out of index.ts (no react, no
// workers-only globals) so worker/pages.test.ts can check every route resolves to its own page.

import { DASHBOARD_SERVER_TABS, Routes } from '../src/routes';
import { PAGE_ALIASES, PAGES, type PageKey, type PageMeta } from '../src/seo';


export interface Page {
  key: PageKey,
  meta: PageMeta,
  // where the page really lives. null for paths with a `:param`, whose canonical url is the request's own path
  canonical: string | null,
  matcher: RegExp,
}

// react router matches case-insensitively and ignores trailing slashes
function matcherFor(path: string): RegExp {
  const source = path.split('/').map((segment) => {
    return (segment.startsWith(':')) ? '[^/]+' : segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('/');
  return new RegExp(`^${(source === '/') ? '' : source}/*$`, 'i');
}

// every path src/router.tsx renders a page (or redirect) for, from the same metadata the client uses.
// anything else gets the not-found page and a 404, like the client-side `*` route. The first match wins, so a static
// route has to come before a `:param` one that also matches it (EDITOR_HUB before EDITOR_DOCUMENT), pages.test.ts
// checks that
export const PAGE_LIST: ReadonlyArray<Page> = [
  ...(Object.keys(PAGES) as Array<PageKey>).map((key) => ({
    key,
    meta: PAGES[key],
    canonical: (Routes[key].includes(':')) ? null : Routes[key],
    matcher: matcherFor(Routes[key]),
  })),
  ...Object.entries(PAGE_ALIASES).map(([ path, key ]) => ({
    key,
    meta: PAGES[key],
    canonical: Routes[key],
    matcher: matcherFor(path),
  })),
  // a server's pages are child routes without metadata of their own, they're their server's page
  ...DASHBOARD_SERVER_TABS.map((tab) => ({
    key: 'DASHBOARD_SERVER' as const,
    meta: PAGES.DASHBOARD_SERVER,
    canonical: null,
    matcher: matcherFor(`${Routes.DASHBOARD_SERVER}/${tab}`),
  })),
];

// the page a path (without its language prefix) is, null for the not-found page
export function findPage(pages: ReadonlyArray<Page>, path: string): Page | null {
  return pages.find((item) => item.matcher.test(path)) ?? null;
}

// a path that names a file (`/favicon.svg`, `/x.php`, `/.env`): what static assets has is served as-is, anything else is
// the not-found page. Only when no page matched it, command ids have dots in them (/commands/media.iv.manipulation.caption)
export function looksLikeFile(pathname: string): boolean {
  return /\.[a-z0-9]+$/i.test(pathname);
}

// A file from static assets, or null for a GET or HEAD of one the build doesn't have: the caller answers those with
// the not-found page and a 404. Static assets answers a missing file with a bare 404 (`not_found_handling: "none"` in
// wrangler.jsonc), not the app's shell with a 200, so `/wp-login.php` or `/.env` isn't a page. Other methods get static
// assets' own answer, whatever it is
export async function serveFile(request: Request, assets: {fetch: (request: Request) => Promise<Response>}): Promise<Response | null> {
  const response = await assets.fetch(request);
  if (response.status !== 404 || (request.method !== 'GET' && request.method !== 'HEAD')) {
    return response;
  }
  // let go unread, the not-found page is sent instead
  await response.body?.cancel().catch(() => undefined);
  return null;
}

export const SITEMAP_PATHS = (Object.keys(PAGES) as Array<PageKey>)
  .filter((key) => PAGES[key].index && !Routes[key].includes(':'))
  .map((key) => Routes[key]);
