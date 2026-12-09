// The sites (notsogames-plan.md, domain-split-plan.md, notsospace-plan.md): notsobot.com (notsobot.com-web),
// notsostudio.com (Studio Editor / notsostudio.com-web), notsogames.com (notsogames.com-web), notsofish.com
// (notsofish.com-web) and notsospace.com (notsospace.com-web), keeping this same file across repos.
// Plain data and functions, no browser or vite-only code: links between the sites and the sign-in handoff's allowlist
// (sister sites sign in through notsobot.com). Keep every copy identical.

export const SiteIds = Object.freeze({
  NOTSOBOT: 'notsobot',
  GAMES: 'games',
  STUDIO: 'studio',
  FISH: 'fish',
  SPACE: 'space',
} as const);

export type SiteId = typeof SiteIds[keyof typeof SiteIds];

export const NOTSOBOT_SITE_URL = 'https://notsobot.com';
export const GAMES_SITE_URL = 'https://notsogames.com';
export const STUDIO_SITE_URL = 'https://notsostudio.com';
export const FISH_SITE_URL = 'https://notsofish.com';
export const SPACE_SITE_URL = 'https://notsospace.com';

const SITE_URLS: Readonly<Record<SiteId, string>> = Object.freeze({
  [SiteIds.NOTSOBOT]: NOTSOBOT_SITE_URL,
  [SiteIds.GAMES]: GAMES_SITE_URL,
  [SiteIds.STUDIO]: STUDIO_SITE_URL,
  [SiteIds.FISH]: FISH_SITE_URL,
  [SiteIds.SPACE]: SPACE_SITE_URL,
});

// the hosts that get each site. `beta.` is the beta script's (wrangler.jsonc's env.beta)
export const SITE_HOSTS: Readonly<Record<SiteId, ReadonlyArray<string>>> = Object.freeze({
  [SiteIds.NOTSOBOT]: ['notsobot.com', 'www.notsobot.com', 'beta.notsobot.com'],
  [SiteIds.GAMES]: ['notsogames.com', 'www.notsogames.com', 'beta.notsogames.com'],
  [SiteIds.STUDIO]: ['notsostudio.com', 'www.notsostudio.com', 'beta.notsostudio.com'],
  [SiteIds.FISH]: ['notsofish.com', 'www.notsofish.com', 'beta.notsofish.com'],
  [SiteIds.SPACE]: ['notsospace.com', 'www.notsospace.com', 'beta.notsospace.com'],
});

// `vite dev` and `vite preview` keep the request's own host: `localhost` is notsobot.com, `games.localhost` is
// notsogames.com, `studio.localhost` is notsostudio.com, `fish.localhost` is notsofish.com, `space.localhost` is
// notsospace.com (any browser resolves `*.localhost` to this machine)
export const LOCAL_SITE_HOSTS: Readonly<Record<SiteId, ReadonlyArray<string>>> = Object.freeze({
  [SiteIds.NOTSOBOT]: ['localhost', '127.0.0.1'],
  [SiteIds.GAMES]: ['games.localhost'],
  [SiteIds.STUDIO]: ['studio.localhost'],
  [SiteIds.FISH]: ['fish.localhost'],
  [SiteIds.SPACE]: ['space.localhost'],
});

// each repo's dev server's default port (their vite.config.ts), the other site's dev server for a local sign-in handoff
export const LOCAL_SITE_PORTS: Readonly<Record<SiteId, number>> = Object.freeze({
  [SiteIds.NOTSOBOT]: 5173,
  [SiteIds.GAMES]: 5175,
  [SiteIds.STUDIO]: 5177,
  [SiteIds.FISH]: 5179,
  [SiteIds.SPACE]: 5181,
});

// short domains that only redirect to a site, keeping the path and query (notso.bot/invite, notso.games/play, notso.studio/editor, notso.fish/join, notso.space/@handle)
export const REDIRECT_HOSTS: Readonly<Record<string, SiteId>> = Object.freeze({
  'notso.bot': SiteIds.NOTSOBOT,
  'www.notso.bot': SiteIds.NOTSOBOT,
  'notso.games': SiteIds.GAMES,
  'www.notso.games': SiteIds.GAMES,
  'notso.studio': SiteIds.STUDIO,
  'www.notso.studio': SiteIds.STUDIO,
  'notso.fish': SiteIds.FISH,
  'www.notso.fish': SiteIds.FISH,
  'notsofishing.com': SiteIds.FISH,
  'www.notsofishing.com': SiteIds.FISH,
  'notso.fishing': SiteIds.FISH,
  'www.notso.fishing': SiteIds.FISH,
  'notso.space': SiteIds.SPACE,
  'www.notso.space': SiteIds.SPACE,
});

// each site's short domain (one of `REDIRECT_HOSTS`), what a link meant to be shared uses: notso.games/join/<code>, notso.fish/join/<code>, notso.space/@handle
export const SHORT_SITE_URLS: Readonly<Record<SiteId, string>> = Object.freeze({
  [SiteIds.NOTSOBOT]: 'https://notso.bot',
  [SiteIds.GAMES]: 'https://notso.games',
  [SiteIds.STUDIO]: 'https://notso.studio',
  [SiteIds.FISH]: 'https://notso.fish',
  [SiteIds.SPACE]: 'https://notso.space',
});


export interface HostSite {
  site: SiteId,
  // `site`: served there, `local`: a dev server's host for it, `redirect`: only redirects to it
  kind: 'site' | 'local' | 'redirect',
}

// which site a hostname (no port) is, null for any other host
export function siteForHost(hostname: string): HostSite | null {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  for (const site of Object.values(SiteIds)) {
    if (SITE_HOSTS[site].includes(host)) {
      return {site, kind: 'site'};
    }
    if (LOCAL_SITE_HOSTS[site].includes(host)) {
      return {site, kind: 'local'};
    }
  }
  const redirect = REDIRECT_HOSTS[host];
  return (redirect) ? {site: redirect, kind: 'redirect'} : null;
}


// The other site's origin for a page on one of them, in the same environment: production's for production's
// (www. too), beta's for beta's, the other repo's dev server for a dev server (`LOCAL_SITE_PORTS`, the same port when
// it's the same site). Null for an origin that's none of the sites': nothing links or hands a sign-in anywhere else.
// This is the handoff's whole allowlist, the target is never read from a url
export function counterpartOrigin(origin: string, target: SiteId): string | null {
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return null;
  }
  const found = siteForHost(url.hostname);
  if (!found || found.kind === 'redirect') {
    return null;
  }
  if (found.kind === 'local') {
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }
    const host = LOCAL_SITE_HOSTS[target][0];
    const port = (found.site === target) ? url.port : String(LOCAL_SITE_PORTS[target]);
    return `${url.protocol}//${host}${(port) ? `:${port}` : ''}`;
  }
  if (url.protocol !== 'https:' || url.port) {
    return null;
  }
  const beta = url.hostname.toLowerCase().startsWith('beta.');
  const apex = new URL(SITE_URLS[target]).hostname;
  return `https://${(beta) ? `beta.${apex}` : apex}`;
}


// The host pages render for: the browser's own, or the one the worker set for the request it's rendering (module
// state like the i18n's server locales: renderToString is synchronous, nothing else runs in between)
let serverOrigin: string | null = null;

export function setServerOrigin(origin: string | null): void {
  serverOrigin = origin;
}

export function currentOrigin(): string | null {
  return (typeof window === 'undefined') ? serverOrigin : window.location.origin;
}

// target site's origin from the page's own, production's when the page's isn't one of them
export function siteOrigin(target: SiteId): string {
  const origin = currentOrigin();
  return ((origin) ? counterpartOrigin(origin, target) : null) ?? SITE_URLS[target];
}

// `siteOrigin`, but production's short domain for a link people share (an invite): it redirects to the site with the
// path kept. Beta and dev servers have no short domain, their links stay on their own origin
export function shareOrigin(target: SiteId): string {
  const origin = siteOrigin(target);
  return (origin === SITE_URLS[target]) ? SHORT_SITE_URLS[target] : origin;
}
