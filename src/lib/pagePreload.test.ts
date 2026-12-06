import { QueryClient } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Languages } from '@/i18n/languages';
import { PAGES } from '@/seo';


// the content chunks themselves aren't loaded: which of them a page asks for is what's checked
vi.mock('@/content/guides/load', () => ({loadGuides: vi.fn(async () => ({}))}));
vi.mock('@/content/tagDocs/load', () => ({loadTagDocs: vi.fn(async () => ({}))}));

const { loadGuides } = await import('@/content/guides/load');
const { loadTagDocs } = await import('@/content/tagDocs/load');
const { preloadPage } = await import('./pagePreload');


describe('what a page loads before it renders', () => {
  beforeEach(() => {
    vi.mocked(loadGuides).mockClear();
    vi.mocked(loadTagDocs).mockClear();
  });

  it('loads the guides for the guides index', async () => {
    await preloadPage(new QueryClient(), [PAGES.GUIDES], Languages.SPANISH);
    expect(loadGuides).toHaveBeenCalledWith(Languages.SPANISH);
    expect(loadTagDocs).not.toHaveBeenCalled();
  });

  it('loads the tag docs for their page', async () => {
    await preloadPage(new QueryClient(), [PAGES.TAG_DOCS], Languages.ENGLISH);
    expect(loadTagDocs).toHaveBeenCalledTimes(1);
    expect(loadTagDocs).toHaveBeenCalledWith(Languages.ENGLISH);
    expect(loadGuides).not.toHaveBeenCalled();
  });

  it('loads nothing for a page without content of its own', async () => {
    await preloadPage(new QueryClient(), [PAGES.STATUS], Languages.PORTUGUESE);
    expect(loadGuides).not.toHaveBeenCalled();
    expect(loadTagDocs).not.toHaveBeenCalled();
  });
});
