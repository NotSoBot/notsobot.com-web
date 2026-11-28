// The worker's reads from the public api (the embeds' tags, templates and commands). Kept out of index.ts (no react,
// no workers-only globals) so worker/api.test.ts can run it under vitest.


// How long the edge keeps an api answer, by its status. Only a good answer is kept: `cacheTtl` alone forces caching
// whatever the status, so one 502, 429 or timeout page from the api was served to every embed for the whole ttl
// (5 minutes of plain embeds on every command link). Everything else goes back to the api on the next request
export function apiCacheTtlByStatus(cacheTtl: number): Record<string, number> {
  return {'200-299': cacheTtl, '300-599': 0};
}


// a public api GET, null when it fails or doesn't answer in time so the page's generic embed is used instead.
// cached, since discord, twitter etc. often fetch a link several times in a row
export async function fetchApi<T>(
  env: {SITE_DOMAIN: string},
  path: string,
  query: Record<string, string>,
  cacheTtl: number,
): Promise<T | null> {
  // notsobot.com/api/* skips workers, so this goes straight to the api origin
  const url = new URL(`https://${env.SITE_DOMAIN}/api${path}`);
  for (const [ key, value ] of Object.entries(query)) {
    url.searchParams.set(key, value);
  }
  try {
    const response = await fetch(url, {
      headers: {accept: 'application/json'},
      signal: AbortSignal.timeout(3000),
      cf: {cacheTtlByStatus: apiCacheTtlByStatus(cacheTtl), cacheEverything: true},
    });
    if (!response.ok) {
      // let go unread, like the 304 path in renderPage
      await response.body?.cancel().catch(() => undefined);
      return null;
    }
    return await response.json<T>();
  } catch {
    return null;
  }
}
