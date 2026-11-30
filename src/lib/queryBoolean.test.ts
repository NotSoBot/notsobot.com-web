import { describe, expect, it } from 'vitest';

import { parseQueryBoolean, queryFlag } from './queryBoolean';


describe('parseQueryBoolean', () => {
  it('reads the yes words, any case', () => {
    for (const value of ['true', '1', 'yes', 'ok', 'okay', 'TRUE', 'Yes']) {
      expect(parseQueryBoolean(value)).toBe(true);
    }
  });

  it('reads the no words, any case', () => {
    for (const value of ['false', '0', 'no', 'FALSE', 'No']) {
      expect(parseQueryBoolean(value)).toBe(false);
    }
  });

  it('is neither for anything else', () => {
    for (const value of [null, undefined, '', 'maybe', '2', ' true']) {
      expect(parseQueryBoolean(value)).toBeNull();
    }
  });
});

describe('queryFlag', () => {
  it('falls back to its default', () => {
    expect(queryFlag(null)).toBe(false);
    expect(queryFlag('', true)).toBe(true);
    expect(queryFlag('no', true)).toBe(false);
    expect(queryFlag('yes')).toBe(true);
  });
});
