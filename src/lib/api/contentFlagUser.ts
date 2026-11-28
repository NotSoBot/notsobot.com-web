import type { AdminLegalHold, AdminUser, ContentFlag } from './types';


// What blocking, editing or a legal hold changes on a content flag's `user`, from the user the PATCH sent back (it used
// to copy the block only, so a hold placed from a flag kept its "Hold" button). The hold fields are only copied when
// the api sent them, so an answer without them never wipes what's there. Flags of other users come back as they were
const HOLD_KEYS = ['legal_hold', 'legal_hold_by', 'legal_hold_on', 'legal_hold_reason'] as const;

export function withPatchedUser(flag: ContentFlag, user: AdminUser): ContentFlag {
  if (!flag.user || flag.user.id !== user.id) {
    return flag;
  }
  const hold = Object.fromEntries(HOLD_KEYS.filter((key) => key in user).map((key) => [key, user[key]])) as AdminLegalHold;
  return {
    ...flag,
    user: {
      ...flag.user,
      blocked: user.blocked,
      blocked_reason: user.blocked_reason,
      blocked_until: user.blocked_until,
      flags: user.flags,
      ...hold,
    },
  };
}
