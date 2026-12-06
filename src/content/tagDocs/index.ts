// Every English name in one place, for anything that wants the whole docs at once. Nothing the browser loads does:
// the page takes the docs as a chunk per language (./load.ts), and importing from here would put them in the page's.

export { TAG_DOC_CATEGORIES } from './categories';
export { TAG_DOC_FUNCTIONS } from './en/tagscript';
export { TAG_DOC_GUIDE } from './guide';
export * from './lookup';
export * from './types';
