import { describe, expect, it } from 'vitest';

import { joinSecretCode, joinSecretOf } from './invites';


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
