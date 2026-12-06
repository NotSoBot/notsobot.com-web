// what an event's data may say about something a visitor typed or a page's path: shortened, and never an id, an email
// or an ip address. no dom or react, analyticsData.test.ts runs it on its own

import { cleanPath } from '@/lib/analyticsUrl';


// longest search text an event keeps, in characters
export const EVENT_TEXT_LIMIT = 50;
// longest path an event keeps
export const EVENT_PATH_LIMIT = 100;

const EMAIL_PATTERN = /[^\s@/]+@[^\s@/]+/g;
const IPV4_PATTERN = /\b\d{1,3}(?:\.\d{1,3}){3}\b/g;
// three or more colons, `::` shortening included
const IPV6_PATTERN = /\b(?:[0-9a-f]{0,4}:){3,7}[0-9a-f]{1,4}\b/gi;
// discord ids and anything else long enough to be one (a phone number too)
const ID_PATTERN = /\d{5,}/g;


function scrub(value: string, placeholder: (what: 'email' | 'id' | 'ip') => string): string {
  return value
    .replace(EMAIL_PATTERN, placeholder('email'))
    .replace(IPV4_PATTERN, placeholder('ip'))
    .replace(IPV6_PATTERN, placeholder('ip'))
    .replace(ID_PATTERN, placeholder('id'));
}

// by characters, not utf-16 units, so an emoji isn't cut in half
function truncate(value: string, limit: number): string {
  const characters = Array.from(value);
  return (limit < characters.length) ? characters.slice(0, limit).join('') : value;
}


// search text as an event sends it: trimmed, lowercased, spaces collapsed, ids/emails/ips swapped for `<id>`, `<email>`,
// `<ip>`, then cut to EVENT_TEXT_LIMIT. empty when nothing's left
export function eventText(value: string, limit: number = EVENT_TEXT_LIMIT): string {
  const text = scrub(value.trim().replace(/\s+/g, ' ').toLowerCase(), (what) => `<${what}>`);
  return truncate(text, limit).trim();
}


// a page's path as an event sends it: without its language prefix, dashboard ids as their route (cleanPath), and any
// other id, email or ip in a segment swapped for `:id`, `:email`, `:ip` (public pages' ids too, unlike page views:
// an event's path is for grouping), lowercased apart from route params, cut to EVENT_PATH_LIMIT
export function eventPath(pathname: string): string {
  const { path } = cleanPath(pathname);
  const segments = path.split('/').filter(Boolean).map((segment) => {
    // a route's own `:guildId` keeps its case
    if (segment.startsWith(':')) {
      return segment;
    }
    const placeholder = (what: string) => `:${what}`;
    let decoded: string;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      // a malformed escape stays escaped as it was
      return scrub(segment.toLowerCase(), placeholder);
    }
    return encodeURIComponent(scrub(decoded.toLowerCase(), placeholder)).replace(/%3A/gi, ':');
  });
  return truncate(`/${segments.join('/')}`, EVENT_PATH_LIMIT);
}
