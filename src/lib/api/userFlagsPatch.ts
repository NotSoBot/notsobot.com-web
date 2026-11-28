import { UserPremiumTypes, type AdminUser, type AdminUserPatch } from './types';


// What the admin Edit user dialog sends for flags: the bits staff turned on (`flags_add`) and off (`flags_remove`), not
// the whole number. `PATCH /admin/users/<id>` applies them to the flags as they are when it saves, so a flag granted
// elsewhere since the dialog opened (API access from an application) stays. A side with no bits is left out
export function flagChanges(loaded: number, edited: number): Pick<AdminUserPatch, 'flags_add' | 'flags_remove'> {
  const add = edited & ~loaded;
  const remove = loaded & ~edited;
  return {
    ...((add) ? {flags_add: add} : {}),
    ...((remove) ? {flags_remove: remove} : {}),
  };
}

// the api's side, for the dev mock: `locked` bits (OWNER) never change from the dashboard
export function applyFlagChanges(current: number, add: number, remove: number, locked: number): number {
  return (current | (add & ~locked)) & ~(remove & ~locked);
}


// The Edit user dialog's PATCH body: only what was changed there. `user` is from when the list loaded, so the premium
// type goes only when it was changed (an absolute value, an untouched one would undo a purchase saved since), and flags
// as the bits turned on and off, never the whole number, which would undo an API access grant saved since
export function editUserPatch(user: AdminUser, flags: number, premiumType: number): AdminUserPatch {
  return {
    ...flagChanges(user.flags, flags),
    ...((premiumType !== (user.premium_type ?? UserPremiumTypes.NONE)) ? {premium_type: premiumType} : {}),
  };
}
