import { describe, expect, it } from 'vitest';

import { CommandTypes, type Command, type CommandMetadata, type CommandStat, type CommunityPlatform } from '@/lib/api';

import { buildEntries, commandPath, entryFromPath, matchesScope, platformFromParam, scopeFromParam, variantPlatform, variantPrefix } from './commandMeta';


function metadataItem(overrides: Partial<CommandMetadata> = {}): CommandMetadata {
  return {
    aliases: [],
    args: [],
    category: 'EFFECTS',
    credits: [],
    default_name: 'magik',
    description: 'Distort media',
    dmable: true,
    enabled: true,
    examples: ['magik'],
    external_id: null,
    name: 'magik',
    platform: 'discord',
    premium: null,
    ratelimits: [],
    type: CommandTypes.PREFIXED,
    usage: '',
    ...overrides,
  };
}

function makeCommand(id: string, metadata: Array<CommandMetadata>): Command {
  return {
    enabled: true,
    id,
    media: [],
    metadata,
    preview_example: null,
  };
}


describe('commandMeta multi-platform entries and routing', () => {
  const commands: Array<Command> = [
    makeCommand('media.iv.manipulation.magik', [
      metadataItem({platform: 'discord', type: CommandTypes.PREFIXED, name: 'magik'}),
      metadataItem({platform: 'discord', type: CommandTypes.APPLICATION_SLASH, name: 'magik'}),
      metadataItem({platform: 'telegram', type: CommandTypes.PREFIXED, name: 'magik', scope: 'all'}),
      metadataItem({platform: 'discord', type: CommandTypes.APPLICATION_MENU_MESSAGE, name: 'Magik Message'}),
    ]),
    makeCommand('telegram.stickers', [
      metadataItem({platform: 'telegram', type: CommandTypes.PREFIXED, name: 'sticker', category: 'UTILITY', scope: 'groups'}),
    ]),
  ];

  const stats: Array<CommandStat> = [
    {count: 1000, id: 'media.iv.manipulation.magik', name: 'magik', platform: 'discord', since: 0, type: CommandTypes.APPLICATION_SLASH},
    {count: 300, id: 'media.iv.manipulation.magik', name: 'magik', platform: 'discord', since: 0, type: CommandTypes.PREFIXED},
    {count: 50, id: 'media.iv.manipulation.magik', name: 'magik', platform: 'discord', since: 0, type: CommandTypes.MENTION},
    {count: 420, id: 'media.iv.manipulation.magik', name: 'magik', platform: 'telegram', since: 0, type: CommandTypes.PREFIXED},
    {count: 90, id: 'telegram.stickers', name: 'sticker', platform: 'telegram', since: 0, type: CommandTypes.PREFIXED},
  ];

  it('merges Discord slash/prefix and Telegram into one card ordered Discord slash, Discord prefix, Telegram', () => {
    const entries = buildEntries(commands, stats);
    expect(entries).toHaveLength(3);

    const magik = entries.find((entry) => entry.command.id === 'media.iv.manipulation.magik' && entry.metadata.type === CommandTypes.APPLICATION_SLASH)!;
    expect(magik.platforms).toEqual(['discord', 'telegram']);
    expect(magik.variants.map((v) => `${variantPlatform(v.metadata)}:${v.metadata.type}`)).toEqual([
      `discord:${CommandTypes.APPLICATION_SLASH}`,
      `discord:${CommandTypes.PREFIXED}`,
      `telegram:${CommandTypes.PREFIXED}`,
    ]);
    expect(magik.variants.map((v) => v.uses)).toEqual([1000, 350, 420]);
    expect(magik.uses).toBe(1770);

    const sticker = entries.find((entry) => entry.command.id === 'telegram.stickers')!;
    expect(sticker.platforms).toEqual(['telegram']);
    expect(sticker.uses).toBe(90);
    expect(variantPrefix(sticker.metadata)).toBe('/');
  });

  it('filters cleanly by platform in buildEntries', () => {
    const telegramOnly = buildEntries(commands, stats, (m) => variantPlatform(m) === 'telegram');
    expect(telegramOnly.map((e) => e.command.id)).toEqual(['media.iv.manipulation.magik', 'telegram.stickers']);
    expect(telegramOnly[0].uses).toBe(420);
    expect(telegramOnly[0].platforms).toEqual(['telegram']);
  });

  it('builds and resolves /commands/:id/telegram paths without colliding with Discord prefix', () => {
    const entries = buildEntries(commands, stats);
    const magik = commands[0];
    expect(commandPath(magik, {platform: 'discord', type: CommandTypes.APPLICATION_SLASH})).toBe('/commands/media.iv.manipulation.magik');
    expect(commandPath(magik, {platform: 'discord', type: CommandTypes.PREFIXED})).toBe('/commands/media.iv.manipulation.magik/prefix');
    expect(commandPath(magik, {platform: 'telegram', type: CommandTypes.PREFIXED})).toBe('/commands/media.iv.manipulation.magik/telegram');
    expect(commandPath(commands[1], {platform: 'telegram', type: CommandTypes.PREFIXED})).toBe('/commands/telegram.stickers');

    const resolvedTelegram = entryFromPath(entries, 'media.iv.manipulation.magik', 'telegram');
    expect(resolvedTelegram?.platform).toBe('telegram' satisfies CommunityPlatform);
    expect(resolvedTelegram?.type).toBe(CommandTypes.PREFIXED);

    const filteredEntries = buildEntries(commands, stats, (m) => variantPlatform(m) === 'telegram');
    expect(entryFromPath(filteredEntries, 'media.iv.manipulation.magik', undefined)?.platform).toBe('telegram');
  });

  it('normalizes platform URL params', () => {
    expect(platformFromParam('telegram')).toBe('telegram');
    expect(platformFromParam('discord')).toBe('discord');
    expect(platformFromParam('unknown')).toBe('all');
    expect(platformFromParam(null)).toBe('all');
  });

  it('normalizes and matches Telegram scope filters', () => {
    expect(scopeFromParam('groups')).toBe('groups');
    expect(scopeFromParam('private')).toBe('private');
    expect(scopeFromParam('bogus')).toBe('all');
    expect(scopeFromParam(null)).toBe('all');

    expect(matchesScope({scope: 'all'}, 'groups')).toBe(true);
    expect(matchesScope({scope: 'groups'}, 'groups')).toBe(true);
    expect(matchesScope({scope: 'groups'}, 'private')).toBe(false);
    expect(matchesScope({scope: 'private'}, 'groups')).toBe(false);
    expect(matchesScope({scope: 'private'}, 'all')).toBe(true);
  });
});
