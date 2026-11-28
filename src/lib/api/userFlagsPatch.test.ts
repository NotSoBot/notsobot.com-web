import { describe, expect, it } from 'vitest';

import type { AdminUser } from './types';
import { UserFlags, UserPremiumTypes } from './types';
import { applyFlagChanges, editUserPatch, flagChanges } from './userFlagsPatch';


// The admin Edit user dialog's PATCH body: flags go as the bits turned on and off, never the whole number, so a flag
// granted elsewhere after the dialog loaded survives the save

const loaded = {id: '1', username: 'someone', flags: UserFlags.MODERATOR, premium_type: null} as unknown as AdminUser;


describe('editUserPatch', () => {
  it('sends a flag turned on as flags_add, and no flags', () => {
    const body = editUserPatch(loaded, UserFlags.MODERATOR | UserFlags.API_ACCESS, UserPremiumTypes.NONE);
    expect(body).toEqual({flags_add: UserFlags.API_ACCESS});
    expect(body).not.toHaveProperty('flags');
  });

  it('sends a flag turned off as flags_remove', () => {
    expect(editUserPatch(loaded, 0, UserPremiumTypes.NONE)).toEqual({flags_remove: UserFlags.MODERATOR});
  });

  it('sends both sides when one went on and another off', () => {
    expect(editUserPatch(loaded, UserFlags.API_ACCESS, UserPremiumTypes.NONE)).toEqual({
      flags_add: UserFlags.API_ACCESS,
      flags_remove: UserFlags.MODERATOR,
    });
  });

  it('sends nothing for flags turned on and back off', () => {
    expect(editUserPatch(loaded, loaded.flags, UserPremiumTypes.NONE)).toEqual({});
  });

  it('sends the premium type only when it changed', () => {
    const premium = Object.values(UserPremiumTypes).find((value) => value !== UserPremiumTypes.NONE)!;
    expect(editUserPatch(loaded, loaded.flags, premium)).toEqual({premium_type: premium});
  });
});


describe('applyFlagChanges (the api, and the mock)', () => {
  it('keeps a flag granted elsewhere since the dialog loaded', () => {
    // loaded with MODERATOR, API access granted meanwhile, the dialog turns MODERATOR off
    const now = UserFlags.MODERATOR | UserFlags.API_ACCESS;
    const { flags_add = 0, flags_remove = 0 } = flagChanges(UserFlags.MODERATOR, 0);
    expect(applyFlagChanges(now, flags_add, flags_remove, UserFlags.OWNER)).toBe(UserFlags.API_ACCESS);
  });

  it('never changes a locked bit', () => {
    expect(applyFlagChanges(UserFlags.OWNER, 0, UserFlags.OWNER, UserFlags.OWNER)).toBe(UserFlags.OWNER);
    expect(applyFlagChanges(0, UserFlags.OWNER, 0, UserFlags.OWNER)).toBe(0);
  });
});
