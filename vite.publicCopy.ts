import type { Plugin } from 'vite';

// Shared guides and translations also feed clients outside this site.
// Apply site punctuation before bundling, including the offline dictionaries.
export function publicCopy(text: string): string {
  return text.replace(/ (?:\\u2014|&mdash;|\u2014) /gi, ' · ')
    .replace(/\\u2014|&mdash;|\u2014/gi, '–');
}

export function publicCopyPlugin(): Plugin {
  return {
    name: 'public-copy',
    enforce: 'pre',
    apply: 'build',
    transform(code, id) {
      if (id.includes('/node_modules/') || !/\/(src|worker)\/.*\.(?:[jt]sx?|json)(?:\?|$)/.test(id)) return;
      const result = publicCopy(code);
      if (result !== code) return result;
    },
  };
}
