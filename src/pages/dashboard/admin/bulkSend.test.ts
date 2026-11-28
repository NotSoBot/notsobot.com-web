import { describe, expect, it, vi } from 'vitest';

import { bulkPhase, keysToSend, mergeRuns, sendInChunks, type BulkPhase, type BulkRun } from './bulkSend';


const describeError = (error: unknown) => (error instanceof Error) ? error.message : String(error);
const items = ['a', 'b', 'c', 'd', 'e'];


describe('sendInChunks', () => {
  it('sends the items in chunks of the size, one after another, in order', async () => {
    const send = vi.fn(async (chunk: Array<string>) => chunk.map(() => null));
    await sendInChunks({items, size: 2, key: (item) => item, send, describeError});
    expect(send.mock.calls.map(([ chunk ]) => chunk)).toEqual([['a', 'b'], ['c', 'd'], ['e']]);
  });

  it('reports the run after each answered chunk', async () => {
    const progress: Array<number> = [];
    await sendInChunks({items, size: 2, key: (item) => item, send: async (chunk) => chunk.map(() => null), onProgress: (run) => progress.push(run.sent), describeError});
    expect(progress).toEqual([2, 4, 5]);
  });

  it('keeps each item’s answer by its key', async () => {
    const run = await sendInChunks({
      items,
      size: 2,
      key: (item) => item,
      send: async (chunk) => chunk.map((item) => (item === 'c') ? 'Taken' : null),
      describeError,
    });
    expect(run).toEqual({total: 5, sent: 5, outcomes: {a: null, b: null, c: 'Taken', d: null, e: null}, failure: null});
  });

  it('stops at a request that fails, leaving the rest unsent and the answers before it kept', async () => {
    const send = vi.fn(async (chunk: Array<string>) => {
      if (chunk.includes('c')) {
        throw new Error('Network error');
      }
      return chunk.map(() => null);
    });
    const run = await sendInChunks({items, size: 2, key: (item) => item, send, describeError});
    expect(send).toHaveBeenCalledTimes(2);
    expect(run).toEqual({total: 5, sent: 2, outcomes: {a: null, b: null}, failure: 'Network error'});
  });

  it('counts an item the response has no answer for as refused, not as gone through', async () => {
    const run = await sendInChunks({items: ['a', 'b'], size: 2, key: (item) => item, send: async () => [null], describeError});
    expect(run.outcomes).toEqual({a: null, b: 'No answer for it'});
  });
});


describe('mergeRuns', () => {
  it('keeps the earlier answers the retry didn’t send again, and takes the retry’s for the ones it did', () => {
    const first: BulkRun = {total: 3, sent: 3, outcomes: {a: null, b: 'Bad cookies', c: 'Bad cookies'}, failure: null};
    const retry: BulkRun = {total: 2, sent: 2, outcomes: {b: null, c: 'Still bad'}, failure: null};
    expect(mergeRuns(first, retry)).toEqual({total: 2, sent: 2, outcomes: {a: null, b: null, c: 'Still bad'}, failure: null});
  });

  it('takes the retry’s failure, the earlier run’s is over', () => {
    const first: BulkRun = {total: 2, sent: 0, outcomes: {}, failure: 'Timed out'};
    const retry: BulkRun = {total: 2, sent: 2, outcomes: {a: null, b: null}, failure: null};
    expect(mergeRuns(first, retry).failure).toBeNull();
  });
});


describe('bulkPhase', () => {
  it.each<[string, BulkRun | null, boolean, BulkPhase]>([
    ['nothing sent yet', null, false, 'idle'],
    ['sending', null, true, 'pending'],
    ['sending a retry', {total: 1, sent: 1, outcomes: {a: 'Bad'}, failure: null}, true, 'pending'],
    ['a request failed', {total: 2, sent: 0, outcomes: {}, failure: 'Timed out'}, false, 'error'],
    ['some were refused', {total: 2, sent: 2, outcomes: {a: null, b: 'Bad'}, failure: null}, false, 'partial'],
    ['every one went through', {total: 2, sent: 2, outcomes: {a: null, b: null}, failure: null}, false, 'done'],
  ])('%s', (_name, run, sending, expected) => {
    expect(bulkPhase(run, sending)).toBe(expected);
  });
});


describe('keysToSend', () => {
  it('is every key before anything was sent', () => {
    expect(keysToSend(['a', 'b'], null)).toEqual(['a', 'b']);
  });

  it('is the refused and the unsent ones after a run', () => {
    const run: BulkRun = {total: 4, sent: 2, outcomes: {a: null, b: 'Bad'}, failure: 'Timed out'};
    expect(keysToSend(['a', 'b', 'c', 'd'], run)).toEqual(['b', 'c', 'd']);
  });
});
