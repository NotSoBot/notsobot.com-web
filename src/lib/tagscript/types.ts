export type StorageScope = 'user' | 'channel' | 'server' | 'global';

export type SandboxStorage = Record<StorageScope, Record<string, string>>;

export interface SandboxUserContext {
  id: string,
  username: string,
  discriminator: string,
  nick: string,
  avatarUrl: string,
  status: 'online' | 'idle' | 'dnd' | 'offline',
  bot: boolean,
}

export interface SandboxServerContext {
  id: string,
  name: string,
  memberCount: number,
  isDm: boolean,
}

export interface SandboxChannelContext {
  id: string,
  name: string,
  nsfw: boolean,
}

export interface SandboxMessageContext {
  id: string,
  content: string,
  replyContent: string,
  replyUserId: string,
}

export interface SandboxTagContext {
  id: string,
  name: string,
  ownerId: string,
}

export interface SandboxContext {
  notsoUserName: string,
  notsoUserHandle: string,
  notsoProfileHidden: boolean,
  notsoCommunityName: string,
  notsoCommunityPublic: boolean,
  notsoUserId: string,
  notsoCommunityId: string,
  platform?: 'discord' | 'telegram',
  prefix: string,
  user: SandboxUserContext,
  server: SandboxServerContext,
  channel: SandboxChannelContext,
  message: SandboxMessageContext,
  tag: SandboxTagContext,
  mediaUrl: string,
  roleName: string,
  roleId: string,
  roleColor: number,
}

export interface SandboxEmbedField {
  name: string,
  value: string,
  inline?: boolean,
}

export interface SandboxEmbed {
  title?: string,
  description?: string,
  url?: string,
  color?: number,
  timestamp?: string,
  author?: {name: string, url?: string, icon_url?: string},
  footer?: {text: string, icon_url?: string},
  thumbnail?: {url: string},
  image?: {url: string},
  fields?: Array<SandboxEmbedField>,
}

export type SandboxComponent = Record<string, any>;

export interface SandboxResultComponents {
  components: Array<SandboxComponent>,
  onTimeout?: string,
}

export interface SandboxPage {
  content?: string,
  embeds?: Array<SandboxEmbed>,
  components?: Array<SandboxComponent>,
  filenames?: Array<string>,
}

export interface SandboxFile {
  filename: string,
  content: string | null,
  url: string,
  description?: string,
  spoiler: boolean,
  size: number,
}

export type TraceStatus = 'ok' | 'passthrough' | 'mocked' | 'simulated' | 'error';

export interface SandboxTraceEntry {
  id: number,
  name: string,
  rawName: string,
  argPreview: string,
  outputPreview: string,
  status: TraceStatus,
  durationMs: number,
  note?: string,
}

export interface SandboxNotice {
  fn: string,
  reason: 'bot-only' | 'mocked',
  message: string,
}

export interface SandboxLimits {
  maxIterations: number,
  maxFunctionCalls: number,
  maxVariables: number,
  maxVariableKeyLength: number,
  maxVariableLength: number,
  maxStorageKeys: number,
  maxStorageKeyLength: number,
  maxStorageValueLength: number,
  maxEmbeds: number,
  maxAttachments: number,
  maxPages: number,
  maxTextLength: number,
  maxSyncTimeMs: number,
  maxTimeMs: number,
  maxTimeRegexMs: number,
  maxComponents: number,
}

export interface SandboxUsage {
  iterationsUsed: number,
  iterationsMax: number,
  functionCalls: number,
  functionCallsMax: number,
  variableCount: number,
  variableMax: number,
  embedCount: number,
  embedMax: number,
  attachmentCount: number,
  attachmentMax: number,
  pageCount: number,
  pageMax: number,
  networkRequests: number,
  durationMs: number,
}

export type SandboxMocks = Record<string, string>;

export interface SandboxRunOptions {
  args?: string,
  context?: Partial<SandboxContext>,
  storage?: SandboxStorage,
  mocks?: SandboxMocks,
  variables?: Record<string, any>,
  isComponentRun?: boolean,
  isFromAI?: boolean,
  limits?: Partial<SandboxLimits>,
  componentValues?: Array<string>,
  rawScript?: string,
}

export interface SandboxResult {
  text: string,
  embeds: Array<SandboxEmbed>,
  components: SandboxResultComponents | null,
  pages: Array<SandboxPage>,
  files: Array<SandboxFile>,
  variables: Record<string, any>,
  storage: SandboxStorage,
  trace: Array<SandboxTraceEntry>,
  notices: Array<SandboxNotice>,
  usage: SandboxUsage,
  error: string | null,
  exited: boolean,
  exitedSilent: boolean,
}

export const DEFAULT_SANDBOX_CONTEXT: SandboxContext = {
  notsoUserName: 'Cake',
  notsoUserHandle: 'cake',
  notsoProfileHidden: false,
  notsoCommunityName: 'NotSoBot Support',
  notsoCommunityPublic: true,
  notsoUserId: '900000000000000001',
  notsoCommunityId: '900000000000000002',
  platform: 'discord',
  prefix: '.',
  user: {
    id: '439205512425504771',
    username: 'cake',
    discriminator: '0',
    nick: 'cake',
    avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
    status: 'online',
    bot: false,
  },
  server: {
    id: '560595518129045504',
    name: 'NotSoBot Support',
    memberCount: 42069,
    isDm: false,
  },
  channel: {
    id: '560595518129045506',
    name: 'tag-testing',
    nsfw: false,
  },
  message: {
    id: '1300000000000000000',
    content: '',
    replyContent: 'hello from the replied message!',
    replyUserId: '66078337084162048',
  },
  tag: {
    id: '900000000000000001',
    name: 'sandbox-tag',
    ownerId: '439205512425504771',
  },
  mediaUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
  roleName: 'Member',
  roleId: '560595518129045510',
  roleColor: 0xa38546,
};

export function createEmptyStorage(): SandboxStorage {
  return {
    user: {},
    channel: {},
    server: {},
    global: {},
  };
}

export function cloneStorage(storage: SandboxStorage): SandboxStorage {
  return {
    user: {...storage.user},
    channel: {...storage.channel},
    server: {...storage.server},
    global: {...storage.global},
  };
}
