import { describe, expect, it } from 'vitest';

import { withPatchedUser } from './contentFlagUser';
import type { AdminUser, ContentFlag, ContentFlagUser } from './types';


const uploader: ContentFlagUser = {
  avatar: null,
  discriminator: '0',
  id: '1',
  username: 'uploader',
  blocked: false,
  blocked_reason: null,
  blocked_until: null,
  flags: 0,
  legal_hold: false,
  legal_hold_reason: null,
};

// only what `withPatchedUser` reads or keeps, the rest of a flag doesn't matter to it
function flagOf(user: ContentFlagUser | null): ContentFlag {
  return {id: '10', user, user_id: user?.id ?? '1'} as unknown as ContentFlag;
}

function patched(changes: Partial<AdminUser>): AdminUser {
  return {...uploader, premium_type: null, ...changes};
}


describe('withPatchedUser', () => {
  it('copies a legal hold onto the flag of the user it was placed on', () => {
    const flag = withPatchedUser(flagOf(uploader), patched({legal_hold: true, legal_hold_reason: 'case 7', legal_hold_on: '2026-11-28T00:00:00Z'}));
    expect(flag.user).toMatchObject({legal_hold: true, legal_hold_reason: 'case 7', legal_hold_on: '2026-11-28T00:00:00Z'});
  });

  it('copies a block, its reason and its end', () => {
    const flag = withPatchedUser(flagOf(uploader), patched({blocked: true, blocked_reason: 'spam', blocked_until: '2026-12-01T00:00:00Z'}));
    expect(flag.user).toMatchObject({blocked: true, blocked_reason: 'spam', blocked_until: '2026-12-01T00:00:00Z'});
  });

  it('keeps the hold when the answer leaves its fields out', () => {
    const held = flagOf({...uploader, legal_hold: true, legal_hold_reason: 'case 7'});
    const answer = patched({blocked: true});
    delete answer.legal_hold;
    delete answer.legal_hold_reason;
    expect(withPatchedUser(held, answer).user).toMatchObject({blocked: true, legal_hold: true, legal_hold_reason: 'case 7'});
  });

  it('leaves another user’s flag as it was', () => {
    const flag = flagOf(uploader);
    expect(withPatchedUser(flag, patched({id: '2', legal_hold: true}))).toBe(flag);
  });

  it('leaves a flag without a user as it was', () => {
    const flag = flagOf(null);
    expect(withPatchedUser(flag, patched({legal_hold: true}))).toBe(flag);
  });

  it('keeps the username and avatar the flag had', () => {
    const flag = withPatchedUser(flagOf(uploader), patched({username: 'renamed', legal_hold: true}));
    expect(flag.user?.username).toBe('uploader');
  });
});
