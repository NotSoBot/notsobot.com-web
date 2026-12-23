import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { FlaggedText } from './FlaggedText';


function render(props: Parameters<typeof FlaggedText>[0]) {
  const root = document.createElement('div');
  root.innerHTML = renderToStaticMarkup(<FlaggedText {...props}/>);
  return root;
}

describe('FlaggedText', () => {
  const text = '😈 malvado y malvado';
  const match = {start: 2, end: 9, kind: 'insult', score: 0.898986};

  it('uses exact code point ranges, even after emoji and with repeated words', () => {
    const root = render({text, spans: [match]});
    expect(root.querySelector('p')?.textContent).toBe(text);
    expect(root.querySelector('mark')?.textContent).toBe('malvado');
    expect(root.querySelector('mark')?.nextSibling?.textContent).toBe(' y malvado');
    expect(root.querySelector('li')?.textContent).toContain('insult');
    expect(root.querySelector('li')?.textContent).toContain('0.899');
    expect(root.querySelector('h4')?.textContent).toBe('Censored words');
  });

  it('lists each classification while highlighting overlapping text once', () => {
    const root = render({text, spans: [
      {...match, start: 12, end: 19}, {...match, start: 4, kind: 'profanity'}, match,
      {...match, end: 500}, {...match, score: NaN},
    ]});
    expect(root.querySelector('p')?.textContent).toBe(text);
    expect(root.querySelectorAll('mark')).toHaveLength(2);
    expect(Array.from(root.querySelectorAll('bdi'), (item) => item.textContent)).toEqual(['malvado', 'lvado', 'malvado']);
  });

  it('distinguishes a current prediction, an empty result and an unavailable scanner', () => {
    const preview = render({text, spans: [match], preview: 'success'});
    expect(preview.querySelector('h4')?.textContent).toBe('Word matches');
    expect(preview.textContent).toContain('Current scan only');
    expect(preview.textContent).not.toContain('Censored words');
    expect(render({text, spans: [], preview: 'success'}).textContent).toContain('no word matches');
    expect(render({text, preview: 'error'}).textContent).toContain('scan failed');
    expect(render({text, spans: []}).textContent).toContain('No word scores');
  });

  it('keeps ordinary text plain and never interprets words as markup', () => {
    expect(render({text}).textContent).toBe(text);
    const root = render({text: '<img src=x>', spans: [{...match, start: 0, end: 11}]});
    expect(root.querySelector('img')).toBeNull();
    expect(root.querySelector('mark')?.textContent).toBe('<img src=x>');
  });
});
