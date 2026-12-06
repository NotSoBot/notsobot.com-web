// Loads the tag docs (TagScript's, MediaScript's are on notsostudio.com), a chunk per language: English is
// `en/tagscript`, another language's is its overlay laid over the English one (`es/tagscript`, which brings the English
// chunk with it). So a reader only downloads the language on screen.
// This file has no content, it's the part the site's own bundle takes in: the router's loader (src/router.tsx) and
// src/lib/pagePreload.ts load the docs before the page renders, and the page (src/pages/docs/TagDocsPage.tsx) reads them.

import { queryOptions } from '@tanstack/react-query';

import { Languages, type Language } from '@/i18n/languages';

import type { TagDocs } from './localize';


// a language without its docs is a type error
const LOADERS: Readonly<Record<Language, () => Promise<TagDocs>>> = Object.freeze({
  [Languages.ENGLISH]: async () => (await import('./en/tagscript')).TAGSCRIPT_DOCS_ENGLISH,
  [Languages.SPANISH]: async () => (await import('./es/tagscript')).TAGSCRIPT_DOCS_SPANISH,
  [Languages.PORTUGUESE]: async () => (await import('./pt/tagscript')).TAGSCRIPT_DOCS_PORTUGUESE,
});


// What has arrived, and what is on its way. Module state: the docs are the same for everyone, so the worker keeps
// them between requests like the browser does between pages
const loaded = new Map<Language, TagDocs>();
const loading = new Map<Language, Promise<TagDocs>>();

function load(language: Language): Promise<TagDocs> {
  let pending = loading.get(language);
  if (!pending) {
    pending = LOADERS[language]().then((docs) => {
      loaded.set(language, docs);
      return docs;
    });
    // a chunk that failed to load can be asked for again
    pending.catch(() => loading.delete(language));
    loading.set(language, pending);
  }
  return pending;
}


// the docs in a language once they have loaded, to render them without waiting
export function loadedTagDocs(language: Language): TagDocs | undefined {
  return loaded.get(language);
}

// Loads the docs in a language. A missing overlay chunk (offline, old deploy) gives the English docs, like a missing
// dictionary shows English text, so this only fails when the English docs do
export async function loadTagDocs(language: Language): Promise<TagDocs> {
  // asked for alongside the overlay (whose chunk imports it anyway) rather than once that failed, and kept: it's
  // what the page counts from while another language's docs are still loading
  const english = load(Languages.ENGLISH);
  if (language === Languages.ENGLISH) {
    return english;
  }
  try {
    const [ docs ] = await Promise.all([load(language), english]);
    return docs;
  } catch {
    return english;
  }
}

// TagDocsPage's query. Docs that have loaded are its initial data, so the page renders them right away: after the
// router's loader or pagePreload fetched them, which covers the worker's render and the browser hydrating it. Anything
// else (a language switch) is fetched here, while the page shows its spinner
export function tagDocsQuery(language: Language) {
  return queryOptions({
    queryKey: ['tag-docs', language],
    queryFn: () => loadTagDocs(language),
    initialData: () => loadedTagDocs(language),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
  });
}
