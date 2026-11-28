import { describe, expect, it } from 'vitest';

import { queryViewState, type QueryViewState } from './queryState';


describe('queryViewState', () => {
  it.each<[string, Parameters<typeof queryViewState>[0], QueryViewState]>([
    ['nothing loaded yet', {isPending: true, hasData: false, isError: false, isFetching: true}, 'loading'],
    ['the first request failed', {isPending: false, hasData: false, isError: true, isFetching: false}, 'failed'],
    ['retrying after the first request failed', {isPending: false, hasData: false, isError: true, isFetching: true}, 'failed'],
    ['a refresh failed with the old data still shown', {isPending: false, hasData: true, isError: true, isFetching: false}, 'stale'],
    ['retrying a failed refresh', {isPending: false, hasData: true, isError: true, isFetching: true}, 'stale'],
    ['a refresh on the way', {isPending: false, hasData: true, isError: false, isFetching: true}, 'refreshing'],
    ['up to date', {isPending: false, hasData: true, isError: false, isFetching: false}, 'ready'],
  ])('%s', (_name, input, expected) => {
    expect(queryViewState(input)).toBe(expected);
  });
});
