// How a function is linked to and searched. Apart from the content, so the page can use these without taking the
// docs in with them (see ./load.ts)

import type { TagDocFunction } from './types';


export function tagFunctionAnchor(fn: TagDocFunction): string {
  return `fn-${fn.names[0].replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
}

export function tagFunctionSearchText(fn: TagDocFunction): string {
  return [
    ...fn.names,
    fn.summary,
    fn.description ?? '',
    fn.syntax,
  ].join(' ').toLowerCase();
}
