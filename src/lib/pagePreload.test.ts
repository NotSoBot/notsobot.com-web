import { QueryClient } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SITE_GUIDE_SLUGS } from '@/content/guides/types';
import { Languages } from '@/i18n/languages';
import { GUIDE_PAGE_KEYS } from '@/pages/guides/guideRoutes';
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

  it.each([PAGES.GUIDES, ...SITE_GUIDE_SLUGS.map((slug) => PAGES[GUIDE_PAGE_KEYS[slug]])])('loads the guides for every guide page the router has (%#)', async (handle) => {
    await preloadPage(new QueryClient(), [handle], Languages.SPANISH);
    expect(loadGuides).toHaveBeenCalledWith(Languages.SPANISH);
    expect(loadTagDocs).not.toHaveBeenCalled();
  });

  it.each([[PAGES.TAG_DOCS, 'tagscript'], [PAGES.TAG_DOCS_MEDIASCRIPT, 'mediascript']] as const)('loads only the docs view that matched (%#)', async (handle, view) => {
    await preloadPage(new QueryClient(), [handle], Languages.ENGLISH);
    expect(loadTagDocs).toHaveBeenCalledTimes(1);
    expect(loadTagDocs).toHaveBeenCalledWith(view, Languages.ENGLISH);
    expect(loadGuides).not.toHaveBeenCalled();
  });

  it('loads nothing for a page without content of its own', async () => {
    await preloadPage(new QueryClient(), [PAGES.STATUS], Languages.PORTUGUESE);
    expect(loadGuides).not.toHaveBeenCalled();
    expect(loadTagDocs).not.toHaveBeenCalled();
  });
});
