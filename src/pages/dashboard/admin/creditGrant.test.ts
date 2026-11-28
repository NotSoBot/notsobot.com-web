import { describe, expect, it } from 'vitest';

import { grantAttempt } from './creditGrant';


const ids = () => {
  let count = 0;
  return () => `request-${++count}`;
};


describe('grantAttempt', () => {
  it('makes a new request id for the first grant', () => {
    expect(grantAttempt(null, '1', 100, ids())).toEqual({userId: '1', amount: 100, requestId: 'request-1'});
  });

  it('sends the same request id again for the same user and amount after an attempt without an answer', () => {
    const newId = ids();
    const first = grantAttempt(null, '1', 100, newId);
    expect(grantAttempt(first, '1', 100, newId).requestId).toBe(first.requestId);
  });

  it.each([
    ['another user', '2', 100],
    ['another amount', '1', 50],
    ['taking away the same amount', '1', -100],
  ])('makes a new request id for %s', (_name, userId, amount) => {
    const newId = ids();
    const first = grantAttempt(null, '1', 100, newId);
    expect(grantAttempt(first, userId, amount, newId)).toEqual({userId, amount, requestId: 'request-2'});
  });
});
