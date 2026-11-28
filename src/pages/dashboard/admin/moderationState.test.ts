import { describe, expect, it } from 'vitest';

import { dialogFormState, ncmecCanSubmit, ncmecFormState, ncmecSetup, type NcmecSetup } from './moderationState';


describe('dialogFormState', () => {
  it.each([
    [{isPending: false, isError: false}, 'idle'],
    [{isPending: true, isError: false}, 'pending'],
    [{isPending: false, isError: true}, 'error'],
    // a retry after an error is pending, not still the error
    [{isPending: true, isError: true}, 'pending'],
  ] as const)('%o is %s', (mutation, state) => {
    expect(dialogFormState(mutation)).toBe(state);
  });
});


describe('ncmecSetup', () => {
  it('is checking until the status arrives', () => {
    expect(ncmecSetup({isError: false})).toBe('checking');
  });

  it('is failed, not unconfigured, when the status request fails', () => {
    expect(ncmecSetup({isError: true})).toBe('failed');
  });

  it.each([
    [{configured: false, environment: 'production'}, 'unconfigured'],
    [{configured: false, environment: 'test'}, 'unconfigured'],
    [{configured: true, environment: 'test'}, 'test'],
    [{configured: true, environment: 'production'}, 'production'],
  ] as const)('reads %o as %s', (data, setup) => {
    expect(ncmecSetup({isError: false, data})).toBe(setup);
  });

  it('keeps what it had when a refetch fails', () => {
    expect(ncmecSetup({isError: true, data: {configured: true, environment: 'production'}})).toBe('production');
  });
});


describe('ncmecCanSubmit', () => {
  it.each([
    ['checking', false],
    ['failed', false],
    ['unconfigured', true],
    ['test', true],
    ['production', true],
  ] as Array<[NcmecSetup, boolean]>)('%s: %s', (setup, allowed) => {
    expect(ncmecCanSubmit(setup)).toBe(allowed);
  });
});


describe('ncmecFormState', () => {
  it.each([
    [{pending: false, error: false, done: null}, 'idle'],
    [{pending: true, error: false, done: null}, 'pending'],
    [{pending: false, error: true, done: null}, 'error'],
    [{pending: false, error: false, done: {status: 'draft'}}, 'saved'],
    [{pending: false, error: false, done: {status: 'finished'}}, 'sent'],
    [{pending: false, error: false, done: {status: 'submitting'}}, 'sent'],
  ] as const)('%o is %s', (input, state) => {
    expect(ncmecFormState(input)).toBe(state);
  });
});
