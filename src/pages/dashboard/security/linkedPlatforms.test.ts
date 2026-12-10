import { describe, expect, it } from 'vitest';

import { canUnlinkPlatform } from './linkedPlatforms';


describe('canUnlinkPlatform', () => {
  it('lets a platform go when the other is linked', () => {
    expect(canUnlinkPlatform('discord', {discord: true, telegram: true}, false)).toBe(true);
    expect(canUnlinkPlatform('telegram', {discord: true, telegram: true}, false)).toBe(true);
  });

  it('keeps the only way in', () => {
    expect(canUnlinkPlatform('discord', {discord: true, telegram: false}, false)).toBe(false);
    expect(canUnlinkPlatform('telegram', {discord: false, telegram: true}, false)).toBe(false);
  });

  it('lets the only platform go when their own login can reset itself', () => {
    expect(canUnlinkPlatform('discord', {discord: true, telegram: false}, true)).toBe(true);
    expect(canUnlinkPlatform('telegram', {discord: false, telegram: true}, true)).toBe(true);
  });

  it('counts a third platform without knowing it', () => {
    expect(canUnlinkPlatform('discord', {discord: true, telegram: false}, false)).toBe(false);
  });
});
