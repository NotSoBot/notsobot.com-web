import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';

import type { Language } from '@/i18n/languages';

import type { GuildScope } from './endpoints';
import { api } from './index';
import { TagDirectorySortByFilters, type MeTagsDirectoryFilter, type MeTagsSortBy, type TagDirectoryFilters, type TagDirectoryItem } from './types';


// where the dashboard keeps the last community list between visits (`useMeGuildsQuery`), cleared on logout
export const SAVED_COMMUNITIES_KEY = 'communities:last';
export const SAVED_GUILDS_KEY = SAVED_COMMUNITIES_KEY;

export const queryKeys = {
  commands: (language: Language) => ['commands', {language}] as const,
  commandStats: (since: string) => ['commands', 'stats', {since}] as const,
  home: (language: Language) => ['home', {language}] as const,
  infoDiscord: ['info', 'discord'] as const,
  infoVoice: ['info', 'voice'] as const,
  infoTelegram: ['info', 'telegram'] as const,
  tagDirectory: (filters: TagDirectoryFilters) => ['tags', 'directory', filters] as const,
  tagDirectoryItem: (id: string) => ['tags', 'directory', 'item', id] as const,
  // keyed on the token so switching accounts never shows a stale user
  me: (token: string | null) => ['users', '@me', token] as const,
  meSecurity: (token: string | null) => ['users', '@me', token, 'security'] as const,
  meSessions: (token: string | null) => ['users', '@me', token, 'sessions'] as const,
  // dashboard; everything per-user lives under ['users', '@me'] so logging out drops it
  meSettings: (token: string | null) => ['users', '@me', token, 'settings'] as const,
  meTags: (token: string | null) => ['users', '@me', token, 'tags'] as const,
  meTagsList: (token: string | null, query: string, sortBy: MeTagsSortBy, directory: MeTagsDirectoryFilter, serverId: string | null, page: number) => ['users', '@me', token, 'tags', 'list', {query, sortBy, directory, serverId, page}] as const,
  meTag: (token: string | null, tagId: string) => ['users', '@me', token, 'tags', 'item', tagId] as const,
  meTagVariables: (token: string | null, tagId: string, scope: object) => ['users', '@me', token, 'tags', 'item', tagId, 'variables', scope] as const,
  meTagBlobs: (token: string | null, tagId: string, scope: object) => ['users', '@me', token, 'tags', 'item', tagId, 'blobs', scope] as const,
  meTagDirectory: (token: string | null, tagId: string) => ['users', '@me', token, 'tags', 'item', tagId, 'directory'] as const,
  meTagServers: (token: string | null, tagId: string) => ['users', '@me', token, 'tags', 'item', tagId, 'servers'] as const,
  meApplications: (token: string | null) => ['users', '@me', token, 'applications'] as const,
  meCommands: (token: string | null, filters: object) => ['users', '@me', token, 'commands', filters] as const,
  meCredits: (token: string | null) => ['users', '@me', token, 'credits'] as const,
  meLimits: (token: string | null) => ['users', '@me', token, 'limits'] as const,
  guildLimits: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'guild-limits', scope, guildId] as const,
  guildCredits: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'guild-credits', scope, guildId] as const,
  meEntitlements: (token: string | null) => ['users', '@me', token, 'entitlements'] as const,
  meBilling: (token: string | null) => ['users', '@me', token, 'billing'] as const,
  mePremiumServers: (token: string | null) => ['users', '@me', token, 'premium', 'servers'] as const,
  meLLMMemories: (token: string | null) => ['users', '@me', token, 'llm', 'memories'] as const,
  meReminders: (token: string | null) => ['users', '@me', token, 'reminders'] as const,
  meWarnings: (token: string | null) => ['users', '@me', token, 'warnings'] as const,
  meReports: (token: string | null, filters: object) => ['users', '@me', token, 'reports', filters] as const,
  sentGuildReports: (token: string | null, filters?: object) => ['users', '@me', token, 'sent-guild-reports', ...((filters === undefined) ? [] : [filters])] as const,
  meReportsUnread: (token: string | null) => ['users', '@me', token, 'reports-unread'] as const,
  meVoices: (token: string | null) => ['users', '@me', token, 'voices'] as const,
  // under `meVoices`, so invalidating that (an admin rename) gets the servers' lists too
  guildVoices: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'voices', scope, guildId] as const,
  // the caller's own (`guildId` null) or a server's, yours or through the admin panel
  savedFonts: (token: string | null, scope: GuildScope, guildId: string | null) => ['users', '@me', token, 'saved-fonts', scope, guildId] as const,
  meFiles: (token: string | null, filters?: object) => ['users', '@me', token, 'files', ...((filters) ? [filters] : [])] as const,
  meGuilds: (token: string | null) => ['users', '@me', token, 'guilds'] as const,
  meGuild: (token: string | null, guildId: string) => ['users', '@me', token, 'guilds', guildId] as const,
  communityJoinCandidates: (token: string | null, communityId: string) => ['users', '@me', token, 'guilds', communityId, 'join-candidates'] as const,
  // a server's AI knowledge and music, yours (`me`) or through the admin panel (`admin`), apart so one never shows the other's
  guildLLMKnowledge: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'guild-llm-knowledge', scope, guildId] as const,
  guildMusic: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'guild-music', scope, guildId] as const,
  guildMusicStats: (token: string | null, scope: GuildScope, guildId: string, period: string, sort: string) => ['users', '@me', token, 'guild-music-stats', scope, guildId, period, sort] as const,
  guildTabletop: (token: string | null, scope: GuildScope, guildId: string) => ['users', '@me', token, 'guild-tabletop', scope, guildId] as const,
  guildCommandStats: (token: string | null, scope: GuildScope, guildId: string, days: number) => ['users', '@me', token, 'guild-command-stats', scope, guildId, days] as const,
  guildTags: (token: string | null, scope: GuildScope, guildId: string, query?: string) => ['users', '@me', token, 'guild-tags', scope, guildId, ...((query === undefined) ? [] : [query])] as const,
  guildReminders: (token: string | null, guildId: string, filters?: object) => ['users', '@me', token, 'guild-reminders', guildId, ...((filters === undefined) ? [] : [filters])] as const,
  // every page and search of a server's warnings sit under the first six
  guildWarnings: (token: string | null, scope: GuildScope, guildId: string, filters?: object) => ['users', '@me', token, 'guild-warnings', scope, guildId, ...((filters === undefined) ? [] : [filters])] as const,
  // and every page and status filter of its members' reports (`all` for no filter)
  guildReports: (token: string | null, scope: GuildScope, guildId: string, filters?: object) => ['users', '@me', token, 'guild-reports', scope, guildId, ...((filters === undefined) ? [] : [filters])] as const,
  // admin (owner only); under the session too so logging out drops it
  admin: (token: string | null) => ['users', '@me', token, 'admin'] as const,
  adminTags: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'all-tags', filters] as const,
  adminTagDirectory: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'tags', filters] as const,
  adminTagStorage: (token: string | null, tagId: string, kind: 'variables' | 'blobs', filters: object) => ['users', '@me', token, 'admin', 'tag-storage', tagId, kind, filters] as const,
  adminTagServers: (token: string | null, tagId: string) => ['users', '@me', token, 'admin', 'tag-servers', tagId] as const,
  adminUsers: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'users', filters] as const,
  adminContentFlags: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'content-flags', filters] as const,
  adminEntitlements: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'entitlements', filters] as const,
  adminCreditTransactions: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'credit-transactions', filters] as const,
  adminIdentities: (token: string | null) => ['users', '@me', token, 'admin', 'identities'] as const,
  adminVoiceNodes: (token: string | null) => ['users', '@me', token, 'admin', 'voice-nodes'] as const,
  adminVoiceNodesStats: (token: string | null) => ['users', '@me', token, 'admin', 'voice-nodes', 'stats'] as const,
  adminFileStats: (token: string | null, expiringDays: number) => ['users', '@me', token, 'admin', 'stats', 'files', expiringDays] as const,
  adminStats: (token: string | null, area: string, days: number) => ['users', '@me', token, 'admin', 'stats', area, days] as const,
  adminReports: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'reports', filters] as const,
  adminApplications: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'applications', 'list', filters] as const,
  adminApplication: (token: string | null, applicationId: string) => ['users', '@me', token, 'admin', 'applications', 'detail', applicationId] as const,
  adminApplicationAccess: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'applications', 'access', filters] as const,
  adminVoices: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'voices', filters] as const,
  // a server's list rows and its detail are both under `guilds`, so one invalidation refreshes either after an edit
  adminGuilds: (token: string | null, filters: object) => ['users', '@me', token, 'admin', 'guilds', 'list', filters] as const,
  adminGuild: (token: string | null, guildId: string) => ['users', '@me', token, 'admin', 'guilds', 'detail', guildId] as const,
};


const REPORTS_UNREAD_REFETCH_INTERVAL = 2 * 60 * 1000;

// how many of the user's reports have something from staff they haven't opened, for the header, homepage and dashboard.
// Here rather than with the dashboard's queries since the header (on every page) uses it; `useMeReportsUnreadQuery` there
// passes the token in. Checked every so often since staff reply from elsewhere
export function useReportsUnreadQuery(token: string | null) {
  return useQuery({
    queryKey: queryKeys.meReportsUnread(token),
    queryFn: ({ signal }) => api.fetchMeReportsUnread(signal),
    enabled: !!token,
    refetchInterval: REPORTS_UNREAD_REFETCH_INTERVAL,
  });
}


// the account menu's NotSoCredits, only fetched once it's opened. Same key as the dashboard's `useMeCreditsQuery`, so
// spending or giving credits there updates it too
export function useMeCreditsMenuQuery(token: string | null, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.meCredits(token),
    queryFn: ({ signal }) => api.fetchMeCredits(signal),
    enabled: !!token && enabled,
  });
}


// takes the language since this module can't use `useI18n` (the provider imports it)
export function useCommandsQuery(language: Language) {
  return useQuery({
    queryKey: queryKeys.commands(language),
    queryFn: ({ signal }) => api.fetchCommands(language, signal),
    staleTime: 10 * 60 * 60 * 1000,
    gcTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}


// the home page's gallery, hero slider and totals (~17 KB instead of the ~280 KB command list and discord info it
// used to take). the api keeps it for 5 minutes, so coming back to the tab doesn't ask again
// an api without `/home` (404) gets those two requests instead, put together by `homeFallback.ts`
export function useHomeQuery(language: Language) {
  return useQuery({
    queryKey: queryKeys.home(language),
    queryFn: ({ signal }) => api.fetchHome(language, signal),
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}


// Usage over the last `days` days. `since` is floored to the hour so the key (and the API's
// response) stays stable for a while instead of changing every millisecond.
export function useCommandStatsQuery(days = 7) {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  since.setUTCMinutes(0, 0, 0);
  return useQuery({
    queryKey: queryKeys.commandStats(since.toISOString()),
    queryFn: ({ signal }) => api.fetchCommandStats(since, signal),
    staleTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
}


// the status page polls every 15s, which is about how often a cluster reports (the response is 86 KB, at 5s that was
// ~1 MB a minute for the same data three times); other pages (home stats) just read it once: the
// response is 86 KB for two rounded totals there, so coming back to the tab doesn't fetch it again
export function useInfoDiscordQuery({ poll = true }: {poll?: boolean} = {}) {
  return useQuery({
    queryKey: queryKeys.infoDiscord,
    queryFn: ({ signal }) => api.fetchInfoDiscord(signal),
    refetchInterval: (poll) ? 15_000 : false,
    staleTime: (poll) ? 0 : 10 * 60 * 1000,
    refetchOnWindowFocus: poll,
    refetchIntervalInBackground: false,
  });
}

// the status page's voice nodes, the api asks them at most every 5s
export function useInfoVoiceQuery() {
  return useQuery({
    queryKey: queryKeys.infoVoice,
    queryFn: ({ signal }) => api.fetchInfoVoice(signal),
    refetchInterval: 5000,
    staleTime: 0,
    refetchIntervalInBackground: false,
  });
}


export function useInfoTelegramQuery() {
  return useQuery({
    queryKey: queryKeys.infoTelegram,
    queryFn: ({ signal }) => api.fetchInfoTelegram(signal),
    refetchInterval: 15000,
    refetchIntervalInBackground: false,
  });
}


const TAG_DIRECTORY_PAGE_SIZE = 48;

// Newest pages `before` the last id we've seen (stable while new tags get published); the other
// sorts aren't keyed on the id, so they page by how many items are already loaded.
type TagDirectoryPageParam = {before?: string, offset?: number};

export function useTagDirectoryQuery(filters: TagDirectoryFilters) {
  const { query, category, sortBy, verified, nsfw } = filters;
  return useInfiniteQuery({
    queryKey: queryKeys.tagDirectory(filters),
    queryFn: ({ pageParam, signal }) => api.fetchTagDirectory({query, category, sortBy, verified, nsfw, ...pageParam, limit: TAG_DIRECTORY_PAGE_SIZE}, signal),
    initialPageParam: {} as TagDirectoryPageParam,
    getNextPageParam: (lastPage, pages): TagDirectoryPageParam | undefined => {
      if (lastPage.items.length < TAG_DIRECTORY_PAGE_SIZE) {
        return undefined;
      }
      if (sortBy === TagDirectorySortByFilters.NEWEST) {
        return {before: lastPage.items[lastPage.items.length - 1].id};
      }
      return {offset: pages.reduce((total, page) => total + page.items.length, 0)};
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}


// `initialData` lets a modal opened from the directory list show the card's data immediately
export function useTagDirectoryItemQuery(id: string, initialData?: TagDirectoryItem) {
  return useQuery({
    queryKey: queryKeys.tagDirectoryItem(id),
    queryFn: ({ signal }) => api.fetchTagDirectoryItem(id, signal),
    initialData,
    staleTime: 60 * 1000,
  });
}
