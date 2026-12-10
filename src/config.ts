import { SiteIds, siteOrigin } from '@/sites';


function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') {
    return fallback;
  }
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}


// where the api is: the site's own `/api`, or the Discord Activity's proxy mapping (`setApiBase`)
let apiBase = (import.meta.env.VITE_API_BASE || '/api').replace(/\/+$/, '');

// The api's studio surface (domain-split-plan.md decision 21): the dashboard's files, fonts and jobs, and the editor's
// access and effects, are only on `notsostudio.com/api`. The browser calls it as a second origin with the same token
// (src/lib/api/client.ts `studioApiRequest`). Production's and beta's are the studio site's in the same environment
// (src/sites.ts). The dev server proxies `/studio-api` to a local api (vite.config.ts), the same way it does `/api`, so
// dev never reaches a real host. `VITE_STUDIO_API_BASE` overrides both. Null: worked out per request, the page's origin
// decides
let studioApiBase: string | null = (import.meta.env.VITE_STUDIO_API_BASE || ((import.meta.env.DEV) ? '/studio-api' : ''))
  .replace(/\/+$/, '') || null;


export const config = Object.freeze({
  // a getter, read on every request: the Activity sets its base after this module has loaded
  get apiBase(): string {
    return apiBase;
  },
  // read on every request too: `siteOrigin` follows the page's origin (production, beta)
  get studioApiBase(): string {
    return studioApiBase ?? `${siteOrigin(SiteIds.STUDIO)}/api`;
  },
  // the old site only exposed login on the beta build, so default it to dev-only
  authEnabled: parseBoolean(import.meta.env.VITE_AUTH_ENABLED, import.meta.env.DEV),
  // cloudflare turnstile, the captcha on the report forms when logged out. Without it, reporting needs a login. The
  // mocks fall back to cloudflare's test key that always passes
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY
    || ((import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true') ? '1x00000000000000000000AA' : null),
});


// The Discord Activity (src/activity.tsx) reaches the api through Discord's proxy (`/.proxy/api`), not the site's `/api`.
// Set at its startup, before the site's api client (src/lib/api/client.ts) makes any request
export function setApiBase(base: string): void {
  apiBase = base.replace(/\/+$/, '');
}

// The same for the studio surface: the Activity can't reach notsostudio.com directly either, it goes through the
// `/studio-api` mapping (`/.proxy/studio-api`, set at the Activity's startup next to `setApiBase`)
export function setStudioApiBase(base: string): void {
  studioApiBase = base.replace(/\/+$/, '');
}


export const Urls = Object.freeze({
  COMPANY: 'https://notsocompany.com',
  GITHUB: 'https://github.com/notsobot',
  FOXBOT: 'https://discord.com/users/66078337084162048',
  // the bot's store tab in discord's app directory, lists every premium sku
  DISCORD_STORE: 'https://discord.com/application-directory/439205512425504771/store',
  TELEGRAM_ADD: 'https://t.me/NotSoBot?startgroup=true',
  CONTACT_EMAIL: 'privacy@notsocompany.com',
});


// in its own module so the worker can import it (this file reads import.meta.env)
export { DASHBOARD_COMMUNITY_TABS, DASHBOARD_SERVER_TABS, Routes, TAG_ADD_PARAM, TAG_ADD_VALUE } from './routes';
