import { describe, expect, it } from 'vitest';

import type { EditorRequest } from './api';
import { createInvitesApi, joinSecretCode, joinSecretOf } from './invites';


describe('createInvitesApi', () => {
  it('posts an invite in chat on the invites’ own route, its code in the path', async () => {
    const calls: Array<{path: string, options: unknown}> = [];
    const request = (async (path: string, options?: unknown) => {
      calls.push({path, options});
      return {posted: false, reason: 'permissions'};
    }) as EditorRequest;
    expect(await createInvitesApi(request).post('abc-DEF_12', 'i-1', 'es')).toEqual({posted: false, reason: 'permissions'});
    expect(calls).toEqual([{
      path: '/activity/invites/abc-DEF_12/post',
      options: {method: 'POST', body: {instance_id: 'i-1', locale: 'es'}, timeout: 60 * 1000},
    }]);
  });
});


describe('profile Join secrets', () => {
  it('round-trips an invite code', () => {
    expect(joinSecretOf('abcDEF-12_34')).toBe('invite:abcDEF-12_34');
    expect(joinSecretCode(joinSecretOf('abcDEF-12_34'))).toBe('abcDEF-12_34');
  });

  it('ignores anything that is not an invite', () => {
    expect(joinSecretCode('template:abc')).toBeNull();
    expect(joinSecretCode('invite:no spaces allowed')).toBeNull();
    expect(joinSecretCode('invite:')).toBeNull();
    expect(joinSecretCode(undefined)).toBeNull();
    expect(joinSecretCode(42)).toBeNull();
  });
});
