import { describe, expect, it } from 'vitest';

import { findMatchingBrackets, TAGSCRIPT_PRESETS, tokenizeTagScript } from './index';

describe('tokenizeTagScript', () => {
  it('losslessly roundtrips all presets, escapes, comments, and unbalanced inputs', () => {
    const samples = [
      ...TAGSCRIPT_PRESETS.map((p) => p.script),
      '\\{escaped\\} plain {unclosed {upper:ok}',
      '{note:ignored {nested} comment}after',
      '{ignore:{set:a|b}{tagcontent}}',
      '{if:1|>=|0|then:{upper:yes}|else:no|finally:!}',
      '{replace:foo|with:bar|in:foo baz}',
      '{"broken": 1}',
    ];

    for (const sample of samples) {
      const tokens = tokenizeTagScript(sample);
      expect(tokens.map((t) => t.text).join('')).toBe(sample);
      // Verify contiguous start/end offsets
      let cursor = 0;
      for (const tok of tokens) {
        expect(tok.start).toBe(cursor);
        expect(tok.end).toBe(cursor + tok.text.length);
        cursor = tok.end;
      }
      expect(cursor).toBe(sample.length);
    }
  });

  it('classifies TagScript function categories, clauses, comments, and unknowns', () => {
    const tokens = tokenizeTagScript('{note:secret} {if:{get:x}|=|1|then:{ai:hi}|else:{bogus:1}}');
    const byText = (text: string) => tokens.find((t) => t.text === text)?.kind;

    expect(byText('{note:secret}')).toBe('comment');
    expect(byText('if')).toBe('fn-control');
    expect(byText('get')).toBe('fn-storage');
    expect(byText('=')).toBe('clause');
    expect(byText('then:')).toBe('clause');
    expect(byText('else:')).toBe('clause');
    expect(byText('ai')).toBe('fn-bot');
    expect(byText('bogus')).toBe('fn-unknown');
  });

  it('highlights JSON keys, literals, and nested TagScript inside {embedjson}', () => {
    const tokens = tokenizeTagScript('{embedjson:{"title": "Hi {user}", "color": 10716486}}');
    expect(tokens.some((t) => t.kind === 'fn-output' && t.text === 'embedjson')).toBe(true);
    expect(tokens.some((t) => t.kind === 'json-key' && t.text === '"title"')).toBe(true);
    expect(tokens.some((t) => t.kind === 'fn-builtin' && t.text === 'user')).toBe(true);
    expect(tokens.some((t) => t.kind === 'json-literal' && t.text === '10716486')).toBe(true);
  });

  it('marks unclosed opening braces as bracket-unclosed', () => {
    const tokens = tokenizeTagScript('hi {upper:abc');
    expect(tokens.some((t) => t.kind === 'bracket-unclosed' && t.text === '{')).toBe(true);
  });

  it('keeps {ignore:...} inner text as ignore token', () => {
    const tokens = tokenizeTagScript('{ignore:{upper:raw}}');
    expect(tokens.some((t) => t.kind === 'fn-control' && t.text === 'ignore')).toBe(true);
    expect(tokens.some((t) => t.kind === 'ignore' && t.text === '{upper:raw}')).toBe(true);
  });
});

describe('findMatchingBrackets', () => {
  it('finds matching open and close brackets at cursor positions', () => {
    const src = '{upper:{user}}';
    expect(findMatchingBrackets(src, 0)).toEqual([0, 13]);
    expect(findMatchingBrackets(src, 1)).toEqual([0, 13]);
    expect(findMatchingBrackets(src, 7)).toEqual([7, 12]);
    expect(findMatchingBrackets(src, 12)).toEqual([7, 12]);
    expect(findMatchingBrackets(src, 13)).toEqual([0, 13]);
    expect(findMatchingBrackets(src, 14)).toEqual([0, 13]);
    expect(findMatchingBrackets('\\{a}', 1)).toBeNull();
  });
});
