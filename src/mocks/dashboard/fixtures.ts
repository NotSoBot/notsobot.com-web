// Fixture data for the dev-only dashboard mocks. Shapes follow notsobot.api's `to_dict()` output.

import type {
  AdminCreditTransaction,
  AdminApplication,
  AdminEntitlement,
  AdminTagDirectoryItem,
  AdminUser,
  AdminUserEntry,
  AdminVoice,
  ContentFlag,
  GuildRule,
  LLMMemory,
  MeCommandUse,
  Reminder,
  Report,
  ReportMessage,
  Tag,
  TagBlobs,
  TagDirectoryAsset,
  TagDirectoryCategory,
  TagVariables,
  User,
  UserGuild,
  UserFile,
  UserGuildSummary,
  UserMe,
  UserSettings,
  CommunityPlace,
} from '@/lib/api/types';
import deepfryPreview from '@/assets/logos/effects/deepfry.webp';
import magikPreview from '@/assets/logos/effects/magik-animated.webp';
import { DiscordSkus, ReportTypes, TagDirectoryCategories, VoiceCloneTypes } from '@/lib/api/types';
import { toDate } from '@/lib/utils';


export const MOCK_TOKEN = 'dashboard-mock-token';

export const mockUser: UserMe = {
  accent_color: 0xe67e22,
  avatar: null,
  avatar_url: null,
  blocked: false,
  blocked_on: null,
  blocked_reason: null,
  blocked_until: null,
  bot: false,
  // the user's one-on-one DM channel with the bot
  channel_id: '1300000000000000001',
  discord_id: '300505364032389122',
  discriminator: '0000',
  // owner, so the admin section is reachable (`__dashboardMocks.owner(false)` to see the dashboard as everyone else)
  flags: 1,
  id: '300505364032389122',
  premium_badge_hidden: false,
  premium_tier: 'max',
  premium_type: 3,
  username: 'mockuser',
};

const owner: User = {
  avatar: mockUser.avatar,
  avatar_url: null,
  blocked: false,
  blocked_on: null,
  blocked_reason: null,
  blocked_until: null,
  bot: false,
  discord_id: mockUser.discord_id,
  discriminator: mockUser.discriminator,
  flags: 0,
  id: mockUser.id,
  premium_tier: 'max',
  username: mockUser.username,
};


export function createSettings(): UserSettings {
  return {
    activity_profile_status: null,
    application_command_response_type: 0,
    dashboard_pinned_communities: [],
    dashboard_pinned_guilds: [],
    download_quality: '720p',
    auto_embed: [],
    auto_embed_screenshot: false,
    auto_embed_text: true,
    fallbacks_media_image: 0,
    file_upload_name: null,
    file_upload_threshold: 0,
    file_upload_type: 0,
    file_upload_vanity: null,
    game_points_hidden: false,
    game_points_hidden_guilds: false,
    locale: 'en',
    media_font: null,
    ml_audio_elevenlabs: null,
    ml_diffusion_model: null,
    ml_llm_memory_disabled: false,
    ml_llm_model: 'ANTHROPIC_CLAUDE_HAIKU_5_5',
    ml_llm_personality: 'You are a sarcastic but helpful assistant who loves cats.',
    post_gallery: null,
    premium_badge_hidden: false,
    response_display: 0,
    search_provider_images: null,
    search_provider_web: 2,
    timezone: 'America/New_York',
    tts_voice: null,
    units: 'METRIC',
  };
}


function tag(id: string, name: string, content: string, extra: Partial<Tag> = {}): Tag {
  return {
    assets: [],
    community_id: null,
    content,
    created: new Date(Date.now() - Number(BigInt(id) % 400n) * 86400000).toISOString(),
    discord_guild_id: null,
    edited: null,
    guild_id: null,
    id,
    is_command: false,
    is_on_directory: false,
    last_used: new Date(Date.now() - 3600000).toISOString(),
    locked: false,
    name,
    nsfw: false,
    reference_tag: null,
    scanned: 0,
    server_id: null,
    user: owner,
    uses: Number(BigInt(id) % 5000n),
    ...extra,
  };
}


export function createTags(): Array<Tag> {
  const tags: Array<Tag> = [
    tag('1290000000000000140', 'counter', [
      '{set:count;{math:{get:count;0}+1}}',
      '{setglobal:total;{math:{getglobal:total;0}+1}}',
      'You have run this {get:count} times ({getglobal:total} across Discord).',
    ].join('\n'), {uses: 4821, edited: new Date(Date.now() - 86400000 * 3).toISOString()}),
    tag('1290000000000000130', 'quote', '{choose:Stay hungry.|Talk is cheap.|It works on my machine.}', {uses: 512}),
    tag('1290000000000000120', 'cat', '{image:https://cataas.com/cat}', {uses: 1203}),
    tag('1290000000000000110', 'rules', '1. Be nice\n2. No spam\n3. Have fun', {locked: true, uses: 77}),
    tag('1290000000000000100', 'nsfwjoke', 'A very spicy joke goes here.', {nsfw: true, uses: 3}),
  ];
  // an alias has no content of its own and shares its parent's variables and blobs
  tags.push(tag('1290000000000000095', 'count', '', {reference_tag: tags[0], uses: 41}));
  // and an alias of someone else's directory tag (directory tags live under their owner's id)
  const author: User = {...owner, id: '1200000000000000042', premium_tier: 'plus', username: 'tagauthor'};
  const washing = tag('1290000000000000500', 'wash', '', {is_on_directory: true, server_id: author.id, user: author, uses: 9000});
  tags.push(tag('1290000000000000094', 'washing', '', {reference_tag: washing, uses: 1}));
  const words = ['hello', 'ping', 'weather', 'roll', 'meme', 'shrug', 'flip', 'lenny', 'hug', 'pat', 'dance', 'wave', 'tableflip',
    'unflip', 'thonk', 'yeet', 'bonk', 'poll', 'remind', 'math', 'echo', 'avatar', 'banner', 'emoji', 'say', 'time', 'zalgo', 'owo'];
  words.forEach((word, i) => {
    tags.push(tag((1290000000000000090n - BigInt(i * 10)).toString(), word, `{args} ${word}! (tag #${i + 1})`, {uses: (i * 37) % 300}));
  });

  // spread tags over where they can live: the mock user's servers, a server the dashboard doesn't know about,
  // the user's DM with the bot, a group DM, the user's own id (personal/directory tags) and no server at all
  const GUILD_IDS = ['1100000000000000001', '1100000000000000002', '1100000000000000003', '1100000000000000004', '1100000000000000099'];
  const locations: Array<string | null> = [...GUILD_IDS, mockUser.channel_id, '1300000000000000077', mockUser.id, null];
  tags.forEach((item, i) => {
    item.server_id = locations[i % locations.length];
    // only server tags have a guild id; DMs and group DMs are channels
    item.guild_id = (item.server_id && GUILD_IDS.includes(item.server_id)) ? item.server_id : null;
    item.community_id = item.guild_id;
    item.discord_guild_id = item.guild_id;
    item.is_on_directory = item.server_id === mockUser.id;
  });
  return tags;
}


// variables/blobs per tag id; storage key is `${storage_type}:${storage_id}`
export function createVariables(): Map<string, Map<string, Record<string, string>>> {
  const counter = new Map<string, Record<string, string>>([
    [`0:${mockUser.id}`, {count: '42', last_seen: '"2026-10-11"'}],
    ['3:0', {total: '133742', leaderboard: JSON.stringify({top: [{id: mockUser.id, count: 42}], updated: 1760000000000})}],
    ['2:1100000000000000001', {server_count: '17'}],
  ]);
  return new Map([['1290000000000000140', counter]]);
}

export function createBlobs(): Map<string, Map<string, string>> {
  const encode = (value: string) => btoa(String.fromCharCode(...new TextEncoder().encode(value)));
  const quote = new Map<string, string>([
    ['3:0', encode(JSON.stringify(['Stay hungry, stay foolish.', 'Talk is cheap. Show me the code.', 'It works on my machine.'], null, 2))],
    [`0:${mockUser.id}`, encode('my personal favourite quote ✨')],
  ]);
  return new Map([['1290000000000000130', quote]]);
}

export function emptyVariables(): TagVariables {
  return {0: {}, 1: {}, 2: {}, 3: {}};
}

export function emptyBlobs(): TagBlobs {
  return {0: null, 1: null, 2: null, 3: null};
}


const MANAGE_GUILD = 1n << 5n;
const ADMINISTRATOR = 1n << 3n;
const MODERATE_MEMBERS = 1n << 40n;
const MANAGE_MESSAGES = 1n << 13n;
const BAN_MEMBERS = 1n << 2n;


export interface MockGuild {
  summary: UserGuildSummary,
  detail: Omit<UserGuild, 'editable' | 'owner' | 'permissions' | 'premium_server'>,
}

export function createGuildSettings(): UserGuild['settings'] {
  return {
    auto_embed: [],
    auto_embed_gallery: null,
    auto_embed_members: true,
    game_chat: true,
    game_reactions: true,
    auto_embed_screenshot: false,
    auto_embed_text: true,
    ban_clean: 24 * 60 * 60,
    media_font: null,
    ml_diffusion_model: null,
    ml_llm_model: null,
    ml_llm_personality: null,
    moderation_dm_disabled: 0,
    post_gallery: null,
    prefix_command_permissions: 1,
    response_display: null,
    rules_admin_bypass: true,
    search_provider_images: null,
    search_provider_web: null,
    warnings_actions: [],
    warnings_auto: [],
    warnings_auto_exempt: null,
    warnings_expire: null,
    warnings_window: 30 * 24 * 60 * 60,
  };
}

let mockRuleId = 1400000000000000000n;

export function mockRule(options: {
  added?: string,
  admin_bypass?: boolean | null,
  allow: boolean,
  category?: string | null,
  command?: string | null,
  message?: string | null,
  target_id: string,
  target_type: GuildRule['target_type'],
}): GuildRule {
  mockRuleId += 1n;
  return {
    action: 'access',
    added: options.added ?? new Date().toISOString(),
    admin_bypass: options.admin_bypass ?? null,
    category: options.category ?? null,
    command: options.command ?? null,
    id: mockRuleId.toString(),
    target_id: options.target_id,
    target_type: options.target_type,
    user_id: mockUser.id,
    value: {allow: options.allow, message: (options.allow) ? null : options.message ?? null},
  };
}

type PlaceRole = CommunityPlace['role'];

export function discordPlace(id: string, name: string, role: PlaceRole, botPresent = true): CommunityPlace {
  return {bot_present: botPresent, icon_url: null, id, name, platform: 'discord', role, url: `https://discord.com/channels/${id}`};
}

export function telegramPlace(chatId: string, title: string, username: string | null, role: PlaceRole, botPresent = true): CommunityPlace {
  return {bot_present: botPresent, icon_url: null, id: chatId, name: title, platform: 'telegram', role, url: (username) ? `https://t.me/${username}` : null};
}

function guild(id: string, name: string, icon: string | null, permissions: bigint, owner = false): MockGuild {
  const added = new Date(Date.now() - 86400000 * 30).toISOString();
  const canManage = owner || !!(permissions & (MANAGE_GUILD | ADMINISTRATOR));
  const role: PlaceRole = (owner) ? 'owner' : (canManage) ? 'manager' : 'member';
  const places = [discordPlace(id, name, role)];
  return {
    summary: {id, name, icon, icon_url: null, discord_guild_id: id, owner, permissions: permissions.toString(), can_manage: canManage, platforms: places},
    detail: {
      platforms: places,
      telegram: null,
      joinable_platforms: [],
      blocked: false,
      blocked_reason: null,
      blocked_until: null,
      disabled_logger_events: 0,
      discord_guild_id: id,
      features: [],
      icon,
      icon_url: null,
      id,
      locale: null,
      loggers: [{added, channel_id: '1200000000000000022', disabled_events: 0, guild_id: id, ignored_ids: ['1200000000000000011'], type: 0, user_id: mockUser.id}],
      name,
      prefixes: [{added, guild_id: id, prefix: '.', user_id: mockUser.id}, {added, guild_id: id, prefix: 'nsb ', user_id: mockUser.id}],
      rules: [
        mockRule({added, target_type: 'channel', target_id: '1200000000000000011', allow: false}),
        mockRule({added, target_type: 'channel', target_id: '1200000000000000012', category: 'FUN', allow: false, message: 'Fun commands go in #bots'}),
        mockRule({added, target_type: 'guild', target_id: id, command: 'nsfw', allow: false, admin_bypass: false}),
        mockRule({added, target_type: 'role', target_id: '1300000000000000001', command: 'nsfw', allow: true}),
      ],
      settings: createGuildSettings(),
      timezone: 'Europe/London',
    },
  };
}


// a Telegram chat attached to a community that already exists as a Discord server (joined), `role` is the caller's in the chat
function withTelegram(entry: MockGuild, place: CommunityPlace, chat: {chat_id: string, title: string, type: string, username: string | null}): MockGuild {
  const places = [...(entry.summary.platforms ?? []), place];
  entry.summary.platforms = places;
  entry.summary.can_manage = entry.summary.can_manage || place.role !== 'member';
  entry.summary.owner = entry.summary.owner || place.role === 'owner';
  entry.detail.platforms = places;
  entry.detail.telegram = chat;
  return entry;
}

// a community that only exists as a Telegram chat: no Discord server behind it, so nothing Discord-only to configure
function telegramOnly(id: string, title: string, username: string | null, role: PlaceRole): MockGuild {
  const base = guild(id, title, null, 0n, role === 'owner');
  const place = telegramPlace('-100' + id.slice(-9), title, username, role);
  base.summary.discord_guild_id = null;
  base.summary.permissions = '0';
  base.summary.can_manage = role !== 'member';
  base.summary.owner = role === 'owner';
  base.summary.platforms = [place];
  base.detail.discord_guild_id = null;
  base.detail.loggers = [];
  base.detail.prefixes = [];
  base.detail.rules = [];
  base.detail.platforms = [place];
  base.detail.telegram = {chat_id: place.id, title, type: 'supergroup', username};
  return base;
}

export function createGuilds(): Array<MockGuild> {
  const support = guild('1100000000000000001', 'NotSoBot Support', null, ADMINISTRATOR | MANAGE_GUILD, true);
  // the owner has a Telegram-only community (Pixel Pals) they could join to this one
  support.detail.joinable_platforms = ['telegram'];
  const pixelPals = telegramOnly('1100000000000000005', 'Pixel Pals', 'pixelpals', 'owner');
  pixelPals.detail.joinable_platforms = ['discord'];
  return [
    support,
    guild('1100000000000000002', 'Cool Gamers Club', null, MANAGE_GUILD),
    guild('1100000000000000003', 'Art & Memes', null, 0n),
    guild('1100000000000000004', 'A server with a really long name that should truncate nicely', null, ADMINISTRATOR),
    pixelPals,
    // already joined: one community on Discord and Telegram
    withTelegram(
      guild('1100000000000000006', 'Raid Night', null, ADMINISTRATOR | MANAGE_GUILD, true),
      telegramPlace('-1001234567890', 'Raid Night', 'raidnight', 'owner'),
      {chat_id: '-1001234567890', title: 'Raid Night', type: 'supergroup', username: 'raidnight'},
    ),
    // the bot was removed from its Telegram chat
    withTelegram(
      guild('1100000000000000007', 'Garden Club', null, MANAGE_GUILD),
      telegramPlace('-1009876543210', 'Garden Club chat', null, 'manager', false),
      {chat_id: '-1009876543210', title: 'Garden Club chat', type: 'group', username: null},
    ),
  ];
}


// every server NotSoBot knows (`/admin/guilds`): the mock user's (sharing their detail objects, so edits show on both
// sides) plus servers they aren't in, some the bot left, some blocked, and a few the bot is in that never saved settings
export interface MockAdminGuild {
  entry: MockGuild,
  bot: {shard_id: number, updated: string} | null,
  // false: only in `bot_guilds`, no `guilds` row (no name until it's opened)
  saved: boolean,
}

const ADMIN_GUILD_NAMES = ['Pixel Plaza', 'The Lounge', 'Speedrunners United', 'Anime Corner', 'Study Hall', 'Meme Factory', 'Cozy Campfire',
  'Retro Arcade', 'Night Owls', 'Dev Den', 'Music Makers', 'Book Club', 'Garden Gnomes', 'Space Cadets', 'Tea Time', 'Ocean Breeze',
  'Map Makers', 'Puzzle Hunters', 'Chess Club', 'Film Buffs', 'Pet Pals', 'Bread Bakers', 'Cloud Watchers', 'Late Night Radio'];

// the id of the `i`th server in ADMIN_GUILD_NAMES
export function adminGuildId(i: number): string {
  return (1150000000000000000n + BigInt(i) * 4194304n * 997n).toString();
}

const RULE_TARGET_TYPES = ['channel', 'role', 'user'] as const;
const RULE_COMMANDS = ['nsfw', 'imagine', 'ai', 'tag.create', 'deepfry', 'reminders.add'];
const RULE_CATEGORIES = ['FUN', 'AI', 'EFFECTS', 'SEARCH'];

// a stable mix of settings for the `i`th extra server, so its modal and the list have something in them
function fillAdminGuild(detail: MockGuild['detail'], i: number) {
  const added = new Date(Date.now() - 86400000 * (10 + i * 3)).toISOString();
  const targetId = (n: number, type: string) => (type === 'user') ? (400000000000000000n + BigInt(i * 37 + n) * 1009n).toString() : (1200000000000000100n + BigInt(i * 10 + n)).toString();
  const rules: Array<GuildRule> = [];
  if (i % 3 === 0) {
    rules.push(mockRule({added, target_type: 'guild', target_id: detail.id, allow: false}));
    rules.push(mockRule({added, target_type: 'channel', target_id: targetId(0, 'channel'), allow: true}));
  }
  for (let n = 0; n < i % 4; n++) {
    const type = RULE_TARGET_TYPES[(i + n) % 3];
    rules.push(mockRule({added, target_type: type, target_id: targetId(n + 5, type), allow: false, admin_bypass: (n % 3 === 0) ? false : null}));
  }
  if (i % 4 === 1) {
    rules.push(mockRule({added, target_type: 'role', target_id: targetId(8, 'role'), command: 'imagine', allow: true}));
  }
  for (let n = 0; n < (i * 7) % 4; n++) {
    const type = (n === 0) ? 'guild' : RULE_TARGET_TYPES[n % 3];
    rules.push(mockRule({
      added,
      target_type: type,
      target_id: (type === 'guild') ? detail.id : targetId(n + 12, type),
      ...((n % 2) ? {category: RULE_CATEGORIES[(i + n) % RULE_CATEGORIES.length]} : {command: RULE_COMMANDS[(i + n) % RULE_COMMANDS.length]}),
      allow: false,
    }));
  }
  detail.rules = rules;
  detail.loggers = Array.from({length: (i * 5) % 4}, (_, n) => ({
    added,
    channel_id: (1200000000000000200n + BigInt(i * 4 + n)).toString(),
    disabled_events: 0,
    guild_id: detail.id,
    ignored_ids: [],
    type: n,
    user_id: mockUser.id,
  }));
  detail.features = [
    ...((i % 5 === 0) ? ['AI_ACCESS'] : []),
    ...((i % 7 === 3 || i === 0) ? ['FREE_CUSTOM_COMMANDS'] : []),
  ];
  detail.prefixes = detail.prefixes.slice(0, 1 + (i % 2));
}

export function createAdminGuilds(guilds: Array<MockGuild>): Array<MockAdminGuild> {
  const updated = new Date(Date.now() - 3600000 * 5).toISOString();
  const extras = ADMIN_GUILD_NAMES.map((name, i): MockAdminGuild => {
    const id = adminGuildId(i);
    const entry = guild(id, name, null, 0n);
    fillAdminGuild(entry.detail, i);
    if (i % 6 === 2) {
      entry.detail.blocked = true;
      entry.detail.blocked_reason = (i % 12 === 2) ? 'Raiding other servers with the bot' : null;
    }
    // every 4th one the bot left; unsaved ones only come from `bot_guilds`, so the bot is always in those
    const left = i % 4 === 3;
    return {entry, bot: (left) ? null : {shard_id: i % 8, updated}, saved: left || i % 7 !== 5};
  });
  return [
    ...guilds.map((entry, i) => ({entry, bot: {shard_id: i, updated}, saved: true})),
    ...extras,
  ];
}


export function guildEditable(summary: UserGuildSummary): UserGuild['editable'] {
  const permissions = BigInt(summary.permissions);
  const admin = summary.owner || !!(permissions & ADMINISTRATOR);
  const manage = admin || !!(permissions & MANAGE_GUILD);
  const moderate = admin || !!(permissions & MODERATE_MEMBERS);
  const messages = admin || !!(permissions & MANAGE_MESSAGES);
  const ban = admin || !!(permissions & BAN_MEMBERS);
  // the Telegram chat's owner or admins can change what's shared (settings, tags, reminders), never what's Discord's
  const places = summary.platforms ?? [];
  const telegram = places.some((place) => place.platform === 'telegram' && place.role !== 'member');
  const hasDiscord = !!summary.discord_guild_id;
  return {
    prefixes: hasDiscord && manage,
    rules: hasDiscord && manage,
    rules_admin: hasDiscord && admin,
    loggers: hasDiscord && manage,
    settings: (hasDiscord && manage) || telegram,
    music: hasDiscord && manage,
    moderation: hasDiscord && moderate,
    reminders: (hasDiscord && messages) || telegram,
    tags: (hasDiscord && (manage || ban)) || telegram,
  };
}


/* admin (owner only) */

const ADMIN_NAMES = ['cake', 'foxbot', 'pixelpanda', 'nightowl', 'tagwizard', 'memelord', 'quietcat', 'bytebard', 'lumen', 'rustacean',
  'saltyspoon', 'gearhead', 'mossy', 'zephyr', 'kettle', 'orbit', 'pebble', 'velvet', 'wren', 'yonder', 'ziggy', 'acorn', 'blip', 'cobalt',
  'dune', 'ember', 'fable', 'gully', 'harbor', 'inkwell'];

export function createAdminUsers(): Array<AdminUser> {
  return ADMIN_NAMES.map((name, i) => ({
    avatar: null,
    blocked: i % 11 === 4,
    blocked_reason: (i === 15)
      ? 'Repeatedly uploaded unsafe images through tags after two warnings in the support server, then made alt accounts to keep doing it. See the mod log thread from March for the full history and the screenshots.'
      : (i % 11 === 4) ? 'Repeated unsafe uploads' : null,
    // one timed block, the rest permanent
    blocked_until: (i === 4) ? new Date(Date.now() + 3 * 86400000).toISOString() : null,
    discord_id: (200000000000000000n + BigInt(i) * 7919n).toString(),
    discriminator: (i % 7 === 3) ? String(1000 + i * 37).padStart(4, '0') : '0',
    flags: (i === 0) ? 1 : (i === 5) ? 4 : 0,
    id: (400000000000000000n + BigInt(i) * 7919n).toString(),
    premium_type: [0, 0, 2, 0, 3, 0, 1][i % 7],
    username: name,
  }));
}


const CATEGORIES = ['unsafe', 'unsafe_child_safety', 'unsafe_nudity', 'review_child_safety', 'review'];
const ACTIONS = ['blocked', 'replaced', 'logged', 'not_hosted'];
const LABELS = ['nudity', 'sexual', 'violence', 'gore', 'self_harm', 'hate', 'minor'];

export function createContentFlags(users: Array<AdminUser>): Array<ContentFlag> {
  const flags: Array<ContentFlag> = [];
  // a handful of users carry most of the flags, like real data
  const owners = [1, 1, 1, 1, 2, 2, 2, 5, 5, 7, 9, 12, 12, 12, 12, 12, 15, 18, 21, 21];
  for (let i = 0; i < 64; i++) {
    const user = users[owners[i % owners.length]];
    const category = CATEGORIES[i % CATEGORIES.length];
    // Case 9048 matches an earlier file with a different category and awaits individual review.
    const status = (i === 16) ? 4 : [0, 0, 1, 2, 0, 3, 2][i % 7];
    // filtered text (tag outputs, prompts): no media, the text lives in `query`
    const text = i % 8 === 5;
    const video = !text && i % 4 === 0;
    const frames = (text) ? 0 : (video) ? 12 + (i % 30) : 1;
    const flagged = [LABELS[i % LABELS.length], ...((i % 3 === 0) ? [LABELS[(i + 2) % LABELS.length]] : [])];
    const created = new Date(Date.now() - i * 5 * 3600000).toISOString();
    // some confirmed ones came in already matching an earlier confirmed flag (the hashes repeat every 16)
    const hashMatch = i === 16 || (status === 1 && i >= 16 && i % 2 === 0);
    // tag outputs made by a mediascript: the script is the query, and there's no source url (it loads its own media)
    const mediascript = !text && i % 5 === 4;
    const prompt = !text && !mediascript && i % 3 === 0;
    // the hourly AI review: the newest flags haven't been reviewed yet, mediascript ones have no media to look at
    const needsReview = category.startsWith('review') || i % 9 === 0;
    // auto-confirmed ones are never pending, so never auto reviewed
    const autoReviewed = i >= 6 && i < 40 && !needsReview && !category.includes('child_safety') && !hashMatch;
    const reviewApplied = autoReviewed && (status === 1 || status === 2) && i % 3 !== 1 && (text || i % 7 !== 3);
    const decision = (status === 2) ? 'dismiss' : (status === 1) ? 'confirm' : (['escalate', 'dismiss', 'confirm'] as const)[i % 3];
    flags.push({
      action: ACTIONS[i % ACTIONS.length],
      auto_confirmed_from: (hashMatch) ? String(9000 + 64 - (i - 16)) : null,
      // mediascript flags would fail the same way (no source url), but the mock's are all flagged for human review
      auto_review: (!autoReviewed) ? null : (!text && i % 7 === 3) ? {
        applied: false,
        error: 'URL returned 404',
        reviewed_at: new Date(Date.parse(created) + 2 * 3600000).toISOString(),
        sha256_match: null,
      } : {
        applied: reviewApplied,
        categories: (decision === 'confirm') ? [flagged[0]] : [],
        confidence: (reviewApplied) ? 'high' : (['medium', 'low'] as const)[i % 2],
        decision,
        model: i < 24 ? 'gpt-6.1-terra' : 'claude-haiku-5-5',
        provider: i < 24 ? 'openai' : undefined,
        batch_id: i < 24 ? `batch_mock_${i}` : `msgbatch_mock_${i}`,
        message_id: i < 24 ? `resp_mock_${String(i).padStart(48, '0')}` : `msg_mock_${i}`,
        reason: (decision === 'dismiss') ? 'The image shows a cartoon character in a swimsuit. No nudity is visible.' :
          (decision === 'escalate') ? 'The available frames are inconclusive.' : `Clearly shows ${flagged[0]} (mock #${i}).`,
        reviewed_at: new Date(Date.parse(created) + 2 * 3600000).toISOString(),
        sha256_match: (text) ? null : i % 4 !== 3,
      },
      category,
      channel_id: (i % 5) ? (1200000000000000000n + BigInt(i)).toString() : null,
      command_id: ['imagine', 'mirror', 'deepfry', 'caption', 'tag'][i % 5],
      created,
      flagged: (category.startsWith('unsafe')) ? flagged : [],
      flagged_for_review: (category.startsWith('review')) ? flagged : [],
      frames,
      frames_flagged: (text) ? [] : (video) ? [2, 3, 7].filter((frame) => frame < frames) : [0],
      // most pending media flags, never child safety or `needs_human_review` ones (the model review never sees those)
      frames_kept: !text && status === 0 && !needsReview && !category.includes('child_safety') && i % 3 !== 2,
      // most from the support server, the rest spread over some of the admin list's servers
      community_id: (i % 5) ? ((i % 3) ? '1100000000000000001' : adminGuildId([2, 5, 9, 14][(i % 5) - 1])) : null,
      guild_id: (i % 5) ? ((i % 3) ? '1100000000000000001' : adminGuildId([2, 5, 9, 14][(i % 5) - 1])) : null,
      id: String(9000 + 64 - i),
      message_id: (i % 5) ? (1310000000000000000n + BigInt(i) * 13n).toString() : null,
      mimetype: (text) ? 'text/plain' : (video) ? 'video/mp4' : ['image/png', 'image/gif', 'image/jpeg', 'image/webp'][i % 4],
      model: (i % 2) ? 'safety-scan-v3' : 'safety-scan-v2',
      needs_human_review: needsReview,
      notes: (i % 6 === 0) ? 'Checked hash against known list, no match.' : null,
      pdq: (text) ? null : Array.from({length: 64}, (_, j) => ((i * 31 + j * 7) % 16).toString(16)).join(''),
      platform: 'discord',
      platform_community_id: (i % 5) ? ((i % 3) ? '1100000000000000001' : String(770000000000000000n + BigInt(i) * 17n)) : null,
      platform_user_id: user.discord_id ?? user.id,
      // one per kind of scan, the oldest flags are from before it was recorded
      prompt_hash: (i >= 48) ? null : Array.from({length: 64}, (_, j) => (((text) ? 3 : 11) + j * 7 + (i % 2) * j).toString(16).slice(-1)).join(''),
      query: (text) ? ((i % 16 === 5) ? `フィルターに引っかかったタグの出力 #${i}` : `{tag output that tripped the filter #${i}}`)
        : (mediascript) ? `load https://media.invalid/attachments/${1300000000000000000n + BigInt(i)}/input_${i}.png\nresize 512 512\ncaption "mock #${i}"\nrender`
        : (prompt) ? `a picture of something weird #${i}` : null,
      query_type: (mediascript) ? 'mediascript' : (prompt) ? 'prompt' : null,
      // an applied AI verdict is the review, so it's at the same time
      reviewed_at: (status) ? new Date(Date.parse(created) + ((reviewApplied) ? 2 : 1) * 3600000).toISOString() : null,
      reviewed_by: (status && !reviewApplied) ? mockUser.id : null,
      scores_worst: {nudity: (i % 10) / 10 + 0.05, violence: ((i * 3) % 10) / 10, minor: (i % 4) / 7},
      // the hashes repeat every 16 flags (the same media flagged again), and the sha256 shifts halfway through so those
      // halves only match by pdq (visually similar), for the "confirm the matches too?" dialog
      sha256: Array.from({length: 64}, (_, j) => ((i * 13 + j * 5 + Math.floor(i / 32)) % 16).toString(16)).join(''),
      size: 40000 + i * 12345,
      // never rendered as media; it's only here so the page has something to (not) show
      source_url: (text || mediascript) ? null : `https://media.invalid/attachments/${1300000000000000000n + BigInt(i)}/upload_${i}.${(video) ? 'mp4' : 'png'}`,
      status,
      tag_id: (i % 5 === 4) ? '1290000000000000140' : null,
      // Two pending prompt replacements, one with saved evidence and one from before word scores were kept.
      ...((i === 21 || i === 29) ? {
        auto_review: null,
        category: 'unsafe',
        censor_spans: (i === 21) ? [{start: 15, end: 22, kind: 'insult', score: 0.898986}] : null,
        command_id: 'tools.ml.edit',
        flagged: [],
        flagged_for_review: [],
        model: 'notsosafety-text-v2.4-base',
        needs_human_review: false,
        query: 'Dibuja un mago malvado con ojos negros.',
        scores_worst: {threats: 0.02, hate: 0.01, harassment: 0.005, self_harm: 0.003, gore: 0.001, sexual: 0.001, child_safety: 0},
        tag_id: null,
        translation: 'Draw an evil wizard with black eyes.',
        translation_language: 'es',
      } : {}),
      user: {
        avatar: user.avatar,
        blocked: user.blocked,
        blocked_reason: user.blocked_reason,
        blocked_until: user.blocked_until,
        discriminator: user.discriminator,
        flags: user.flags,
        id: user.id,
        username: user.username,
      },
      user_id: user.id,
    });
  }
  return flags;
}


export function adminUserEntries(users: Array<AdminUser>, flags: Array<ContentFlag>, reports: Array<Report>): Array<AdminUserEntry> {
  return users.map((user) => {
    const own = flags.filter((flag) => flag.user_id === user.id);
    const last = own.map((flag) => String(flag.created)).sort().pop() ?? null;
    return {
      // made up but stable per user
      commands: Number(BigInt(user.id) % 4000n) * 3,
      // up to about 20 MB for each of their files
      files_size: Number(BigInt(user.id) % 41n) * Number(BigInt(user.id) % 20_000_000n + 50_000n),
      owned: {
        applications: Number(BigInt(user.id) % 3n),
        files: Number(BigInt(user.id) % 41n),
        reminders: Number(BigInt(user.id) % 7n),
        tags: Number(BigInt(user.id) % 23n),
        voices: Number(BigInt(user.id) % 4n),
      },
      first_seen: (BigInt(user.id) % 4000n) ? new Date(Date.UTC(2021, Number(BigInt(user.id) % 36n), 1)).toISOString() : null,
      content_flags: {
        confirmed: own.filter((flag) => flag.status === 1).length,
        dismissed: own.filter((flag) => flag.status === 2).length,
        // like the api: flags with a hard `flagged` label, the rest were only for review
        flagged: own.filter((flag) => flag.flagged?.length).length,
        last_flagged_at: last,
        pending: own.filter((flag) => flag.status === 0).length,
        reported: own.filter((flag) => flag.status === 3).length,
        total: own.length,
        unsure: own.filter((flag) => flag.status === 4).length,
      },
      reports: reports.filter((report) => report.target_id === user.id).length,
      reports_sent: reports.filter((report) => report.user?.id === user.id).length,
      warnings: Number(BigInt(user.id) % 3n),
      user,
    };
  });
}


const DIRECTORY_SAMPLES: Array<[string, string, string]> = [
  ['weather', 'Weather lookup', '{js:\nconst city = args.join(" ") || "London";\nconst res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=3`);\nreturn res.text();\n}'],
  ['8ball', 'Magic 8-ball', '{choose:It is certain.|Ask again later.|Very doubtful.|Without a doubt.|My sources say no.}'],
  ['hug', 'Hug someone', '{user} hugs {args}! {image:https://example.invalid/hug.gif}'],
  ['roll', 'Dice roller', '{set:sides;{if:{args}|=|;6;{args}}}You rolled a {random:1;{get:sides}} on a d{get:sides}'],
  ['counter', 'Global counter', '{setglobal:n;{math:{getglobal:n;0}+1}}This tag has run {getglobal:n} times.'],
  ['spam', 'Totally normal tag', ('@everyone free nitro https://not-a-scam.invalid\n').repeat(40)],
];

const CATEGORY_VALUES: Array<TagDirectoryCategory> = Object.values(TagDirectoryCategories);

// placeholder listing media (inline svgs, so there's nothing to host), `TagDirectoryAssets.to_dict()` shaped
export function sampleDirectoryAssets(directoryId: string, name: string, count: number): Array<TagDirectoryAsset> {
  return Array.from({length: count}, (_, i) => {
    const id = `${directoryId}${i}`;
    const hue = (Number(BigInt(directoryId) % 360n) + i * 70) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">` +
      `<rect width="640" height="360" fill="hsl(${hue} 45% 28%)"/><circle cx="520" cy="80" r="140" fill="hsl(${hue} 55% 38%)"/>` +
      `<text x="40" y="200" font-family="sans-serif" font-size="64" font-weight="700" fill="#fff">.${name}</text>` +
      `<text x="40" y="250" font-family="sans-serif" font-size="28" fill="#ffffffb0">example ${i + 1}</text></svg>`;
    return {
      filename: `${id}.svg`,
      filename_base: id,
      id,
      metadata: {duration: 0, extension: 'svg', framecount: 1, height: 360, mimetype: 'image/svg+xml', size: svg.length, width: 640},
      position: i,
      urls: {cdn: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`},
    };
  });
}

export function createAdminDirectory(users: Array<AdminUser>): Array<AdminTagDirectoryItem> {
  const items: Array<AdminTagDirectoryItem> = [];
  for (let i = 0; i < 34; i++) {
    const [ name, title, content ] = DIRECTORY_SAMPLES[i % DIRECTORY_SAMPLES.length];
    const user = users[(i * 3) % users.length];
    const id = (1280000000000000000n + BigInt(i) * 101n).toString();
    const created = new Date(Date.now() - (i + 1) * 86400000).toISOString();
    const verified = [1, 1, 0, 2, 1, 0, 2][i % 7];
    const tagName = (i < DIRECTORY_SAMPLES.length) ? name : `${name}${i}`;
    // most verified listings have media (public), a few pending ones too (only staff and the owner see those)
    const assetCount = (verified === 2) ? [0, 1, 3][i % 3] : (verified === 1 && i % 5 === 2) ? 2 : 0;
    items.push({
      // every category shows up, `Other` included
      category: CATEGORY_VALUES[i % CATEGORY_VALUES.length],
      assets: sampleDirectoryAssets(id, tagName, assetCount),
      created,
      description: (i % 4 === 3) ? '' : `${title} tag. Example description that explains what this tag does and how to use it.`,
      edited: null,
      id,
      server_count: (i * 17) % 90,
      tag: {
        content,
        created,
        edited: null,
        guild_id: null,
        id,
        locked: i % 2 === 1,
        name: tagName,
        nsfw: i % 8 === 5,
        server_id: user.id,
        user_id: user.id,
        uses: (i * 211) % 5000,
      },
      title: (i < DIRECTORY_SAMPLES.length) ? title : `${title} ${i}`,
      user: (i === 7) ? null : {
        avatar: user.avatar,
        discriminator: user.discriminator,
        flags: user.flags,
        id: user.id,
        premium_tier: (user.flags & 1 || user.premium_type === 1 || user.premium_type === 4) ? 'max' : (user.premium_type === 3) ? 'plus' : (user.premium_type === 2) ? 'premium' : null,
        premium_type: user.premium_type,
        username: user.username,
      },
      verified,
    });
  }
  return items;
}


const REPORT_CONTENT = [
  ['`.imagine` hangs forever on large prompts and never replies, no error either', 'mirror does nothing on gifs with transparency, output is a black box',
    'tag `weather` throws "Unknown Variable" since yesterday\nworked fine before the update', 'slash `/caption` says the interaction failed but the image still posts'],
  ['spamming the same tag in every channel and pinging @everyone through it', 'keeps using `.tag` to post slurs after being asked to stop',
    'impersonating a NotSoBot dev in DMs and asking people for their tokens'],
  ['whole server is built around abusing the image commands to post gore', 'server advertises selling stolen accounts, bot is in their #shop channel'],
  ['used `.imagine` to make this and posted it in a sfw channel', 'this caption has someone\'s home address in it'],
  ['tag posts a different nsfw image every time it\'s used', 'tag is just a mass ping of every role in the server'],
];

function reportUser(user: AdminUser) {
  return {
    avatar: user.avatar,
    blocked: user.blocked,
    blocked_on: null,
    blocked_reason: user.blocked_reason,
    blocked_until: user.blocked_until,
    bot: false,
    discriminator: user.discriminator,
    flags: user.flags,
    id: user.id,
    username: user.username,
  };
}

export function createReports(users: Array<AdminUser>): Array<Report> {
  const reports: Array<Report> = [];
  for (let i = 0; i < 37; i++) {
    const reporter = users[(i * 7) % users.length];
    const type = [0, 1, 3, 2, 4, 0][i % 6];
    const status = [0, 0, 1, 0, 2, 1, 0][i % 7];
    const contents = REPORT_CONTENT[type];
    const dm = i % 4 === 3;
    // odd ones, so none of them land in the mock user's own (every other one)
    const anonymous = i % 12 === 5;
    const created = new Date(Date.now() - i * 7 * 3600000).toISOString();
    reports.push({
      // website reports weren't sent from anywhere in discord
      channel_id: (anonymous) ? null : (dm) ? (1300000000000000000n + BigInt(i)).toString() : (1200000000000000000n + BigInt(i % 3)).toString(),
      content: contents[Math.floor(i / 6) % contents.length],
      created,
      guild_id: (dm || anonymous) ? null : '1100000000000000001',
      id: String(7000 + 37 - i),
      message_id: (anonymous) ? null : (1320000000000000000n + BigInt(i) * 17n).toString(),
      notes: (status && i % 3 === 0) ? 'Fixed in the last deploy.' : null,
      reviewed_at: (status) ? new Date(Date.parse(created) + 2 * 3600000).toISOString() : null,
      reviewed_by: (status) ? mockUser.id : null,
      status,
      // some message reports are of a tag's output
      tag_id: (type === 3 && i % 12 === 2) ? ['1400000000000000007', '1400000000000000013'][Math.floor(i / 12) % 2] : null,
      // a couple of targets get reported more than once
      target_id: (type === 1 || type === 3) ? users[[4, 12, 4, 21][Math.floor(i / 6) % 4]].id
        : (type === 2) ? ['1100000000000000099', '1100000000000000042'][i % 2]
        : (type === 4) ? ['1400000000000000007', '1400000000000000013'][i % 2]
        : null,
      type,
      // `syncReportReplies` fills these in from the conversation
      replies: 0,
      last_reply: null,
      last_activity: null,
      // a few bug reports came from the website logged out, two of them from the same place
      ip_hash: (anonymous) ? ['4f1c9a7e2b6d8053', '9a3e5d71c0b2f846'][Math.floor(i / 12) % 2].padEnd(64, '0') : null,
      user: (anonymous) ? null : reportUser(reporter),
      // like the api, the reported user of user and message reports when they're in the database (one never is)
      target_user: (type === 1 || type === 3) && i % 9 !== 0 ? reportUser(users[[4, 12, 4, 21][Math.floor(i / 6) % 4]]) : null,
    });
  }
  const roomId = 'table-24';
  const author = reportUser(users[4]);
  const reporter = reportUser(users[1]);
  const now = Date.now();
  reports.unshift({
    ...reports[0], id: '7038', type: ReportTypes.ROOM_CHAT, channel_id: null, guild_id: null, message_id: null,
    user: reporter, target_user: author, target_id: author.id, content: `Game room chat · ${roomId} · message m2`,
    chat_evidence: {
      room_id: roomId, message_id: 'm2',
      messages: [
        {id: 'm1', at: now - 16000, user_id: reporter.id, phrase: 'good_luck'},
        {id: 'm2', at: now - 12000, user_id: author.id, text: 'Leave the table. I already told you twice.'},
        {id: 'm3', at: now - 8000, user_id: reporter.id, text: 'I just joined to play.'},
      ],
    },
  });
  return reports;
}

// a few reports with a conversation going: staff asking for more, the reporter answering (staff ids only on the admin side)
export function createReportMessages(reports: Array<Report>): Map<string, Array<ReportMessage>> {
  const threads = new Map<string, Array<ReportMessage>>();
  reports.forEach((report, i) => {
    // not the newest one, its replies would be in the future
    if (i === 0 || i % 3 !== 0) {
      return;
    }
    const start = toDate(report.created).getTime();
    const at = (hours: number) => new Date(start + hours * 3600000).toISOString();
    const items: Array<ReportMessage> = [
      {author: 'staff', author_id: mockUser.id, content: 'Thanks for the report! Do you remember roughly when this happened, and in which channel?', created: at(1), id: `${report.id}01`, status: null},
    ];
    // the rest are waiting on the reporter
    if (i % 9 === 0) {
      // some not in english, for the admin side's Translate
      const content = (i % 18 === 0) ? '送信する1時間ほど前、#generalで。2回起きました。' : 'Around an hour before I sent it, in #general. It happened twice.';
      items.push({author: 'reporter', author_id: report.user?.id ?? '0', content, created: at(1.5), id: `${report.id}02`, status: null});
    }
    if (report.status !== 0 && report.reviewed_at) {
      items.push({author: 'staff', author_id: mockUser.id, content: null, created: report.reviewed_at, id: `${report.id}03`, status: report.status as ReportMessage['status']});
    }
    threads.set(report.id, items);
  });
  return threads;
}

// `replies`/`last_reply`/`last_activity` from the conversation, like the api's `report_reply_stats`
export function syncReportReplies(report: Report, messages: Array<ReportMessage>): void {
  const replies = messages.filter((message) => message.content !== null);
  const last = replies[replies.length - 1];
  report.replies = replies.length;
  report.last_reply = (last) ? {author: last.author, created: last.created} : null;
  report.last_activity = messages[messages.length - 1]?.created ?? null;
}


// the mock user's command history (`/users/@me/commands`), newest first: a few hundred uses over ~2 years, mostly in
// their servers (and a server they've left), some in DMs, a few with commands the bot doesn't list anymore
export function createCommandUses(): Array<MeCommandUse> {
  // [command id, name, type, platform]
  const commands: Array<[string, string | null, MeCommandUse['command_type'], ('discord' | 'telegram')?]> = [
    ['tag.show', 'tag', 0], ['tag.show', 'tag show', 1], ['tag.create', 'tag create', 0], ['ping', 'ping', 0],
    ['image.caption', 'caption', 0], ['image.caption', 'caption', 1], ['ai.chat', 'chat', 1], ['image.reverse', 'reverse', 3],
    ['info.user', 'userinfo', 2], ['reminder.create', 'reminder create', 1], ['oldcommand', null, 0], ['ai.chat', 'chat', 4],
    ['ai', 'ai', 0, 'telegram'], ['media.iv.manipulation.magik', 'magik', 0, 'telegram'],
    // a custom command (`.<tagname>`), the fallback's prefixed variant has no name
    ['tag.show.custom.command', '', 0],
  ];
  const results = ['ran', 'ran', 'ran', 'ran', 'ran', 'ran', 'run_error', 'argument_error', 'ratelimited', 'blocked', null];
  const places: Array<[string | null, string]> = [
    ['1100000000000000001', '1200000000000000010'], ['1100000000000000001', '1200000000000000011'],
    ['1100000000000000002', '1200000000000000020'], ['1100000000000000003', '1200000000000000030'],
    ['1100000000000000009', '1200000000000000090'], [null, mockUser.channel_id ?? '1200000000000000099'],
  ];
  const first = Date.now() - 730 * 86400000;
  const uses: Array<MeCommandUse> = [];
  for (let i = 0; i < 260; i++) {
    const [ commandId, name, type, platform ] = commands[(i * 7) % commands.length];
    const [ guildId, channelId ] = (platform === 'telegram')
      ? ['1100000000000000006', '-1001998877665']
      : places[(i * 5) % places.length];
    uses.push({
      channel_id: channelId,
      command_id: commandId,
      command_name: name,
      command_type: type,
      guild_id: guildId,
      platform: platform ?? 'discord',
      result: results[(i * 3) % results.length],
      // denser towards now
      timestamp: new Date(first + (Date.now() - first) * Math.sqrt(i / 259)).toISOString(),
    });
  }
  return uses.reverse();
}


// the mock user's own reminders (`/users/@me/reminders`), soonest first
export function createReminders(): Array<Reminder> {
  const hour = 3600000;
  const rows: Array<[number, string, string | null, boolean, number | null]> = [
    // [hours from now, content, guild id, all day, length in hours]
    [0.5, 'take the pizza out', '1100000000000000002', false, null],
    [5, '', '1100000000000000001', false, null],
    [26, 'dentist appointment\nbring the insurance card', null, true, null],
    [72, 'stream with the club', '1100000000000000002', false, 3],
    [24 * 30, 'renew the domain before it expires!! '.repeat(4).trim(), '1100000000000000004', false, null],
  ];
  return rows.map(([ hours, content, guildId, isAllDay, length ], i) => {
    const start = Date.now() + hours * hour;
    return {
      channel_id: (guildId) ? (1200000000000000000n + BigInt(i)).toString() : mockUser.channel_id,
      community_id: guildId,
      content,
      discord_guild_id: guildId ? String(BigInt(guildId) + 1000n) : null,
      id: (1320000000000000000n + BigInt(i) * 4194304n).toString(),
      is_all_day: isAllDay,
      message_id: (i % 2 === 0) ? (1330000000000000000n + BigInt(i)).toString() : null,
      platform: 'discord',
      position: i + 1,
      timestamp_end: (length) ? new Date(start + length * hour).toISOString() : null,
      timestamp_start: new Date(start).toISOString(),
    };
  });
}


// what NotSoAI remembers about the mock user, oldest first like the api
export function createLLMMemories(): Array<LLMMemory> {
  const day = 86400000;
  const rows: Array<[number, string, string | null]> = [
    // [days ago, content, guild id]
    [40, 'Their name is Sam', null],
    [21, 'Their birthday is March 3', null],
    [9, 'They want short replies with no emojis', null],
    [2, 'They run the Minecraft server for this club, it\'s called Oakvale', '1100000000000000002'],
  ];
  return rows.map(([ daysAgo, content, guildId ], i) => ({
    content,
    created: new Date(Date.now() - daysAgo * day).toISOString(),
    community: (guildId) ? {icon: null, icon_url: null, id: guildId, name: 'Cool Gamers Club'} : null,
    community_id: guildId,
    id: (1340000000000000000n + BigInt(i) * 4194304n).toString(),
  }));
}


const VOICE_NAMES = ['narrator', 'gravelly old man', 'chipmunk', 'radio host', 'whisper', 'announcer', 'my cat (allegedly)', 'robot',
  'pirate captain', 'sports commentator', 'sleepy', 'news anchor'];

// every user's cloned voice (`/admin/voices`, servers' are the guild voices in `index.ts`); the mock user owns the first
// two, which `/users/@me/voices` returns. The newest are ZONOS3 (one lost its embedding), then fish.audio, then ElevenLabs
export function createVoices(users: Array<AdminUser>): Array<AdminVoice> {
  const owners = [mockUser, mockUser, ...users];
  return Array.from({length: 31}, (_, i) => {
    const owner = owners[i % owners.length];
    const platformType = (i < 10) ? VoiceCloneTypes.ZONOS3 : (i < 20) ? VoiceCloneTypes.FISH_AUDIO : VoiceCloneTypes.ELEVENLABS;
    const hash = (i * 2654435761 % 0xffffffff).toString(36).padStart(14, 'x');
    return {
      clips: [],
      created: new Date(Date.now() - i * 29 * 3600000).toISOString(),
      created_by: null,
      created_by_id: null,
      has_platform_data: platformType === VoiceCloneTypes.ZONOS3 && i !== 7,
      id: (1310000000000000000n + BigInt(31 - i) * 4194304n).toString(),
      name: VOICE_NAMES[i % VOICE_NAMES.length],
      platform_id: (platformType === VoiceCloneTypes.ZONOS3) ? `${hash}${hash}`.slice(0, 32) : (platformType === VoiceCloneTypes.FISH_AUDIO) ? `mockFish${hash}` : `mockEl${hash}`,
      platform_type: platformType,
      server: null,
      server_id: null,
      user: {avatar: owner.avatar, discriminator: owner.discriminator, id: owner.id, username: owner.username},
    };
  });
}


const APPLICATION_NAMES = ['image bot', 'meme pipeline', 'staging', 'discord-to-twitter', 'my website', 'test'];

// every API application (`/admin/applications`); the mock user owns the first two (one is the bot's own), the user with
// API access (`createAdminUsers` index 5) a couple, and a few others ones made before API access existed
export function createApplications(users: Array<AdminUser>): Array<AdminApplication> {
  const owners = [mockUser, mockUser, users[5], users[5], users[2], users[8], users[3]];
  return owners.map((owner, i) => ({
    created: new Date(Date.now() - i * 17 * 24 * 3600000).toISOString(),
    // NotSoBot's own, then a disabled one
    flags: (i === 0) ? 1 : (i === 3) ? 2 : 0,
    id: (1290000000000000000n + BigInt(owners.length - i) * 41943040n).toString(),
    name: (i === 0) ? 'NotSoBot' : APPLICATION_NAMES[i % APPLICATION_NAMES.length],
    owner_id: owner.id,
    user: {avatar: owner.avatar, discriminator: owner.discriminator, id: owner.id, username: owner.username},
  }));
}


// keyed by the premium type they give
const PREMIUM_SKUS: Record<number, string> = {
  2: DiscordSkus.USER_NOTSOPREMIUM,
  3: DiscordSkus.USER_NOTSOPREMIUM_PLUS,
  4: DiscordSkus.USER_NOTSOPREMIUM_MAX,
};

// the mock user has an active NotSoPremium Plus subscription, an older cancelled Premium one and a replaced staff grant;
// everyone else gets a mix of active, expired, cancelled and staff-given ones
// the credits ledger: a few refills (50K/150K/700K), some given to servers, one taken back after a chargeback, two staff grants (one taken back)
export function createCreditTransactions(users: Array<AdminUser>): Array<AdminCreditTransaction> {
  const hour = 3600000;
  const now = Date.now();
  const ref = (user: AdminUser) => ({avatar: user.avatar, discriminator: user.discriminator, id: user.id, username: user.username});
  const transactions: Array<AdminCreditTransaction> = [];
  let id = 1360000000000000000n;
  const add = (user: AdminUser, type: number, amount: number, hoursAgo: number, serverId: string | null, entitlementId: string | null, reversesId: string | null = null) => {
    id += 1n;
    transactions.push({
      amount, created: new Date(now - hoursAgo * hour).toISOString(), entitlement_id: entitlementId, id: String(id),
      // `reversed_by_id` is worked out by the mock route from the rows that point back at a grant
      reversed_by_id: null, reverses_id: reversesId, community_id: serverId, type, user: ref(user), user_id: user.id,
    });
    return String(id);
  };
  const amounts = [50_000, 150_000, 50_000, 700_000, 50_000, 325_000];
  amounts.forEach((amount, i) => {
    const user = users[(i * 7) % users.length];
    const entitlementId = String(1370000000000000000n + BigInt(i));
    add(user, 1, amount, 300 - i * 40, null, entitlementId);
    if (i % 2 === 1) {
      add(user, 2, Math.floor(amount / 3), 290 - i * 40, String(1290000000000000100n + BigInt(i)), null);
    }
    // a chargeback: the buyer still had some, the rest came out of the server they gave to
    if (i === 3) {
      add(user, 3, -466_667, 20, null, entitlementId);
      add(user, 3, -233_333, 20, String(1290000000000000100n + BigInt(i)), entitlementId);
    }
  });
  // an apology from staff, no entitlement behind it, and an older one that was taken back
  const mistake = add(users[5 % users.length], 4, 50_000, 30, null, null);
  add(users[5 % users.length], 4, -50_000, 28, null, null, mistake);
  add(users[3 % users.length], 4, 325_000, 6, null, null);
  return transactions.reverse();
}


export function createEntitlements(users: Array<AdminUser>, communityId: string): Array<AdminEntitlement> {
  const day = 24 * 3600000;
  const now = Date.now();
  const ref = (user: {avatar: string | null, discriminator: string, id: string, username: string}) => {
    return {avatar: user.avatar, discriminator: user.discriminator, id: user.id, username: user.username};
  };
  const base = {community_id: null, consumed: false, deleted: false, granted_by: null, type: 1};
  const iso = (offset: number) => new Date(now + offset).toISOString();

  const entitlements: Array<AdminEntitlement> = [
    {
      ...base, active: true, community_id: communityId, created_at: iso(-40 * day), ends_at: iso(20 * day), external_id: '1350000000000000101',
      id: '1350000000000000901', premium_type: 3, provider: 'discord', sku_id: PREMIUM_SKUS[3], starts_at: iso(-40 * day),
      updated_at: iso(-10 * day), user: ref(mockUser),
    },
    {
      ...base, active: false, created_at: iso(-200 * day), deleted: true, ends_at: iso(-50 * day), external_id: '1350000000000000102',
      id: '1350000000000000801', premium_type: 2, provider: 'discord', sku_id: PREMIUM_SKUS[2], starts_at: iso(-200 * day),
      updated_at: iso(-50 * day), user: ref(mockUser),
    },
    {
      ...base, active: false, created_at: iso(-300 * day), deleted: true, ends_at: null, external_id: null, granted_by: owner.id,
      id: '1350000000000000701', premium_type: 4, provider: 'manual', sku_id: PREMIUM_SKUS[4], starts_at: null,
      updated_at: iso(-200 * day), user: ref(mockUser),
    },
  ];

  for (let i = 0; i < 40; i++) {
    const user = users[(i * 5) % users.length];
    const premiumType = [2, 3, 4, 3, 2][i % 5];
    const manual = i % 6 === 5;
    const kind = i % 4; // 0 active, 1 expired, 2 cancelled, 3 active with no end
    const started = now - (i + 3) * 9 * day;
    entitlements.push({
      ...base,
      active: kind === 0 || kind === 3,
      community_id: (i === 0) ? communityId : null,
      created_at: new Date(started).toISOString(),
      deleted: kind === 2,
      ends_at: (manual || kind === 3) ? null : (kind === 1) ? iso(-(i + 1) * day) : new Date(started + 30 * day + (i + 3) * 9 * day).toISOString(),
      external_id: (manual) ? null : (1350000000000001000n + BigInt(i)).toString(),
      granted_by: (manual) ? owner.id : null,
      id: (1350000000000000600n - BigInt(i) * 4194304n).toString(),
      premium_type: premiumType,
      provider: (manual) ? 'manual' : 'discord',
      sku_id: PREMIUM_SKUS[premiumType],
      starts_at: (manual) ? null : new Date(started).toISOString(),
      updated_at: new Date(started).toISOString(),
      user: (i === 0) ? null : ref(user),
    });
  }
  return entitlements;
}


// the mock user's uploads on the file host (`/users/@me/files`), newest first. the previews are local so they load
export function createFiles(): Array<UserFile> {
  const hour = 3600000;
  const rows: Array<[string, string, string, number, number, number, number, string | null, number | null]> = [
    // [name, extension, mimetype, size, width, height, duration ms, local preview, temporary: hours until it expires]
    ['magik', 'webp', 'image/webp', 2_480_113, 512, 512, 2400, magikPreview, null],
    ['video0', 'mp4', 'video/mp4', 41_902_771, 1280, 720, 94_000, null, 20],
    ['deepfry', 'webp', 'image/webp', 312_455, 512, 512, 0, deepfryPreview, null],
    ['tts', 'mp3', 'audio/mpeg', 1_204_558, 0, 0, 31_000, null, null],
    ['huge-gif-of-a-cat-spinning-very-fast-for-a-long-time', 'gif', 'image/gif', 87_334_002, 1920, 1080, 12_000, null, null],
    ['output', 'txt', 'text/plain', 18_220, 0, 0, 0, null, 2],
    ['screenshot', 'png', 'image/png', 1_002_118, 1920, 1080, 0, 'https://cdn.nsb.gg/missing-mock-file.png', null],
  ];
  const now = Date.now();
  return Array.from({length: 31}, (_, i) => rows[i % rows.length]).map(([ name, extension, mimetype, size, width, height, duration, preview, expiresIn ], i) => {
    const vanity = `mock${(1000 + i).toString(36)}`;
    const filename = (i < rows.length) ? name : `${name}-${i}`;
    return {
      created: new Date(now - (i * 37 + 1) * hour).toISOString(),
      expires_at: (expiresIn) ? new Date(now + expiresIn * hour).toISOString() : null,
      filename: `${filename}.${extension}`,
      filename_base: filename,
      id: (1340000000000000000n - BigInt(i) * 4194304000n).toString(),
      metadata: {duration, extension, framecount: (duration && mimetype.startsWith('image/')) ? 24 : 0, height, mimetype, size, width},
      temporary: !!expiresIn,
      urls: {cdn: preview ?? `https://cdn.nsb.gg/${vanity}.${extension}`, vanity: `https://nsb.gg/${vanity}.${extension}`},
      vanity,
    };
  });
}
