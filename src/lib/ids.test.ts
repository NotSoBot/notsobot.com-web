import { describe, expect, it } from 'vitest';

import {
  DISCORD_EPOCH_MS,
  NOTSOBOT_EPOCH_MS,
  asCommunityId,
  asDiscordGuildId,
  asDiscordUserId,
  asOptionalCommunityId,
  asOptionalDiscordGuildId,
  asOptionalDiscordUserId,
  asOptionalUserId,
  asUserId,
  discordSnowflakeTimestamp,
  isSnowflakeString,
  notsoSnowflakeTimestamp,
  type CommunityId,
  type DiscordGuildId,
  type DiscordUserId,
  type UserId,
} from './ids';

describe('branded id types and snowflake timestamps', () => {
  it('enforces distinct branded IDs at compile time', () => {
    const userId = asUserId('111111111111111111');
    const discordUserId = asDiscordUserId('222222222222222222');
    const communityId = asCommunityId('333333333333333333');
    const discordGuildId = asDiscordGuildId('444444444444444444');

    // @ts-expect-error UserId cannot be assigned to DiscordUserId
    const badDiscordUser: DiscordUserId = userId;
    // @ts-expect-error DiscordUserId cannot be assigned to UserId
    const badUser: UserId = discordUserId;
    // @ts-expect-error CommunityId cannot be assigned to DiscordGuildId
    const badGuild: DiscordGuildId = communityId;
    // @ts-expect-error DiscordGuildId cannot be assigned to CommunityId
    const badCommunity: CommunityId = discordGuildId;

    expect(badDiscordUser).toBe(userId);
    expect(badUser).toBe(discordUserId);
    expect(badGuild).toBe(communityId);
    expect(badCommunity).toBe(discordGuildId);
  });

  it('decodes NotSoBot vs Discord epochs accurately', () => {
    const deltaMs = 123456789;
    const rawId = (BigInt(deltaMs) << BigInt(22)).toString();
    expect(notsoSnowflakeTimestamp(asUserId(rawId))).toBe(NOTSOBOT_EPOCH_MS + deltaMs);
    expect(discordSnowflakeTimestamp(asDiscordUserId(rawId))).toBe(DISCORD_EPOCH_MS + deltaMs);
    expect(notsoSnowflakeTimestamp('not-a-snowflake')).toBeNull();
    expect(discordSnowflakeTimestamp('123')).toBeNull();
  });

  it('handles optional helpers and snowflake string validation', () => {
    expect(isSnowflakeString('111111111111111111')).toBe(true);
    expect(isSnowflakeString('abc')).toBe(false);
    expect(asOptionalUserId(null)).toBeNull();
    expect(asOptionalDiscordUserId(undefined)).toBeNull();
    expect(asOptionalCommunityId('')).toBeNull();
    expect(asOptionalDiscordGuildId('444444444444444444')).toBe('444444444444444444');
    expect(asOptionalUserId('111111111111111111')).toBe('111111111111111111');
  });
});
