import {
  AudioLines,
  Brain,
  Crown,
  Download,
  Gamepad2,
  Hash,
  Image,
  Info,
  MessageSquareQuote,
  Music,
  PartyPopper,
  Puzzle,
  Search,
  Server,
  Shield,
  Tags,
  User,
  Wand2,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import type { TranslationKey } from '@/i18n';
import { enabledCommandVariants } from '@/lib/commandAvailability';
import {
  commandVariantFromPath,
  commandVariantPath,
  compareCommandVariants,
  type CommandVariantRef,
} from '@/lib/commandPaths';
import {
  CommandCategories,
  CommandTypes,
  LegacyCommandCategories,
  type Command,
  type CommandMetadata,
  type CommandPremium,
  type CommandStat,
  type CommandType,
  type CommunityPlatform,
} from '@/lib/api';


export const PLATFORM_OPTIONS = [
  {value: 'all', label: 'commands.platform_all'},
  {value: 'discord', label: 'commands.platform_discord'},
  {value: 'telegram', label: 'commands.platform_telegram'},
] as const;
export type PlatformFilter = (typeof PLATFORM_OPTIONS)[number]['value'];

export function platformFromParam(param: string | null): PlatformFilter {
  return (param === 'discord' || param === 'telegram') ? param : 'all';
}

export const SCOPE_OPTIONS = [
  {value: 'all', label: 'commands.scope_filter.all'},
  {value: 'groups', label: 'commands.scope_filter.groups'},
  {value: 'private', label: 'commands.scope_filter.private'},
] as const;
export type ScopeFilter = (typeof SCOPE_OPTIONS)[number]['value'];

export function scopeFromParam(param: string | null): ScopeFilter {
  return (param === 'groups' || param === 'private') ? param : 'all';
}

export function matchesScope(metadata: Pick<CommandMetadata, 'scope'>, scope: ScopeFilter): boolean {
  return scope === 'all' || (metadata.scope ?? 'all') === 'all' || metadata.scope === scope;
}

export function variantPlatform(metadata: Pick<CommandMetadata, 'platform'>): 'discord' | 'telegram' {
  return (metadata.platform === 'telegram') ? 'telegram' : 'discord';
}

export function variantPrefix(metadata: Pick<CommandMetadata, 'platform' | 'type'>): string {
  return (variantPlatform(metadata) === 'telegram') ? '/' : (PREFIXES[metadata.type] ?? '');
}

export function variantKey(commandId: string, metadata: Pick<CommandMetadata, 'platform' | 'type'>): string {
  return `${commandId}:${variantPlatform(metadata)}:${metadata.type}`;
}


export interface TypeOption {
  param: string,
  label: TranslationKey,
  types: Array<CommandType> | null,
}

export const TYPE_OPTIONS: Array<TypeOption> = [
  {param: 'all', label: 'common.all', types: null},
  {param: 'slash', label: 'command_type.slash', types: [CommandTypes.APPLICATION_SLASH]},
  {param: 'prefixed', label: 'command_type.prefixed', types: [CommandTypes.PREFIXED]},
  {param: 'context', label: 'command_type.context', types: [CommandTypes.APPLICATION_MENU_USER, CommandTypes.APPLICATION_MENU_MESSAGE]},
];

export function typeOptionFromParam(param: string | null): TypeOption {
  // older links/saved filters used separate message/user values
  if (param === 'message' || param === 'user') {
    param = 'context';
  }
  return TYPE_OPTIONS.find((option) => option.param === param) || TYPE_OPTIONS[0];
}


export const PREFIXES: Record<CommandType, string> = {
  [CommandTypes.PREFIXED]: '.',
  [CommandTypes.APPLICATION_SLASH]: '/',
  [CommandTypes.APPLICATION_MENU_USER]: '',
  [CommandTypes.APPLICATION_MENU_MESSAGE]: '',
  [CommandTypes.MENTION]: '@NotSoBot ',
};

// shared ratelimit buckets (the bot's `RatelimitKeys`), every command with the key counts toward the same limit
export const SHARED_RATELIMIT_PREFIX = 'shared.';
const SHARED_RATELIMIT_LABELS: Record<string, TranslationKey> = {
  'shared.browser': 'commands.ratelimit_group.browser',
  'shared.media': 'commands.ratelimit_group.media',
  'shared.ml': 'commands.ratelimit_group.ml',
  'shared.ml_image': 'commands.ratelimit_group.ml_image',
  'shared.search': 'commands.ratelimit_group.search',
};

export function sharedRatelimitLabel(key: string): TranslationKey {
  return SHARED_RATELIMIT_LABELS[key] ?? 'commands.ratelimit_group.other';
}

// who a ratelimit counts for, the bot uploads its command client's `user`/`guild`/`channel`. null for one this site
// doesn't know, which is shown as it came
const RATELIMIT_SCOPE_LABELS: Record<string, TranslationKey> = {
  user: 'commands.drawer.ratelimit_scope.user',
  guild: 'commands.drawer.ratelimit_scope.server',
  channel: 'commands.drawer.ratelimit_scope.channel',
};

export function ratelimitScopeLabel(type: string): TranslationKey | null {
  return RATELIMIT_SCOPE_LABELS[type] ?? null;
}


export const TYPE_LABELS: Record<CommandType, TranslationKey> = {
  [CommandTypes.PREFIXED]: 'command_type.prefixed',
  [CommandTypes.APPLICATION_SLASH]: 'command_type.slash',
  [CommandTypes.APPLICATION_MENU_USER]: 'command_type.user_menu',
  [CommandTypes.APPLICATION_MENU_MESSAGE]: 'command_type.message_menu',
  [CommandTypes.MENTION]: 'command_type.mention',
};


// a premium command's badge, and who it's for (the drawer's explanation)
export function premiumMeta(premium: CommandPremium): {badge: TranslationKey, label: TranslationKey, description: TranslationKey} {
  return {
    badge: `command_premium.${premium}.badge`,
    label: `command_premium.${premium}.label`,
    description: `command_premium.${premium}.description`,
  };
}

export const ACCESS_OPTIONS = [
  {value: 'all', label: 'common.all'},
  {value: 'free', label: 'command_access.free'},
  {value: 'premium', label: 'command_access.premium'},
] as const;
export type Access = (typeof ACCESS_OPTIONS)[number]['value'];

export function accessFromParam(param: string | null): Access {
  return (param === 'free' || param === 'premium') ? param : 'all';
}

export function matchesAccess(metadata: CommandMetadata, access: Access): boolean {
  return access === 'all' || (access === 'premium') === !!metadata.premium;
}


export interface CategoryMeta {
  label: TranslationKey,
  icon: LucideIcon,
  // used through inline CSS vars, so arbitrary hex values are fine
  color: string,
}

// Order here is the sidebar order (roughly by how much they're used).
export const CATEGORY_META: Record<string, CategoryMeta> = {
  [CommandCategories.CONVERSION]: {label: 'category.CONVERSION', icon: Download, color: '#22c55e'},
  [CommandCategories.AI]: {label: 'category.AI', icon: Brain, color: '#a78bfa'},
  [CommandCategories.EFFECTS]: {label: 'category.EFFECTS', icon: Wand2, color: '#ec4899'},
  [CommandCategories.TAGS]: {label: 'category.TAGS', icon: Tags, color: '#f59e0b'},
  [CommandCategories.SEARCH]: {label: 'category.SEARCH', icon: Search, color: '#3b82f6'},
  [CommandCategories.AUDIO]: {label: 'category.AUDIO', icon: AudioLines, color: '#14b8a6'},
  [CommandCategories.FUN]: {label: 'category.FUN', icon: PartyPopper, color: '#fb923c'},
  [CommandCategories.FAKE]: {label: 'category.FAKE', icon: MessageSquareQuote, color: '#06b6d4'},
  [CommandCategories.GAMES]: {label: 'category.GAMES', icon: Gamepad2, color: '#4ade80'},
  [CommandCategories.INFO]: {label: 'category.INFO', icon: Info, color: '#38bdf8'},
  [CommandCategories.MODERATION]: {label: 'category.MODERATION', icon: Shield, color: '#ef4444'},
  [CommandCategories.MUSIC]: {label: 'category.MUSIC', icon: Music, color: '#e11d48'},
  [CommandCategories.SERVER]: {label: 'category.SERVER', icon: Server, color: '#94a3b8'},
  [CommandCategories.PERSONAL]: {label: 'category.PERSONAL', icon: User, color: '#c084fc'},
  [CommandCategories.UTILITY]: {label: 'category.UTILITY', icon: Puzzle, color: '#eab308'},
  [CommandCategories.OWNER]: {label: 'category.OWNER', icon: Crown, color: '#a855f7'},

  // legacy values, only seen until the bot re-uploads its commands; hidden once unused
  [LegacyCommandCategories.IMAGE]: {label: 'category.IMAGE', icon: Image, color: '#ec4899'},
  [LegacyCommandCategories.TOOLS]: {label: 'category.TOOLS', icon: Wrench, color: '#22c55e'},
  [LegacyCommandCategories.SETTINGS]: {label: 'category.SETTINGS', icon: Server, color: '#94a3b8'},
  [LegacyCommandCategories.UTILS]: {label: 'category.UTILS', icon: Puzzle, color: '#eab308'},
  [LegacyCommandCategories.SAY]: {label: 'category.SAY', icon: Hash, color: '#14b8a6'},
};

// never listed on the public page
export const HIDDEN_CATEGORIES: ReadonlySet<string> = new Set([CommandCategories.OWNER]);

const UNKNOWN_CATEGORY: CategoryMeta = {label: 'category.OTHER', icon: Hash, color: '#72767d'};

export function categoryMeta(category: string): CategoryMeta {
  return CATEGORY_META[category] || UNKNOWN_CATEGORY;
}

// alphabetical by label in the language on screen
export function categoryOrder(label: (key: TranslationKey) => string): Array<string> {
  return Object.keys(CATEGORY_META)
    .filter((category) => !HIDDEN_CATEGORIES.has(category))
    .sort((a, b) => label(CATEGORY_META[a].label).localeCompare(label(CATEGORY_META[b].label)));
}


// the usage stats request. uses are 0 until it's `ready`, so nothing may read them as "unused" while it's `pending`
// or once it `failed`
export type StatsState = 'pending' | 'failed' | 'ready';


// one way to run a command (prefix, slash, a context menu) and its uses in the stats window (0 when unused or unknown)
export interface Variant {
  metadata: CommandMetadata,
  uses: number,
}

// One card: a command's prefix, slash, and Telegram variants share one (same command invoked on each platform),
// while each Discord context menu gets its own since it's used differently.
export interface Entry {
  key: string,
  command: Command,
  // the variant the card shows, the slash one when there is one (prefix commands are ending)
  metadata: CommandMetadata,
  // in `compareCommandVariants` order: Discord slash, Discord prefix, Telegram, context menus
  variants: Array<Variant>,
  platforms: Array<CommunityPlatform>,
  // slash/context metadata has no category of its own; borrow it from a sibling
  category: string,
  // all of its variants' uses together
  uses: number,
  // 1-based popularity rank among all entries with uses, null when unused
  rank: number | null,
}


const MERGED_TYPES: ReadonlySet<CommandType> = new Set([CommandTypes.PREFIXED, CommandTypes.APPLICATION_SLASH]);

function isMergedVariant(metadata: CommandMetadata): boolean {
  return variantPlatform(metadata) === 'telegram' || MERGED_TYPES.has(metadata.type);
}


export function entryKey(commandId: string, type: CommandType, platform: 'discord' | 'telegram' = 'discord'): string {
  return (platform === 'discord') ? `${commandId}:${type}` : `${commandId}:${platform}:${type}`;
}


// every variant a command is offered as, filters aside (what its paths are worked out from)
function commandVariants(command: Command): Array<CommandVariantRef> {
  return enabledCommandVariants(command)
    .filter((metadata) => metadata.name)
    .map((metadata) => ({platform: variantPlatform(metadata), type: metadata.type}));
}

export function commandPath(command: Command, variant: CommandVariantRef | CommandType): string {
  const ref: CommandVariantRef = (typeof variant === 'number') ? {platform: 'discord', type: variant} : variant;
  return commandVariantPath(command.id, ref, commandVariants(command));
}

// the history state of the entry a card's click adds. the list is the entry before it, so closing the drawer can go
// back to it (a drawer opened by its url has no such entry behind it)
export const OPENED_FROM_LIST = Object.freeze({fromList: true});

export function openedFromList(state: unknown): boolean {
  return !!(state as {fromList?: boolean} | null)?.fromList;
}

// the entry (and which of its variants) a /commands/:commandId(/:commandType) path points at, undefined for an unknown
// command or variant
export function entryFromPath(
  entries: Array<Entry>,
  commandId: string,
  slug: string | undefined,
): {entry: Entry, platform: 'discord' | 'telegram', type: CommandType} | undefined {
  const command = entries.find((entry) => entry.command.id === commandId)?.command;
  const match = (command) ? commandVariantFromPath(slug, commandVariants(command)) : undefined;
  if (match) {
    const entry = entries.find((item) =>
      item.command.id === commandId
      && item.variants.some((variant) => variantPlatform(variant.metadata) === match.platform && variant.metadata.type === match.type),
    );
    if (entry) {
      return {entry, platform: match.platform, type: match.type};
    }
  }
  if (!slug) {
    const entry = entries.find((item) => item.command.id === commandId);
    if (entry) {
      return {entry, platform: variantPlatform(entry.metadata), type: entry.metadata.type};
    }
  }
  return undefined;
}


// `include` narrows the variants first (platform, type, DMs, free/premium), so a card's uses are only the ones that match
export function buildEntries(
  commands: Array<Command>,
  stats: Array<CommandStat> | undefined,
  include?: (metadata: CommandMetadata) => boolean,
): Array<Entry> {
  const usage = new Map<string, number>();
  for (const stat of stats || []) {
    const platform = (stat.platform === 'telegram') ? 'telegram' : 'discord';
    // `@NotSoBot cmd` runs the prefixed variant on Discord, its uses count toward it here
    const type = (platform === 'discord' && stat.type === CommandTypes.MENTION) ? CommandTypes.PREFIXED : stat.type;
    const key = variantKey(stat.id, {platform, type});
    usage.set(key, (usage.get(key) || 0) + stat.count);
  }

  // disabled commands/variants (removed from the bot) aren't listed, so their pages act like unknown commands
  const entries: Array<Entry> = [];
  for (const command of commands) {
    // a disabled sibling can still lend its category
    const fallbackCategory = command.metadata.find((x) => x.category)?.category || '';
    const variants = enabledCommandVariants(command)
      .filter((metadata) => metadata.name && (!include || include(metadata)))
      .sort((x, y) => compareCommandVariants(
        {platform: variantPlatform(x), type: x.type},
        {platform: variantPlatform(y), type: y.type},
      ));
    const merged = variants.filter(isMergedVariant);
    const groups = [ merged, ...variants.filter((metadata) => !isMergedVariant(metadata)).map((metadata) => [metadata]) ];
    for (const group of groups) {
      if (!group.length) {
        continue;
      }
      const [ metadata ] = group;
      const category = metadata.category || fallbackCategory;
      if (HIDDEN_CATEGORIES.has(category)) {
        continue;
      }
      const entryVariants = group.map((item) => ({metadata: item, uses: usage.get(variantKey(command.id, item)) || 0}));
      const platforms = Array.from(new Set(entryVariants.map((variant) => variantPlatform(variant.metadata))));
      entries.push({
        key: entryKey(command.id, metadata.type, variantPlatform(metadata)),
        command,
        metadata,
        variants: entryVariants,
        platforms,
        category,
        uses: entryVariants.reduce((sum, variant) => sum + variant.uses, 0),
        rank: null,
      });
    }
  }

  const ranked = entries.filter((entry) => entry.uses).sort((x, y) => y.uses - x.uses);
  ranked.forEach((entry, i) => {
    entry.rank = i + 1;
  });
  return entries;
}


export function compareByName(x: Entry, y: Entry): number {
  return x.metadata.name.localeCompare(y.metadata.name) || x.metadata.type - y.metadata.type;
}

export function compareByUses(x: Entry, y: Entry): number {
  return (y.uses - x.uses) || compareByName(x, y);
}
