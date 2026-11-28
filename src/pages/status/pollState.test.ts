import { describe, expect, it } from 'vitest';

import { pollState, type PollState } from './pollState';


describe('a polled status page', () => {
  it.each([
    // hasData, isPending, isError
    [false, true, false, 'loading'],
    [false, false, true, 'failed'],
    [true, false, false, 'ready'],
    [true, false, true, 'stale'],
  ] satisfies Array<[boolean, boolean, boolean, PollState]>)('with data %s, pending %s, error %s is %s', (hasData, isPending, isError, expected) => {
    expect(pollState({hasData, isPending, isError})).toBe(expected);
  });
});
