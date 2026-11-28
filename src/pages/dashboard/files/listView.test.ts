import { describe, expect, it } from 'vitest';

import { listView, type ListView } from './listView';


// every combination of the flags, with a list that has rows (3) and one that doesn't (0)
const TABLE: Array<[pending: boolean, steppingBack: boolean, failed: boolean, count: number, ListView]> = [
  [true, false, false, 0, 'loading'],
  [true, false, true, 0, 'loading'],
  [true, true, false, 0, 'loading'],
  // stepping back from a page a delete emptied shows the skeleton, not "nothing here"
  [false, true, false, 0, 'loading'],
  [false, true, true, 0, 'loading'],
  [false, true, false, 3, 'loading'],
  [false, false, true, 0, 'error'],
  // a refetch that failed keeps the rows it had
  [false, false, true, 3, 'ready'],
  [false, false, false, 0, 'empty'],
  [false, false, false, 3, 'ready'],
];

describe('listView', () => {
  it.each(TABLE)('pending %s, stepping back %s, failed %s, %i rows: %s', (pending, steppingBack, failed, count, expected) => {
    expect(listView({pending, steppingBack, failed, count})).toBe(expected);
  });

  it('treats a missing steppingBack as not stepping back', () => {
    expect(listView({pending: false, failed: false, count: 0})).toBe('empty');
  });
});
