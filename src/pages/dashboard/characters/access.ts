import { createElement } from 'react';
import { Navigate, Outlet } from 'react-router';

import { isOwner, useAuth } from '@/auth';
import { Routes } from '@/config';
import type { UserMe } from '@/lib/api';

// Owner-only beta switch mirrored by `REALM_TABLE_PUBLIC` in notsobot.api and notsogames.com-web.
export const CHARACTER_VAULT_PUBLIC = false;

export function characterVaultOpenTo(user: UserMe | null | undefined): boolean {
  return CHARACTER_VAULT_PUBLIC || isOwner(user);
}

export function RequireCharacterVaultAccess() {
  const { user, status } = useAuth();
  if (!CHARACTER_VAULT_PUBLIC && status === 'loading') {
    return null;
  }
  if (!characterVaultOpenTo(user)) {
    return createElement(Navigate, {to: Routes.DASHBOARD, replace: true});
  }
  return createElement(Outlet);
}
