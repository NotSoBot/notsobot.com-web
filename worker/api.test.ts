import { describe, expect, it, vi } from 'vitest';

import { apiCacheTtlByStatus, fetchApi } from './api';


const ENV = {SITE_DOMAIN: 'notsobot.com'};

function stubFetch(answer: () => Promise<Response>) {
  const fetch = vi.fn((_url: URL, _init?: RequestInit) => answer());
  vi.stubGlobal('fetch', fetch);
  return fetch;
}


describe('apiCacheTtlByStatus', () => {
  it('keeps only good answers at the edge', () => {
    expect(apiCacheTtlByStatus(300)).toEqual({'200-299': 300, '300-599': 0});
  });
});


describe('fetchApi', () => {
  it('asks the api origin with the query and returns the json', async () => {
    const fetch = stubFetch(async () => Response.json({id: '1'}));
    await expect(fetchApi(ENV, '/commands', {language: 'es'}, 300)).resolves.toEqual({id: '1'});
    const [ url ] = fetch.mock.calls[0]!;
    expect(url.toString()).toBe('https://notsobot.com/api/commands?language=es');
  });

  // a 502 or 429 cached for the whole ttl gave every embed the generic one for that long
  it('never forces a failure into the edge cache', async () => {
    const fetch = stubFetch(async () => Response.json({}));
    await fetchApi(ENV, '/commands', {}, 300);
    const cf = (fetch.mock.calls[0]![1] as {cf?: Record<string, unknown>}).cf;
    expect(cf?.cacheTtl).toBeUndefined();
    expect(cf?.cacheTtlByStatus).toEqual({'200-299': 300, '300-599': 0});
  });

  it.each([ 404, 429, 500, 502 ])('is null for a %i and lets its body go', async (status) => {
    const response = new Response('error page', {status});
    const cancel = vi.spyOn(response.body!, 'cancel');
    stubFetch(async () => response);
    await expect(fetchApi(ENV, '/editor/templates/abc', {}, 60)).resolves.toBeNull();
    expect(cancel).toHaveBeenCalled();
  });

  it('is null when the request fails or times out', async () => {
    stubFetch(async () => {
      throw new DOMException('The operation was aborted due to timeout', 'TimeoutError');
    });
    await expect(fetchApi(ENV, '/commands', {}, 300)).resolves.toBeNull();
  });

  it('is null for a 200 that isn\'t json', async () => {
    stubFetch(async () => new Response('<html>', {status: 200}));
    await expect(fetchApi(ENV, '/commands', {}, 300)).resolves.toBeNull();
  });
});
