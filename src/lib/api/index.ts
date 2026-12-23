import { DEFAULT_LANGUAGE, type Language } from '@/i18n/languages';

import { ApiEndpoints, guildEndpoints, type AdminStatsArea, type GuildScope } from './endpoints';
import { ApiRequestError, apiRequest, studioApiRequest } from './client';
import { ApiErrorCodes, toTagDirectoryCategory } from './types';
import type {
  AdminApplication,
  AdminApplicationPatch,
  AuthLoginResponse,
  AuthProvidersResponse,
  CommunityDetachResponse,
  CommunityJoinCandidates,
  CommunityMergeRequest,
  CommunityJoinConfirmResponse,
  CommunityJoinPreviewResponse,
  CommunityPlatform,
  DiscordLinkStartResponse,
  DiscordMergeConfirmResponse,
  DiscordMergePreview,
  DiscordUnlinkResponse,
  GuildIconResponse,
  MeAvatarResponse,
  MeSecurity,
  TelegramLinkResponse,
  TelegramLoginPayload,
  TotpEnableResponse,
  TotpSetupPayload,
  AdminApplicationDetail,
  AdminApplicationsPage,
  AdminCreditTransactionsPage,
  AdminEntitlementsPage,
  AdminFileStats,
  AdminGuild,
  AdminGuildPatch,
  AdminGuildsPage,
  AdminGuildsSortBy,
  AdminTagBlob,
  AdminTagDirectoryItem,
  AdminTagDirectoryPage,
  AdminUser,
  AdminUserPatch,
  AdminUserWarningCreated,
  AdminUserWarnings,
  AdminUsersPage,
  AdminTagDirectorySortBy,
  AdminCopyrightStrikes,
  AdminRemoval,
  AdminTagAuditPage,
  AdminTagDeleteResult,
  AdminTagDuplicates,
  AdminTagMergeSummary,
  AdminTagsPage,
  AdminTagsSortBy,
  AdminTagStoragePage,
  AdminTagVariable,
  AdminUsersSortBy,
  AdminIdentities,
  AdminIdentitiesBulkCreate,
  AdminIdentitiesBulkResult,
  AdminIdentityCreate,
  AdminIdentityPatch,
  AdminProxiesBulk,
  AdminProxiesBulkResult,
  AdminProxiesPatch,
  AdminProxyPatch,
  AdminVoice,
  AdminVoicesPage,
  Application,
  ApplicationAccessItem,
  ApplicationAccessPage,
  ApplicationsPage,
  ApplicationWithToken,
  Command,
  Identity,
  IdentityLabel,
  IdentityLogin,
  IdentityStatus,
  IdentityLoginReveal,
  IdentityProxyItem,
  ProxyReveal,
  CensorSpan,
  ContentFlag,
  ContentFlagAutoReviewFilter,
  ContentFlagKeptFrames,
  ContentFlagMatches,
  ContentFlagPatch,
  NcmecReportDetail,
  NcmecReportRequest,
  NcmecReportResult,
  NcmecStatus,
  ContentFlagSuggestionsAccepted,
  ContentFlagType,
  ContentFlagsPage,
  CommandStat,
  BillingCheckoutRequest,
  PurchaseCheck,
  BillingCheckoutResponse,
  BillingPortalResponse,
  EntitlementsPage,
  MeBilling,
  MeCredits,
  GuildLLMKnowledge,
  GuildMusic,
  GuildMusicJoinResponse,
  GuildMusicStats,
  GuildMusicStatsPeriod,
  GuildMusicStatsSort,
  GuildMusicControl,
  GuildMusicEffectControl,
  GuildMusicSoundControl,
  GuildMusicSettings,
  GuildTabletop,
  AudioAsset,
  AudioAssetRef,
  AudioScene,
  CreateAudioAssetBody,
  CreateAudioSceneBody,
  GenerateAudioAssetBody,
  PatchAudioAssetBody,
  MusicSearchResponse,
  MusicSearchTrack,
  GuildCommandStats,
  GuildCredits,
  LimitsSummary,
  GuildReminder,
  GuildReminderSort,
  GuildRemindersPage,
  GuildReminderWithin,
  GuildTagsPage,
  GuildVoicesPage,
  GuildLLMKnowledgePage,
  GuildWarning,
  GuildWarningsPage,
  GuildReport,
  GuildReportImageKind,
  GuildReportMessage,
  GuildReportMessagesPage,
  GuildReportItem,
  GuildReportsPage,
  SentGuildReport,
  SentGuildReportsPage,
  LLMMemoriesPage,
  LLMMemory,
  LLMMemoryPatch,
  PremiumServersPage,
  Reminder,
  ReminderPatch,
  MeCommandsPage,
  AnonymousReport,
  MeReport,
  MeReportPatch,
  MeReportsPage,
  MeReportsSortBy,
  MeReportsUnread,
  WebsiteReportBody,
  RemindersPage,
  SavedFontsPage,
  UserWarnings,
  Report,
  ReportMessage,
  ReportMessagesPage,
  ReportTranslation,
  ReportPatch,
  ReportStatus,
  ReportsPage,
  GuildLogger,
  GuildRule,
  GuildRuleInput,
  Home,
  InfoDiscord,
  InfoVoice,
  InfoTelegram,
  JobResponse,
  Tag,
  TagAsset,
  TagBlobs,
  TagBlobsPut,
  TagDirectoryItem,
  TagDirectoryListingInput,
  TagDirectoryPage,
  TagPatch,
  TagServerCounts,
  TagServers,
  TagsPage,
  MeTagsDirectoryFilter,
  MeTagsSortBy,
  TagStorageScope,
  TagStorageType,
  TagVariable,
  TagVariables,
  UserGuild,
  UserGuildDataDelete,
  UserDataExport,
  UserGuildDataExport,
  UserGuildPatch,
  UserGuildListing,
  UserMe,
  UserSession,
  UserSettings,
  UserSettingsPatch,
  UserFilesPage,
  UserFilesSortBy,
  MeVoice,
  VoiceNode,
  VoiceNodeCreate,
  VoiceNodeEdit,
  VoiceNodeStatsItem,
  VoiceNodeTest,
  VoiceNodeWithPassword,
  VoicePatch,
  VoiceTransfer,
  VoicesPage,
  CreditGrantResult,
  CreditGrantReverseResult,
  CreditRevokeResult,
} from './types';


export * from './client';
export * from './endpoints';
export * from './types';


// every listing the api returns goes through these, so pages only ever see categories they know
function normalizeListing<T extends {category: number}>(item: T): T {
  return {...item, category: toTagDirectoryCategory(item.category)};
}

function normalizeListings<T extends {items: Array<{category: number}>}>(page: T): T {
  return {...page, items: page.items.map(normalizeListing)};
}

// the admin delete routes' `reason`/`notice`, nothing for a plain delete
function removalQuery(removal?: AdminRemoval): {reason?: string, notice?: string} {
  if (!removal?.reason) {
    return {};
  }
  return {reason: removal.reason, notice: removal.notice.trim() || undefined};
}


export const api = {
  // descriptions in `language` where the bot has a translation, English otherwise
  fetchCommands: (language: Language, signal?: AbortSignal) => {
    return apiRequest<Array<Command>>(ApiEndpoints.COMMANDS, {
      auth: false,
      signal,
      query: {language: (language === DEFAULT_LANGUAGE) ? undefined : language},
    });
  },

  fetchCommandStats: (since: Date | null, signal?: AbortSignal) => {
    return apiRequest<Array<CommandStat>>(ApiEndpoints.COMMANDS_STATS, {
      auth: false,
      signal,
      query: {since: since?.toISOString()},
    });
  },

  // the home page's tiles (names in `language`) and totals, instead of the whole command list and discord info
  fetchHome: async (language: Language, signal?: AbortSignal): Promise<Home> => {
    try {
      return await apiRequest<Home>(ApiEndpoints.HOME, {
        auth: false,
        signal,
        query: {language: (language === DEFAULT_LANGUAGE) ? undefined : language},
      });
    } catch (error) {
      // an api from before `/home` existed has no such route: the two big requests the page used to make, put
      // together here the same way. the totals are left out (a dash) when only the shard request fails
      if (!(error instanceof ApiRequestError) || error.status !== 404) {
        throw error;
      }
      const [ { buildHome }, commands, info ] = await Promise.all([
        import('./homeFallback'),
        api.fetchCommands(language, signal),
        api.fetchInfoDiscord(signal).catch(() => null),
      ]);
      signal?.throwIfAborted();
      return buildHome(commands, info);
    }
  },

  fetchInfoDiscord: (signal?: AbortSignal) => {
    // polled every 5s, so give up quickly and let the next poll try again
    return apiRequest<InfoDiscord>(ApiEndpoints.INFO_DISCORD, {auth: false, signal, timeout: 5000});
  },

  fetchInfoVoice: (signal?: AbortSignal) => {
    return apiRequest<InfoVoice>(ApiEndpoints.INFO_VOICE, {auth: false, signal, timeout: 5000});
  },
  fetchInfoTelegram: (signal?: AbortSignal) => {
    return apiRequest<InfoTelegram>(ApiEndpoints.INFO_TELEGRAM, {auth: false, signal, timeout: 5000});
  },

  fetchTagDirectory: (params: {
    query?: string,
    category?: number | null,
    sortBy?: number,
    verified?: number | null,
    nsfw?: boolean | null,
    before?: string,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<TagDirectoryPage>(ApiEndpoints.TAGS_DIRECTORY, {
      auth: false,
      signal,
      query: {
        query: params.query || undefined,
        category: params.category,
        sort_by: params.sortBy,
        verified: params.verified,
        nsfw: params.nsfw,
        before: params.before,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    }).then(normalizeListings);
  },

  // There's no public single-item endpoint; the directory is keyed and ordered by tag id,
  // so asking for the first item strictly before `id + 1` returns exactly that tag (if listed).
  fetchTagDirectoryItem: async (id: string, signal?: AbortSignal): Promise<TagDirectoryItem | null> => {
    if (!/^\d{1,21}$/.test(id)) {
      return null;
    }
    const page = await apiRequest<TagDirectoryPage>(ApiEndpoints.TAGS_DIRECTORY, {
      auth: false,
      signal,
      query: {before: (BigInt(id) + 1n).toString(), limit: 1},
    });
    const item = page.items[0];
    return (item && item.id === id) ? normalizeListing(item) : null;
  },

  fetchMe: (signal?: AbortSignal) => {
    return apiRequest<UserMe>(ApiEndpoints.USER_ME, {signal});
  },

  fetchMeSessions: (signal?: AbortSignal) => {
    return apiRequest<Array<UserSession>>(ApiEndpoints.USER_ME_SESSIONS, {signal});
  },

  logout: () => {
    return apiRequest<void>(ApiEndpoints.AUTH_LOGOUT);
  },

  fetchAuthProviders: (signal?: AbortSignal) => {
    return apiRequest<AuthProvidersResponse>(ApiEndpoints.AUTH_PROVIDERS, {auth: false, signal});
  },

  loginTelegram: (body: TelegramLoginPayload) => {
    return apiRequest<{token: string, user: UserMe}>(ApiEndpoints.AUTH_TELEGRAM, {auth: false, method: 'POST', body});
  },

  loginNative: (body: {password: string, username: string}) => {
    return apiRequest<AuthLoginResponse>(ApiEndpoints.AUTH_LOGIN, {auth: false, method: 'POST', body});
  },

  loginMfa: (body: {challenge_token: string, code: string}) => {
    return apiRequest<{token: string, user: UserMe}>(ApiEndpoints.AUTH_LOGIN_MFA, {auth: false, method: 'POST', body});
  },

  verifyEmail: (body: {token: string}) => {
    return apiRequest<{email: string, verified: boolean}>(ApiEndpoints.AUTH_EMAIL_VERIFY, {auth: false, method: 'POST', body});
  },

  forgotPassword: (body: {email: string, site?: string}) => {
    return apiRequest<{sent: boolean}>(ApiEndpoints.AUTH_PASSWORD_FORGOT, {auth: false, method: 'POST', body});
  },

  resetPassword: (body: {new_password: string, token: string}) => {
    return apiRequest<{reset: boolean}>(ApiEndpoints.AUTH_PASSWORD_RESET, {auth: false, method: 'POST', body});
  },

  fetchMeSecurity: (signal?: AbortSignal) => {
    return apiRequest<MeSecurity>(ApiEndpoints.USER_ME_SECURITY, {signal});
  },

  putMeSecurityLogin: (body: {current_password?: string, password: string, username: string}) => {
    return apiRequest<MeSecurity>(ApiEndpoints.USER_ME_SECURITY_LOGIN, {method: 'PUT', body});
  },

  changeMePassword: (body: {current_password: string, new_password: string}) => {
    return apiRequest<MeSecurity>(ApiEndpoints.USER_ME_SECURITY_PASSWORD, {method: 'POST', body});
  },

  putMeSecurityEmail: (body: {current_password?: string, email: string}) => {
    return apiRequest<MeSecurity & {verification_sent: boolean}>(ApiEndpoints.USER_ME_SECURITY_EMAIL, {method: 'PUT', body});
  },

  resendMeSecurityEmail: () => {
    return apiRequest<{already_verified: boolean, verification_sent: boolean}>(ApiEndpoints.USER_ME_SECURITY_EMAIL_RESEND, {method: 'POST'});
  },

  deleteMeSecurityEmail: (body: {current_password?: string} = {}) => {
    return apiRequest<MeSecurity>(ApiEndpoints.USER_ME_SECURITY_EMAIL, {method: 'DELETE', body});
  },

  setupMeTotp: () => {
    return apiRequest<TotpSetupPayload>(ApiEndpoints.USER_ME_SECURITY_TOTP_SETUP, {method: 'POST'});
  },

  enableMeTotp: (body: {code: string}) => {
    return apiRequest<TotpEnableResponse>(ApiEndpoints.USER_ME_SECURITY_TOTP_ENABLE, {method: 'POST', body});
  },

  disableMeTotp: (body: {code: string, current_password: string}) => {
    return apiRequest<MeSecurity>(ApiEndpoints.USER_ME_SECURITY_TOTP_DISABLE, {method: 'POST', body});
  },

  regenerateMeRecoveryCodes: (body: {code: string, current_password: string}) => {
    return apiRequest<TotpEnableResponse>(ApiEndpoints.USER_ME_SECURITY_RECOVERY_REGENERATE, {method: 'POST', body});
  },

  patchMeProfile: (body: {display_name: string | null}) => {
    return apiRequest<{user: UserMe}>(ApiEndpoints.USER_ME_PROFILE, {method: 'PATCH', body});
  },

  putMeAvatar: (file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<MeAvatarResponse>(ApiEndpoints.USER_ME_AVATAR, {method: 'PUT', body, timeout: 30 * 1000});
  },

  deleteMeAvatar: () => {
    return apiRequest<MeAvatarResponse>(ApiEndpoints.USER_ME_AVATAR, {method: 'DELETE'});
  },

  startMeDiscordLink: () => {
    return apiRequest<DiscordLinkStartResponse>(ApiEndpoints.USER_ME_SECURITY_DISCORD_LINK_START, {method: 'POST'});
  },

  fetchMeDiscordMergePreview: (token: string, signal?: AbortSignal) => {
    return apiRequest<DiscordMergePreview>(ApiEndpoints.USER_ME_SECURITY_LINK_MERGE_PREVIEW, {
      query: {token},
      signal,
    });
  },

  confirmMeDiscordMerge: (token: string) => {
    return apiRequest<DiscordMergeConfirmResponse>(ApiEndpoints.USER_ME_SECURITY_LINK_CONFIRM, {
      body: {token},
      method: 'POST',
    });
  },

  unlinkMeDiscord: (body: {current_password?: string} = {}) => {
    return apiRequest<DiscordUnlinkResponse>(ApiEndpoints.USER_ME_SECURITY_DISCORD_UNLINK, {
      body,
      method: 'POST',
    });
  },

  linkMeTelegram: (body: TelegramLoginPayload) => {
    return apiRequest<TelegramLinkResponse>(ApiEndpoints.USER_ME_SECURITY_TELEGRAM_LINK, {
      body,
      method: 'POST',
    });
  },

  redeemMeTelegramLink: (body: {code: string, state: string}) => {
    return apiRequest<TelegramLinkResponse>(ApiEndpoints.USER_ME_SECURITY_TELEGRAM_LINK_REDEEM, {
      body,
      method: 'POST',
    });
  },

  unlinkMeTelegram: (body: {current_password?: string} = {}) => {
    return apiRequest<DiscordUnlinkResponse>(ApiEndpoints.USER_ME_SECURITY_TELEGRAM_UNLINK, {
      body,
      method: 'POST',
    });
  },


  // --- dashboard (docs/dashboard-api.md) ---

  fetchMeSettings: (signal?: AbortSignal) => {
    return apiRequest<UserSettings>(ApiEndpoints.USER_ME_SETTINGS, {signal});
  },

  patchMeSettings: (body: UserSettingsPatch) => {
    return apiRequest<UserSettings>(ApiEndpoints.USER_ME_SETTINGS, {method: 'PATCH', body});
  },

  // `before` only works with the default (newest) sort, `offset` pages any of them
  fetchMeTags: (params: {query?: string, sortBy?: MeTagsSortBy, directory?: MeTagsDirectoryFilter, serverId?: string | null, before?: string, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<TagsPage>(ApiEndpoints.USER_ME_TAGS, {
      signal,
      query: {
        query: params.query || undefined,
        sort_by: (params.sortBy && params.sortBy !== 'newest') ? params.sortBy : undefined,
        directory: params.directory?.listed,
        directory_verified: (params.directory?.listed) ? params.directory.verified : undefined,
        community_id: params.serverId || undefined,
        before: params.before,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  fetchMeTag: (tagId: string, signal?: AbortSignal) => {
    return apiRequest<Tag>(ApiEndpoints.USER_ME_TAG(tagId), {signal});
  },

  patchMeTag: (tagId: string, body: TagPatch) => {
    return apiRequest<Tag>(ApiEndpoints.USER_ME_TAG(tagId), {method: 'PATCH', body});
  },

  // null when the tag isn't on the directory
  fetchMeTagDirectory: async (tagId: string, signal?: AbortSignal): Promise<TagDirectoryItem | null> => {
    try {
      return normalizeListing(await apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY(tagId), {signal}));
    } catch (error) {
      if (error instanceof ApiRequestError && error.code === ApiErrorCodes.UNKNOWN_TAG_DIRECTORY_ITEM) {
        return null;
      }
      throw error;
    }
  },

  // publishes the tag (moving it to your personal tags), or edits the listing if it's already there
  publishMeTagDirectory: (tagId: string, body: TagDirectoryListingInput) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY(tagId), {method: 'PUT', body}).then(normalizeListing);
  },

  patchMeTagDirectory: (tagId: string, body: TagDirectoryListingInput) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY(tagId), {method: 'PATCH', body}).then(normalizeListing);
  },

  // puts an unverified listing up for review, which locks the tag
  requestMeTagDirectoryVerification: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_VERIFY(tagId), {method: 'POST'}).then(normalizeListing);
  },

  // only while it's still pending, unlocks the tag again
  cancelMeTagDirectoryVerification: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_VERIFY(tagId), {method: 'DELETE'}).then(normalizeListing);
  },

  // the listing's assets can only change while verification is pending; each answers with the whole listing
  uploadMeTagDirectoryAsset: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    // the api probes the media first, which can take a while for videos
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_ASSETS(tagId), {method: 'POST', body, timeout: 120_000}).then(normalizeListing);
  },

  // `position` 0 is the cover
  moveMeTagDirectoryAsset: (tagId: string, assetId: string, position: number) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_ASSET(tagId, assetId), {method: 'PATCH', body: {position}}).then(normalizeListing);
  },

  deleteMeTagDirectoryAsset: (tagId: string, assetId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_ASSET(tagId, assetId), {method: 'DELETE'}).then(normalizeListing);
  },

  // an image or video, the api shrinks it (a video's first frame) to a small png; same rules as the assets
  uploadMeTagDirectoryThumbnail: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_THUMBNAIL(tagId), {method: 'PUT', body, timeout: 120_000}).then(normalizeListing);
  },

  // the card goes back to showing the cover
  deleteMeTagDirectoryThumbnail: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_THUMBNAIL(tagId), {method: 'DELETE'}).then(normalizeListing);
  },

  // a verified listing's change request (content, media, thumbnail), staff review it. Each answers with the whole
  // listing, `edit_request` included. Opening one keeps the open request if there already is one
  startMeTagDirectoryEditRequest: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST(tagId), {method: 'PUT'}).then(normalizeListing);
  },

  // drafts only. `content` null (or the current content) leaves it unchanged, `thumbnail_mode` is KEEP or REMOVE
  patchMeTagDirectoryEditRequest: (tagId: string, body: {content?: string | null, note?: string, thumbnail_mode?: number}) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST(tagId), {method: 'PATCH', body}).then(normalizeListing);
  },

  // draft or submitted, its uploads go with it
  discardMeTagDirectoryEditRequest: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST(tagId), {method: 'DELETE'}).then(normalizeListing);
  },

  submitMeTagDirectoryEditRequest: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_SUBMIT(tagId), {method: 'POST'}).then(normalizeListing);
  },

  // back to a draft so it can be changed
  withdrawMeTagDirectoryEditRequest: (tagId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_WITHDRAW(tagId), {method: 'POST'}).then(normalizeListing);
  },

  uploadMeTagDirectoryEditRequestAsset: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_ASSETS(tagId), {method: 'POST', body, timeout: 120_000}).then(normalizeListing);
  },

  moveMeTagDirectoryEditRequestAsset: (tagId: string, assetId: string, position: number) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_ASSET(tagId, assetId), {method: 'PATCH', body: {position}}).then(normalizeListing);
  },

  deleteMeTagDirectoryEditRequestAsset: (tagId: string, assetId: string) => {
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_ASSET(tagId, assetId), {method: 'DELETE'}).then(normalizeListing);
  },

  uploadMeTagDirectoryEditRequestThumbnail: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<TagDirectoryItem>(ApiEndpoints.USER_ME_TAG_DIRECTORY_EDIT_REQUEST_THUMBNAIL(tagId), {method: 'PUT', body, timeout: 120_000}).then(normalizeListing);
  },

  deleteMeTag: (tagId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_TAG(tagId), {method: 'DELETE'});
  },

  fetchMeTagVariables: (tagId: string, scope: TagStorageScope, signal?: AbortSignal) => {
    const communityId = scope.community_id ?? scope.guild_id;
    return apiRequest<TagVariables>(ApiEndpoints.USER_ME_TAG_VARIABLES(tagId), {
      signal,
      query: {user_id: scope.user_id, channel_id: scope.channel_id, ...(communityId ? {community_id: communityId} : {})},
    });
  },

  // an empty `value` deletes the variable (same as the bot endpoint)
  putMeTagVariable: (tagId: string, storageType: TagStorageType, storageId: string, body: {name: string, value: string}) => {
    return apiRequest<TagVariable>(ApiEndpoints.USER_ME_TAG_VARIABLE(tagId, storageType, storageId), {method: 'PUT', body});
  },

  deleteMeTagVariable: (tagId: string, storageType: TagStorageType, storageId: string, name: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_TAG_VARIABLE(tagId, storageType, storageId), {method: 'DELETE', query: {name}});
  },

  fetchMeTagBlobs: (tagId: string, scope: TagStorageScope, signal?: AbortSignal) => {
    const communityId = scope.community_id ?? scope.guild_id;
    return apiRequest<TagBlobs>(ApiEndpoints.USER_ME_TAG_BLOBS(tagId), {
      signal,
      query: {user_id: scope.user_id, channel_id: scope.channel_id, ...(communityId ? {community_id: communityId} : {})},
    });
  },

  // how many servers added the tag, only for its owner and counts only (which servers is `fetchAdminTagServers`, staff only)
  fetchMeTagServers: (tagId: string, signal?: AbortSignal) => {
    return apiRequest<TagServerCounts>(ApiEndpoints.USER_ME_TAG_SERVERS(tagId), {signal});
  },

  // replaces every blob in the given scope (blobs left out are removed)
  putMeTagBlobs: (tagId: string, body: TagBlobsPut) => {
    const { guild_id, community_id, ...rest } = body;
    const resolvedCommunity = community_id ?? guild_id;
    return apiRequest<TagBlobs>(ApiEndpoints.USER_ME_TAG_BLOBS(tagId), {
      method: 'PUT',
      body: {...rest, ...(resolvedCommunity ? {community_id: resolvedCommunity} : {})},
    });
  },

  fetchMeLLMMemories: (signal?: AbortSignal) => {
    return apiRequest<LLMMemoriesPage>(ApiEndpoints.USER_ME_LLM_MEMORIES, {signal});
  },

  patchMeLLMMemory: (memoryId: string, body: LLMMemoryPatch) => {
    return apiRequest<LLMMemory>(ApiEndpoints.USER_ME_LLM_MEMORY(memoryId), {method: 'PATCH', body});
  },

  deleteMeLLMMemory: (memoryId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_LLM_MEMORY(memoryId), {method: 'DELETE'});
  },

  // every memory, in every server
  deleteMeLLMMemories: () => {
    return apiRequest<{count: number}>(ApiEndpoints.USER_ME_LLM_MEMORIES, {method: 'DELETE'});
  },

  fetchMeReminders: (signal?: AbortSignal) => {
    return apiRequest<RemindersPage>(ApiEndpoints.USER_ME_REMINDERS, {signal});
  },

  // warnings NotSoBot staff gave them, newest first
  fetchMeWarnings: (signal?: AbortSignal) => {
    return apiRequest<UserWarnings>(ApiEndpoints.USER_ME_WARNINGS, {signal});
  },

  // marks them seen (all the pending ones without `warningIds`), the bot stops showing them in place of a command
  acknowledgeMeWarnings: (warningIds?: Array<string>) => {
    return apiRequest<{acknowledged: number}>(ApiEndpoints.USER_ME_WARNINGS_ACKNOWLEDGE, {method: 'POST', body: {warning_ids: warningIds}});
  },

  // one of the caller's reports, `/dashboard/reports/:reportId`
  fetchMeReport: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<MeReport>(ApiEndpoints.USER_ME_REPORT(reportId), {signal});
  },

  // reopening is the only change the reporter can make
  patchMeReport: (reportId: string, body: MeReportPatch) => {
    return apiRequest<MeReport>(ApiEndpoints.USER_ME_REPORT(reportId), {method: 'PATCH', body});
  },

  fetchMeReportsUnread: (signal?: AbortSignal) => {
    return apiRequest<MeReportsUnread>(ApiEndpoints.USER_ME_REPORTS_UNREAD, {signal});
  },

  // marks the report read too (the api counts fetching the conversation as opening it)
  fetchMeReportMessages: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<ReportMessagesPage>(ApiEndpoints.USER_ME_REPORT_MESSAGES(reportId), {signal});
  },

  postMeReportMessage: (reportId: string, content: string) => {
    return apiRequest<ReportMessage>(ApiEndpoints.USER_ME_REPORT_MESSAGES(reportId), {method: 'POST', body: {content}});
  },

  // the website's report forms, logged in (`postAnonymousReport` when logged out)
  postMeReport: (body: WebsiteReportBody) => {
    return apiRequest<MeReport>(ApiEndpoints.USER_ME_REPORTS, {method: 'POST', body});
  },

  postAnonymousReport: (body: WebsiteReportBody & {turnstile_token: string}) => {
    return apiRequest<AnonymousReport>(ApiEndpoints.REPORTS_ANONYMOUS, {method: 'POST', body});
  },

  fetchMeCommands: (params: {communityId?: string | null, guildId?: string | null, platform?: 'discord' | 'telegram' | null, channelId?: string | null, commandId?: string | null, commandType?: number | null, result?: string | null, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<MeCommandsPage>(ApiEndpoints.USER_ME_COMMANDS, {
      signal,
      query: {
        community_id: params.communityId ?? params.guildId,
        platform: params.platform,
        channel_id: params.channelId,
        command_id: params.commandId,
        command_type: params.commandType,
        result: params.result,
        offset: params.offset,
        limit: params.limit,
      },
    });
  },

  // the reports they sent to servers' moderators, newest first. `query` is the reason or the reported message's text, or a
  // report id
  fetchSentGuildReports: (params: {query?: string, status?: number | null, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<SentGuildReportsPage>(ApiEndpoints.USER_ME_GUILD_REPORTS, {
      query: {limit: params.limit, offset: params.offset, query: params.query || undefined, status: params.status ?? undefined},
      signal,
    });
  },

  // turning the bot's DMs about it off (or back on), the only thing they can change on it
  patchSentGuildReport: (reportId: string, muted: boolean) => {
    return apiRequest<SentGuildReport>(ApiEndpoints.USER_ME_GUILD_REPORT(reportId), {method: 'PATCH', body: {muted}});
  },

  // the conversation with the moderators, who are only ever "the moderators" here
  fetchSentGuildReportMessages: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<GuildReportMessagesPage>(ApiEndpoints.USER_ME_GUILD_REPORT_MESSAGES(reportId), {signal});
  },

  // the same as the Respond button on the bot's DM about it, it goes in the report's thread
  postSentGuildReportMessage: (reportId: string, content: string) => {
    return apiRequest<GuildReportMessage>(ApiEndpoints.USER_ME_GUILD_REPORT_MESSAGES(reportId), {method: 'POST', body: {content}});
  },

  // `query` is what they wrote, or a report id
  fetchMeReports: (params: {query?: string, status?: number | null, sortBy?: MeReportsSortBy, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<MeReportsPage>(ApiEndpoints.USER_ME_REPORTS, {
      signal,
      query: {
        query: params.query || undefined,
        status: params.status,
        sort_by: params.sortBy,
        offset: params.offset,
        limit: params.limit,
      },
    });
  },

  patchMeReminder: (reminderId: string, body: ReminderPatch) => {
    return apiRequest<Reminder>(ApiEndpoints.USER_ME_REMINDER(reminderId), {method: 'PATCH', body});
  },

  deleteMeReminder: (reminderId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_REMINDER(reminderId), {method: 'DELETE'});
  },

  fetchMeCredits: (signal?: AbortSignal) => {
    return apiRequest<MeCredits>(ApiEndpoints.USER_ME_CREDITS, {signal});
  },

  // a server's, any member (staff any server's through `/admin/guilds`)
  fetchGuildCredits: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<GuildCredits>(guildEndpoints(scope, guildId).CREDITS, {signal});
  },

  fetchMeLimits: (signal?: AbortSignal) => {
    return apiRequest<LimitsSummary>(ApiEndpoints.USER_ME_LIMITS, {signal});
  },

  // what a server's premium slots give everyone in it, with its voices and fonts
  fetchGuildLimits: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<LimitsSummary>(guildEndpoints(scope, guildId).LIMITS, {signal});
  },

  fetchMeEntitlements: (signal?: AbortSignal) => {
    return apiRequest<EntitlementsPage>(ApiEndpoints.USER_ME_ENTITLEMENTS, {signal});
  },

  fetchMeBilling: (signal?: AbortSignal) => {
    return apiRequest<MeBilling>(ApiEndpoints.USER_ME_BILLING, {signal});
  },

  createBillingCheckout: (body: BillingCheckoutRequest) => {
    return apiRequest<BillingCheckoutResponse>(ApiEndpoints.BILLING_CHECKOUT, {method: 'POST', body});
  },

  verifyBillingCheckout: (orderId: string) => {
    return apiRequest<{status: 'paid' | 'pending' | 'expired' | 'failed' | 'refunded' | 'disputed' | 'inactive'}>(
      ApiEndpoints.BILLING_VERIFY, {method: 'POST', body: {order_id: orderId}},
    );
  },

  restoreBillingPurchases: () => {
    return apiRequest<{status: 'synced' | 'pending' | 'none' | 'partial'}>(ApiEndpoints.BILLING_RESTORE, {method: 'POST'});
  },

  checkBillingPurchase: (skuId: string) => {
    return apiRequest<{status: PurchaseCheck}>(ApiEndpoints.BILLING_RESTORE, {method: 'POST', body: {sku_id: skuId}});
  },

  createBillingPortal: (returnUrl: string) => {
    return apiRequest<BillingPortalResponse>(ApiEndpoints.BILLING_PORTAL, {method: 'POST', body: {return_url: returnUrl}});
  },

  fetchMePremiumServers: (signal?: AbortSignal) => {
    return apiRequest<PremiumServersPage>(ApiEndpoints.USER_ME_PREMIUM_SERVERS, {signal});
  },

  // only guilds the caller is in (from their Discord guild list)
  putMePremiumServer: (guildId: string) => {
    return apiRequest<PremiumServersPage & {created: boolean}>(ApiEndpoints.USER_ME_PREMIUM_SERVER(guildId), {method: 'PUT'});
  },

  deleteMePremiumServer: (serverId: string) => {
    return apiRequest<PremiumServersPage>(ApiEndpoints.USER_ME_PREMIUM_SERVER(serverId), {method: 'DELETE'});
  },

  // `temporary`: only temporary uploads (true) or only the ones that stay (false), both when null
  fetchMeFiles: (params: {query?: string, sortBy?: UserFilesSortBy, temporary?: boolean | null, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return studioApiRequest<UserFilesPage>(ApiEndpoints.USER_ME_FILES, {
      signal,
      query: {
        query: params.query || undefined,
        sort_by: params.sortBy,
        temporary: params.temporary ?? undefined,
        offset: params.offset,
        limit: params.limit,
      },
    });
  },

  deleteMeFile: (fileId: string) => {
    return studioApiRequest<void>(ApiEndpoints.USER_ME_FILE(fileId), {method: 'DELETE'});
  },

  // ids that aren't the caller's (or are already gone) are skipped
  deleteMeFiles: (fileIds: Array<string>) => {
    return studioApiRequest<{deleted: number}>(ApiEndpoints.USER_ME_FILES_DELETE, {method: 'POST', body: {file_ids: fileIds}});
  },

  fetchMeApplications: (signal?: AbortSignal) => {
    return apiRequest<ApplicationsPage>(ApiEndpoints.USER_ME_APPLICATIONS, {signal});
  },

  postMeApplication: (name: string) => {
    return apiRequest<ApplicationWithToken>(ApiEndpoints.USER_ME_APPLICATIONS, {method: 'POST', body: {name}});
  },

  patchMeApplication: (applicationId: string, name: string) => {
    return apiRequest<Application>(ApiEndpoints.USER_ME_APPLICATION(applicationId), {method: 'PATCH', body: {name}});
  },

  deleteMeApplication: (applicationId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_APPLICATION(applicationId), {method: 'DELETE'});
  },

  fetchMeApplicationToken: (applicationId: string) => {
    return apiRequest<ApplicationWithToken>(ApiEndpoints.USER_ME_APPLICATION_TOKEN(applicationId));
  },

  resetMeApplicationToken: (applicationId: string) => {
    return apiRequest<ApplicationWithToken>(ApiEndpoints.USER_ME_APPLICATION_TOKEN_RESET(applicationId), {method: 'POST'});
  },

  fetchMeVoices: (signal?: AbortSignal) => {
    return apiRequest<VoicesPage>(ApiEndpoints.USER_ME_VOICES, {signal});
  },

  // a server's voices, any member reads them (staff any server's through `/admin/guilds`)
  fetchGuildVoices: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<GuildVoicesPage>(guildEndpoints(scope, guildId).VOICES, {signal});
  },

  // the rest are the caller's own voice (`guildId` null) or a server's (Manage Server, staff: owners), and answer with
  // the voice and its clips (a server's with `created_by` too)
  patchVoice: (scope: GuildScope, guildId: string | null, voiceId: string, body: VoicePatch) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE(voiceId) : ApiEndpoints.USER_ME_VOICE(voiceId);
    return apiRequest<MeVoice>(path, {method: 'PATCH', body});
  },

  // also deletes it on its cloning service and every clip it's made from
  deleteVoice: (scope: GuildScope, guildId: string | null, voiceId: string) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE(voiceId) : ApiEndpoints.USER_ME_VOICE(voiceId);
    return apiRequest<void>(path, {method: 'DELETE'});
  },

  // clones it again on another service from its clips, then deletes it from the old one
  transferVoice: (scope: GuildScope, guildId: string | null, voiceId: string, body: VoiceTransfer) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE_TRANSFER(voiceId) : ApiEndpoints.USER_ME_VOICE_TRANSFER(voiceId);
    return apiRequest<MeVoice>(path, {method: 'POST', body, timeout: 120_000});
  },

  // the api converts it to the mp3 it keeps (the first minute) and adds it to the voice on the cloning service
  uploadVoiceClip: (scope: GuildScope, guildId: string | null, voiceId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE_CLIPS(voiceId) : ApiEndpoints.USER_ME_VOICE_CLIPS(voiceId);
    return apiRequest<MeVoice>(path, {method: 'POST', body, timeout: 120_000});
  },

  // the new audio gets a new clip id, the old clip is deleted once it's in
  replaceVoiceClip: (scope: GuildScope, guildId: string | null, voiceId: string, clipId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE_CLIP(voiceId, clipId) : ApiEndpoints.USER_ME_VOICE_CLIP(voiceId, clipId);
    return apiRequest<MeVoice>(path, {method: 'PUT', body, timeout: 120_000});
  },

  deleteVoiceClip: (scope: GuildScope, guildId: string | null, voiceId: string, clipId: string) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE_CLIP(voiceId, clipId) : ApiEndpoints.USER_ME_VOICE_CLIP(voiceId, clipId);
    return apiRequest<MeVoice>(path, {method: 'DELETE'});
  },

  // an mp3, fetched with the token so it can't be linked to
  fetchVoiceClipAudio: (scope: GuildScope, guildId: string | null, voiceId: string, clipId: string, signal?: AbortSignal) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).VOICE_CLIP_AUDIO(voiceId, clipId) : ApiEndpoints.USER_ME_VOICE_CLIP_AUDIO(voiceId, clipId);
    return apiRequest<Blob>(path, {signal, responseType: 'blob', timeout: 60_000});
  },

  // saved fonts, the caller's own (`guildId` null) or a server's (any member reads them, Manage Server changes them;
  // staff read any server's through `/admin/guilds`, owners change them). Dashboard only. Every route answers with the
  // whole list
  fetchSavedFonts: (scope: GuildScope, guildId: string | null, signal?: AbortSignal) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).FONTS : ApiEndpoints.USER_ME_FONTS;
    return studioApiRequest<SavedFontsPage>(path, {signal});
  },

  // the api runs the file through its font checks before keeping it
  uploadSavedFont: (scope: GuildScope, guildId: string | null, name: string, file: File) => {
    const body = new FormData();
    body.append('name', name);
    body.append('file', file);
    const path = (guildId) ? guildEndpoints(scope, guildId).FONTS : ApiEndpoints.USER_ME_FONTS;
    return studioApiRequest<SavedFontsPage>(path, {method: 'POST', body, timeout: 120_000});
  },

  // a Default Font setting using it follows the new name
  renameSavedFont: (scope: GuildScope, guildId: string | null, fontId: string, name: string) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).FONT(fontId) : ApiEndpoints.USER_ME_FONT(fontId);
    return studioApiRequest<SavedFontsPage>(path, {method: 'PATCH', body: {name}});
  },

  // a Default Font setting using it goes back to none
  deleteSavedFont: (scope: GuildScope, guildId: string | null, fontId: string) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).FONT(fontId) : ApiEndpoints.USER_ME_FONT(fontId);
    return studioApiRequest<SavedFontsPage>(path, {method: 'DELETE'});
  },

  // the file as it was uploaded, for the preview. Fetched with the token so it can't be linked to
  fetchSavedFontFile: (scope: GuildScope, guildId: string | null, fontId: string, signal?: AbortSignal) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).FONT_FILE(fontId) : ApiEndpoints.USER_ME_FONT_FILE(fontId);
    return studioApiRequest<Blob>(path, {signal, responseType: 'blob', timeout: 60_000});
  },

  // a png of a sample line in the font (`SavedFont.thumbnail`), every font at the same size
  fetchSavedFontThumbnail: (scope: GuildScope, guildId: string | null, fontId: string, signal?: AbortSignal) => {
    const path = (guildId) ? guildEndpoints(scope, guildId).FONT_THUMBNAIL(fontId) : ApiEndpoints.USER_ME_FONT_THUMBNAIL(fontId);
    return studioApiRequest<Blob>(path, {signal, responseType: 'blob', timeout: 60_000});
  },

  fetchMeGuilds:(signal?: AbortSignal) => {
    // the api answered with just the array (Discord's whole list) before lists could be incomplete, and without
    // `addable` before it listed servers the bot could be added to
    return apiRequest<UserGuildListing | UserGuildListing['guilds']>(ApiEndpoints.USER_ME_GUILDS, {signal}).then((listing): UserGuildListing => {
      return (Array.isArray(listing))
        ? {addable: [], complete: true, guilds: listing}
        : {...listing, addable: listing.addable ?? [], guilds: listing.communities ?? listing.guilds ?? []};
    });
  },

  fetchMeGuild: (guildId: string, signal?: AbortSignal) => {
    return apiRequest<UserGuild>(ApiEndpoints.USER_ME_GUILD(guildId), {signal});
  },

  // the caller's other communities that could be joined to this one (they share no platform with it)
  fetchMergeRequests: (id: string, signal?: AbortSignal) =>
    apiRequest<{requests: CommunityMergeRequest[]}>(`${ApiEndpoints.USER_ME_GUILD(id)}/join-requests`, {signal}),

  sendMergeRequest: (id: string, otherId: string) =>
    apiRequest<CommunityMergeRequest>(`${ApiEndpoints.USER_ME_GUILD(id)}/join-requests`, {method: 'POST', body: {other_community_id: otherId}}),

  decideMergeRequest: (id: string, requestId: string, decision: 'approve' | 'decline' | 'withdraw') =>
    apiRequest<{survivor_id: string | null}>(`${ApiEndpoints.USER_ME_GUILD(id)}/join-requests/decision`, {
      method: 'POST', body: {request_id: requestId, decision},
    }),

  fetchCommunityJoinCandidates: (communityId: string, signal?: AbortSignal) => {
    return apiRequest<CommunityJoinCandidates>(ApiEndpoints.USER_ME_COMMUNITY_JOIN_CANDIDATES(communityId), {signal});
  },

  previewCommunityJoin: (communityId: string, otherCommunityId: string, scope: GuildScope = 'me') => {
    return apiRequest<CommunityJoinPreviewResponse>(guildEndpoints(scope, communityId).JOIN_PREVIEW, {
      body: {other_community_id: otherCommunityId},
      method: 'POST',
    });
  },

  // `settingsFrom`: the id of the community whose name, icon and settings the joined one keeps
  confirmCommunityJoin: (communityId: string, token: string, settingsFrom: string) => {
    return apiRequest<CommunityJoinConfirmResponse>(guildEndpoints('me', communityId).JOIN_CONFIRM, {
      body: {settings_from: settingsFrom, token},
      method: 'POST',
    });
  },

  confirmAdminCommunityJoin: (communityId: string, token: string, settingsFrom: string) => {
    return apiRequest<Pick<CommunityJoinConfirmResponse, 'survivor_id' | 'loser_id'>>(guildEndpoints('admin', communityId).JOIN_CONFIRM, {
      body: {settings_from: settingsFrom, token},
      method: 'POST',
    });
  },

  detachCommunityPlatform: (communityId: string, platform: CommunityPlatform) => {
    return apiRequest<CommunityDetachResponse>(ApiEndpoints.USER_ME_COMMUNITY_DETACH(communityId, platform), {method: 'POST'});
  },

  // what the server's admins told NotSoAI about it, any member can read it and Manage Server changes it (staff: any
  // server through `/admin/guilds`, owners change it)
  fetchGuildLLMKnowledge: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<GuildLLMKnowledgePage>(guildEndpoints(scope, guildId).LLM_KNOWLEDGE, {signal});
  },

  // dashboard only (Manage Server), and staff's admin server modal
  fetchGuildCommandStats: (scope: GuildScope, guildId: string, days: number, signal?: AbortSignal) => {
    return apiRequest<GuildCommandStats>(guildEndpoints(scope, guildId).COMMAND_STATS, {query: {days}, signal});
  },

  // a server's tags (any member, staff any server) and reminders (Manage Messages, never staff: they're private), for its
  // moderators. Dashboard only
  fetchGuildTags: (scope: GuildScope, guildId: string, options: {before?: string, limit?: number, query?: string}, signal?: AbortSignal) => {
    return apiRequest<GuildTagsPage>(guildEndpoints(scope, guildId).TAGS, {query: {before: options.before, limit: options.limit, query: options.query}, signal});
  },

  deleteGuildTag: (scope: GuildScope, guildId: string, tagId: string) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).TAG(tagId), {method: 'DELETE'});
  },

  fetchGuildReminders: (guildId: string, options: {
    allDay?: boolean,
    limit?: number,
    offset?: number,
    query?: string,
    sort?: GuildReminderSort,
    within?: GuildReminderWithin,
  }, signal?: AbortSignal) => {
    return apiRequest<GuildRemindersPage>(guildEndpoints('me', guildId).REMINDERS, {
      query: {
        all_day: options.allDay,
        limit: options.limit,
        offset: options.offset,
        query: options.query || undefined,
        sort: options.sort,
        within: options.within,
      },
      signal,
    });
  },

  moveGuildReminderToDms: (guildId: string, reminderId: string) => {
    return apiRequest<GuildReminder>(guildEndpoints('me', guildId).REMINDER_MOVE_TO_DMS(reminderId), {method: 'POST'});
  },

  createGuildLLMKnowledge: (scope: GuildScope, guildId: string, content: string) => {
    return apiRequest<GuildLLMKnowledge>(guildEndpoints(scope, guildId).LLM_KNOWLEDGE, {method: 'POST', body: {content}});
  },

  patchGuildLLMKnowledge: (scope: GuildScope, guildId: string, knowledgeId: string, content: string) => {
    return apiRequest<GuildLLMKnowledge>(guildEndpoints(scope, guildId).LLM_KNOWLEDGE_ITEM(knowledgeId), {method: 'PATCH', body: {content}});
  },

  deleteGuildLLMKnowledge: (scope: GuildScope, guildId: string, knowledgeId: string) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).LLM_KNOWLEDGE_ITEM(knowledgeId), {method: 'DELETE'});
  },

  // the server's warnings, newest first (a member's, or everyone's), Timeout Members sees and removes them
  // newest first a page at a time. `query` is the reason, or `#<id>`, `user:<member>`, `moderator:<id>` or a bare id
  fetchGuildWarnings: (scope: GuildScope, guildId: string, options: {limit?: number, offset?: number, query?: string}, signal?: AbortSignal) => {
    return apiRequest<GuildWarningsPage>(guildEndpoints(scope, guildId).WARNINGS, {
      query: {limit: options.limit, offset: options.offset, query: options.query || undefined},
      signal,
    });
  },

  deleteGuildWarning: (scope: GuildScope, guildId: string, warningId: string) => {
    return apiRequest<GuildWarning>(guildEndpoints(scope, guildId).WARNING(warningId), {method: 'DELETE'});
  },

  // every warning they have here, how many each had by user id
  clearGuildWarnings: (scope: GuildScope, guildId: string, userIds: Array<string>) => {
    return apiRequest<{deleted: Record<string, number>}>(guildEndpoints(scope, guildId).WARNINGS_DELETE, {method: 'POST', body: {user_ids: userIds}});
  },

  // members' reports to the server's moderators, newest first a page at a time, Timeout Members sees and handles them.
  // `query` is the reason or the reported message's text, or `#<id>`, `user:<reporter>`, `target:<member>` or a bare id
  fetchGuildReports: (scope: GuildScope, guildId: string, options: {
    awaitingReply?: boolean,
    limit?: number,
    offset?: number,
    query?: string,
    queue?: boolean,
    status?: ReportStatus,
    type?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<GuildReportsPage>(guildEndpoints(scope, guildId).REPORTS, {
      query: {
        awaiting_reply: options.awaitingReply,
        limit: options.limit,
        offset: options.offset,
        query: options.query || undefined,
        queue: options.queue,
        status: options.status,
        type: options.type,
      },
      signal,
    });
  },

  // one report with the people on it, for the bot's View Report links
  fetchGuildReport: (scope: GuildScope, guildId: string, reportId: string, signal?: AbortSignal) => {
    return apiRequest<GuildReportItem>(guildEndpoints(scope, guildId).REPORT(reportId), {signal});
  },

  // resolves, dismisses or reopens it, the caller is who handled it
  patchGuildReport: (scope: GuildScope, guildId: string, reportId: string, status: ReportStatus) => {
    return apiRequest<GuildReport>(guildEndpoints(scope, guildId).REPORT(reportId), {method: 'PATCH', body: {status}});
  },

  // the reported message's image (a png, only with `message_quote`) or the reported member's (only with `target_quote`)
  fetchGuildReportImage: (scope: GuildScope, guildId: string, reportId: string, kind: GuildReportImageKind, signal?: AbortSignal) => {
    const endpoints = guildEndpoints(scope, guildId);
    const path = (kind === 'message') ? endpoints.REPORT_QUOTE(reportId) : endpoints.REPORT_MEMBER(reportId);
    return apiRequest<Blob>(path, {signal, responseType: 'blob', timeout: 60_000});
  },

  // the conversation with the reporter, oldest first with the status changes
  fetchGuildReportMessages: (scope: GuildScope, guildId: string, reportId: string, signal?: AbortSignal) => {
    return apiRequest<GuildReportMessagesPage>(guildEndpoints(scope, guildId).REPORT_MESSAGES(reportId), {signal});
  },

  // a reply as "the moderators", the bot DMs it to the reporter and posts it in the report's thread
  postGuildReportMessage: (scope: GuildScope, guildId: string, reportId: string, content: string) => {
    return apiRequest<GuildReportMessage>(guildEndpoints(scope, guildId).REPORT_MESSAGES(reportId), {method: 'POST', body: {content}});
  },

  // what's playing and queued, any member can see it and Manage Server changes it (staff and owners, like above).
  // Pausing, resuming, skipping and leaving go to the bot (the api only checks it's playing), the rest answers with the
  // queue as it is now
  fetchGuildMusic: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<GuildMusic>(guildEndpoints(scope, guildId).MUSIC, {signal});
  },

  // what the server's music played over a period, any member (staff any server)
  fetchGuildMusicStats: (scope: GuildScope, guildId: string, period: GuildMusicStatsPeriod, sort: GuildMusicStatsSort, signal?: AbortSignal) => {
    return apiRequest<GuildMusicStats>(guildEndpoints(scope, guildId).MUSIC_STATS, {query: {period, sort}, signal});
  },

  patchGuildMusic: (scope: GuildScope, guildId: string, patch: GuildMusicSettings) => {
    return apiRequest<GuildMusic>(guildEndpoints(scope, guildId).MUSIC, {method: 'PATCH', body: patch});
  },

  controlGuildMusic: (scope: GuildScope, guildId: string, control: {action: GuildMusicControl, item_id?: string} | GuildMusicEffectControl | GuildMusicSoundControl) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).MUSIC_CONTROL, {method: 'POST', body: control});
  },

  moveGuildMusicQueueItem: (scope: GuildScope, guildId: string, itemId: string, position: number) => {
    return apiRequest<GuildMusic>(guildEndpoints(scope, guildId).MUSIC_QUEUE_ITEM(itemId), {method: 'PATCH', body: {position}});
  },

  deleteGuildMusicQueueItem: (scope: GuildScope, guildId: string, itemId: string) => {
    return apiRequest<GuildMusic>(guildEndpoints(scope, guildId).MUSIC_QUEUE_ITEM(itemId), {method: 'DELETE'});
  },

  clearGuildMusicQueue: (scope: GuildScope, guildId: string) => {
    return apiRequest<GuildMusic>(guildEndpoints(scope, guildId).MUSIC_QUEUE_DELETE, {method: 'POST', body: {}});
  },

  joinGuildMusic: (scope: GuildScope, guildId: string) => {
    return apiRequest<GuildMusicJoinResponse>(guildEndpoints(scope, guildId).MUSIC_JOIN, {method: 'POST', body: {}});
  },

  searchGuildMusic: (scope: GuildScope, guildId: string, query: string, signal?: AbortSignal) => {
    return apiRequest<MusicSearchResponse>(guildEndpoints(scope, guildId).MUSIC_SEARCH, {query: {query}, signal});
  },

  queueGuildMusic: (scope: GuildScope, guildId: string, body: {track?: MusicSearchTrack, url?: string, position?: 'top' | 'bottom'}) => {
    return apiRequest<{added: unknown, music: GuildMusic}>(guildEndpoints(scope, guildId).MUSIC_QUEUE, {method: 'POST', body});
  },

  fetchGuildTabletop: (scope: GuildScope, guildId: string, signal?: AbortSignal) => {
    return apiRequest<GuildTabletop>(guildEndpoints(scope, guildId).MUSIC_TABLETOP, {signal});
  },

  setGuildMusicMode: (scope: GuildScope, guildId: string, body: {mode: 'music' | 'tabletop', locked?: boolean, master_volume?: number, sfx_locked?: boolean}) => {
    return apiRequest<GuildTabletop>(guildEndpoints(scope, guildId).MUSIC_MODE, {method: 'POST', body});
  },

  controlTabletopMusic: (scope: GuildScope, guildId: string, body: {action: 'set' | 'pause' | 'resume' | 'stop' | 'volume' | 'intensity' | 'add' | 'remove' | 'next' | 'shuffle', asset?: AudioAssetRef, assets?: Array<AudioAssetRef>, volume?: number, intensity?: number, loop?: boolean, shuffle?: boolean}) => {
    return apiRequest<GuildTabletop>(guildEndpoints(scope, guildId).MUSIC_TABLETOP_MUSIC, {method: 'POST', body});
  },

  controlTabletopAmbience: (scope: GuildScope, guildId: string, body: {action: 'set' | 'remove' | 'volume' | 'clear', layer_id?: string, asset?: AudioAssetRef, volume?: number, variant_url?: string | null}) => {
    return apiRequest<GuildTabletop>(guildEndpoints(scope, guildId).MUSIC_TABLETOP_AMBIENCE, {method: 'POST', body});
  },

  triggerTabletopSfx: (scope: GuildScope, guildId: string, body: {action?: 'trigger' | 'stop_all', asset?: AudioAssetRef, volume?: number, variant_url?: string | null}) => {
    return apiRequest<{asset_id?: string, ok?: boolean, trigger_id?: string}>(guildEndpoints(scope, guildId).MUSIC_TABLETOP_SFX, {method: 'POST', body});
  },

  activateTabletopScene: (scope: GuildScope, guildId: string, sceneId: string, source: 'starter' | 'guild' | 'user') => {
    return apiRequest<GuildTabletop>(guildEndpoints(scope, guildId).MUSIC_TABLETOP_SCENE_ACTIVATE(sceneId), {method: 'POST', body: {source}});
  },

  createGuildAudioAsset: (scope: GuildScope, guildId: string, body: CreateAudioAssetBody) => {
    return apiRequest<AudioAsset>(guildEndpoints(scope, guildId).AUDIO_ASSETS, {method: 'POST', body});
  },

  uploadGuildAudioAsset: (scope: GuildScope, guildId: string, form: FormData) => {
    return apiRequest<AudioAsset>(guildEndpoints(scope, guildId).AUDIO_ASSETS_UPLOAD, {method: 'POST', body: form, timeout: 60_000});
  },

  generateGuildAudioAsset: (scope: GuildScope, guildId: string, body: GenerateAudioAssetBody) => {
    return apiRequest<AudioAsset>(guildEndpoints(scope, guildId).AUDIO_ASSETS_GENERATE, {method: 'POST', body, timeout: 120_000});
  },

  patchGuildAudioAsset: (scope: GuildScope, guildId: string, assetId: string, body: PatchAudioAssetBody) => {
    return apiRequest<AudioAsset>(guildEndpoints(scope, guildId).AUDIO_ASSET(assetId), {method: 'PATCH', body});
  },

  deleteGuildAudioAsset: (scope: GuildScope, guildId: string, assetId: string) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).AUDIO_ASSET(assetId), {method: 'DELETE'});
  },

  createGuildAudioScene: (scope: GuildScope, guildId: string, body: CreateAudioSceneBody) => {
    return apiRequest<AudioScene>(guildEndpoints(scope, guildId).AUDIO_SCENES, {method: 'POST', body});
  },

  deleteGuildAudioScene: (scope: GuildScope, guildId: string, sceneId: string) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).AUDIO_SCENE(sceneId), {method: 'DELETE'});
  },

  createUserAudioAsset: (body: CreateAudioAssetBody) => {
    return apiRequest<AudioAsset>(ApiEndpoints.USER_ME_AUDIO_ASSETS, {method: 'POST', body});
  },

  uploadUserAudioAsset: (form: FormData) => {
    return apiRequest<AudioAsset>(ApiEndpoints.USER_ME_AUDIO_ASSETS_UPLOAD, {method: 'POST', body: form, timeout: 60_000});
  },

  generateUserAudioAsset: (body: GenerateAudioAssetBody) => {
    return apiRequest<AudioAsset>(ApiEndpoints.USER_ME_AUDIO_ASSETS_GENERATE, {method: 'POST', body, timeout: 120_000});
  },

  patchUserAudioAsset: (assetId: string, body: PatchAudioAssetBody) => {
    return apiRequest<AudioAsset>(ApiEndpoints.USER_ME_AUDIO_ASSET(assetId), {method: 'PATCH', body});
  },

  deleteUserAudioAsset: (assetId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_AUDIO_ASSET(assetId), {method: 'DELETE'});
  },

  createUserAudioScene: (body: CreateAudioSceneBody) => {
    return apiRequest<AudioScene>(ApiEndpoints.USER_ME_AUDIO_SCENES, {method: 'POST', body});
  },

  deleteUserAudioScene: (sceneId: string) => {
    return apiRequest<void>(ApiEndpoints.USER_ME_AUDIO_SCENE(sceneId), {method: 'DELETE'});
  },

  // the server edits below go through `/users/@me/guilds` (`scope: 'me'`) or `/admin/guilds` (`'admin'`), same bodies
  patchGuild: (scope: GuildScope, guildId: string, body: UserGuildPatch) => {
    return apiRequest<unknown>(guildEndpoints(scope, guildId).GUILD, {method: 'PATCH', body});
  },

  putGuildIcon: (guildId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<GuildIconResponse>(guildEndpoints('me', guildId).ICON, {method: 'PUT', body, timeout: 30 * 1000});
  },

  deleteGuildIcon: (guildId: string) => {
    return apiRequest<GuildIconResponse>(guildEndpoints('me', guildId).ICON, {method: 'DELETE'});
  },

  addGuildPrefix: (scope: GuildScope, guildId: string, prefix: string) => {
    return apiRequest<unknown>(guildEndpoints(scope, guildId).PREFIXES, {method: 'PUT', body: {prefix}});
  },

  removeGuildPrefix: (scope: GuildScope, guildId: string, prefix: string) => {
    return apiRequest<unknown>(guildEndpoints(scope, guildId).PREFIXES_DELETE, {method: 'POST', body: {prefix}});
  },

  // each returns the server's rules; rules covering everything need `editable.rules_admin`, like `admin_bypass`
  putGuildRules: (scope: GuildScope, guildId: string, rules: Array<GuildRuleInput>) => {
    return apiRequest<Array<GuildRule>>(guildEndpoints(scope, guildId).RULES, {method: 'PUT', body: {rules}});
  },

  // null `admin_bypass` follows the server's setting
  editGuildRule: (scope: GuildScope, guildId: string, ruleId: string, body: {admin_bypass?: boolean | null, value?: GuildRule['value']}) => {
    return apiRequest<Array<GuildRule>>(guildEndpoints(scope, guildId).RULE(ruleId), {method: 'PATCH', body});
  },

  deleteGuildRules: (scope: GuildScope, guildId: string, ids: Array<string>) => {
    return apiRequest<Array<GuildRule>>(guildEndpoints(scope, guildId).RULES_DELETE, {method: 'POST', body: {ids}});
  },

  // replaces what the logger ignores
  editGuildLogger: (scope: GuildScope, guildId: string, body: {channel_id: string, ignored_ids: Array<string>, type: number}) => {
    return apiRequest<GuildLogger>(guildEndpoints(scope, guildId).LOGGERS, {method: 'PATCH', body});
  },

  removeGuildLogger: (scope: GuildScope, guildId: string, body: {channel_id: string, type: number}) => {
    return apiRequest<void>(guildEndpoints(scope, guildId).LOGGERS_DELETE, {method: 'POST', body});
  },

  // adds a tag directory tag to a community (`community_id`) or your DMs with the bot (no `community_id`), as an alias
  addMeTag: (tagId: string, body: {community_id?: string, guild_id?: string, name?: string}) => {
    const communityId = body.community_id ?? body.guild_id;
    return apiRequest<Tag>(ApiEndpoints.USER_ME_TAG_ADD(tagId), {
      method: 'POST',
      body: {
        ...(communityId ? {community_id: communityId} : {}),
        ...(body.name !== undefined ? {name: body.name} : {}),
      },
    });
  },

  // server owners only (`'me'`); any staff can export and bot owners delete (`'admin'`)
  exportGuildData: (scope: GuildScope, guildId: string) => {
    return apiRequest<UserGuildDataExport>(guildEndpoints(scope, guildId).DATA_EXPORT, {timeout: 60 * 1000});
  },

  deleteGuildData: (scope: GuildScope, guildId: string) => {
    return apiRequest<UserGuildDataDelete>(guildEndpoints(scope, guildId).DATA_DELETE, {method: 'POST', timeout: 60 * 1000});
  },

  // everything NotSoBot stores about the caller, the dashboard saves it as a file
  exportMeData: () => {
    return apiRequest<UserDataExport>(ApiEndpoints.USER_ME_DATA_EXPORT, {timeout: 60 * 1000});
  },

  deleteMe: () => {
    return apiRequest<void>(ApiEndpoints.USER_ME, {method: 'DELETE'});
  },


  // --- admin (owner only) ---

  fetchAdminTags: (params: {
    query?: string,
    serverId?: string,
    searchContent?: boolean,
    sortBy?: AdminTagsSortBy,
    nsfw?: boolean | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminTagsPage>(ApiEndpoints.ADMIN_TAGS, {
      signal,
      query: {
        query: params.query || undefined,
        community_id: params.serverId || undefined,
        search_content: (params.searchContent) ? true : undefined,
        sort_by: params.sortBy,
        nsfw: params.nsfw,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  // read-only, every storage the tag has (filtered to one storage type with `storageType`, `query` matches part of a storage id or a variable's name/value)
  fetchAdminTagVariables: (tagId: string, params: {storageType?: number | null, query?: string, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<AdminTagStoragePage<AdminTagVariable>>(ApiEndpoints.ADMIN_TAG_VARIABLES(tagId), {
      signal,
      query: {storage_type: params.storageType ?? undefined, query: params.query || undefined, offset: params.offset || undefined, limit: params.limit},
    });
  },

  fetchAdminTagServers: (tagId: string, signal?: AbortSignal) => {
    return apiRequest<TagServers>(ApiEndpoints.ADMIN_TAG_SERVERS(tagId), {signal});
  },

  fetchAdminTagBlobs: (tagId: string, params: {storageType?: number | null, query?: string, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<AdminTagStoragePage<AdminTagBlob>>(ApiEndpoints.ADMIN_TAG_BLOBS(tagId), {
      signal,
      query: {storage_type: params.storageType ?? undefined, query: params.query || undefined, offset: params.offset || undefined, limit: params.limit},
    });
  },

  fetchAdminTagDirectory: (params: {
    query?: string,
    category?: number | null,
    sortBy?: AdminTagDirectorySortBy,
    verified?: number | null,
    nsfw?: boolean | null,
    // only listings with (or without) a change request waiting for review
    editRequest?: boolean | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminTagDirectoryPage>(ApiEndpoints.ADMIN_TAGS_DIRECTORY, {
      signal,
      query: {
        query: params.query || undefined,
        category: params.category,
        sort_by: params.sortBy,
        verified: params.verified,
        nsfw: params.nsfw,
        edit_request: params.editRequest,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    }).then(normalizeListings);
  },

  // `content` rewrites the tag even though it's locked (verified/pending)
  patchAdminTagDirectory: (tagId: string, body: {verified?: number, content?: string, name?: string, title?: string, description?: string, category?: number}) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY(tagId), {method: 'PATCH', body}).then(normalizeListing);
  },

  // applies the owner's change request, the listing stays verified
  approveAdminTagDirectoryEditRequest: (tagId: string) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_EDIT_REQUEST_APPROVE(tagId), {method: 'POST'}).then(normalizeListing);
  },

  // `reason` is shown to the owner
  rejectAdminTagDirectoryEditRequest: (tagId: string, reason: string) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_EDIT_REQUEST_REJECT(tagId), {method: 'POST', body: {reason: reason || undefined}}).then(normalizeListing);
  },

  // archives a file, or whatever `url` points at, for the tag; the content isn't touched. `replacesId` is the asset an
  // edit saves this one over, `ownerRequested` records that the tag's owner asked for it
  uploadAdminTagAsset: (tagId: string, source: {file: File} | {url: string}, params: {replacesId?: string, ownerRequested?: boolean} = {}) => {
    let body: FormData | {url: string};
    if ('file' in source) {
      body = new FormData();
      body.append('file', source.file);
    } else {
      body = {url: source.url};
    }
    // the api downloads/probes the media first, which can take a while for videos
    return apiRequest<TagAsset>(ApiEndpoints.ADMIN_TAG_ASSETS(tagId), {
      method: 'POST',
      body,
      query: {replaces_id: params.replacesId, owner_requested: (params.ownerRequested) ? true : undefined},
      timeout: 120_000,
    });
  },

  deleteAdminTagAsset: (tagId: string, assetId: string, removal?: AdminRemoval) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_TAG_ASSET(tagId, assetId), {method: 'DELETE', query: removalQuery(removal)});
  },

  // the listing's media and thumbnail, same as the owner's routes but not limited to pending listings
  uploadAdminTagDirectoryMedia: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_MEDIA(tagId), {method: 'POST', body, timeout: 120_000}).then(normalizeListing);
  },

  moveAdminTagDirectoryMedia: (tagId: string, assetId: string, position: number) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_MEDIA_ITEM(tagId, assetId), {method: 'PATCH', body: {position}}).then(normalizeListing);
  },

  deleteAdminTagDirectoryMedia: (tagId: string, assetId: string, removal?: AdminRemoval) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_MEDIA_ITEM(tagId, assetId), {
      method: 'DELETE',
      query: removalQuery(removal),
    }).then(normalizeListing);
  },

  uploadAdminTagDirectoryThumbnail: (tagId: string, file: File) => {
    const body = new FormData();
    body.append('file', file);
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_THUMBNAIL(tagId), {method: 'PUT', body, timeout: 120_000}).then(normalizeListing);
  },

  deleteAdminTagDirectoryThumbnail: (tagId: string, removal?: AdminRemoval) => {
    return apiRequest<AdminTagDirectoryItem>(ApiEndpoints.ADMIN_TAG_DIRECTORY_THUMBNAIL(tagId), {
      method: 'DELETE',
      query: removalQuery(removal),
    }).then(normalizeListing);
  },

  // `deleteTag` also deletes the tag itself (and its aliases), not just the listing
  deleteAdminTagDirectory: (tagId: string, params: {deleteTag?: boolean, removal?: AdminRemoval} = {}) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_TAG_DIRECTORY(tagId), {
      method: 'DELETE',
      query: {delete_tag: (params.deleteTag) ? true : undefined, ...removalQuery(params.removal)},
    });
  },

  // the tag's audit log, newest first: works after the tag is deleted too. `before` is the oldest entry id seen so far
  fetchAdminTagAudit: (tagId: string, params: {before?: string, limit?: number} = {}, signal?: AbortSignal) => {
    return apiRequest<AdminTagAuditPage>(ApiEndpoints.ADMIN_TAG_AUDIT(tagId), {
      signal,
      query: {before: params.before, limit: params.limit},
    });
  },

  fetchAdminUsers: (params: {
    query?: string,
    // exactly this user, looked up by id: the search, filters and sort don't apply
    userId?: string,
    sortBy?: AdminUsersSortBy,
    onlyFlagged?: boolean,
    // hours
    flaggedWithin?: number | null,
    // null for either
    blocked?: boolean | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminUsersPage>(ApiEndpoints.ADMIN_USERS, {
      signal,
      query: {
        query: params.query || undefined,
        user_id: params.userId,
        sort_by: params.sortBy,
        only_flagged: (params.onlyFlagged) ? true : undefined,
        flagged_within: params.flaggedWithin ?? undefined,
        blocked: params.blocked ?? undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  patchAdminUser: (userId: string, body: AdminUserPatch) => {
    return apiRequest<AdminUser>(ApiEndpoints.ADMIN_USER(userId), {method: 'PATCH', body});
  },

  // copyright removals of the user's tags and files, one per staff action, for the repeat infringer policy
  fetchAdminUserCopyrightStrikes: (userId: string, signal?: AbortSignal) => {
    return apiRequest<AdminCopyrightStrikes>(ApiEndpoints.ADMIN_USER_COPYRIGHT_STRIKES(userId), {signal});
  },

  fetchAdminUserWarnings: (userId: string, signal?: AbortSignal) => {
    return apiRequest<AdminUserWarnings>(ApiEndpoints.ADMIN_USER_WARNINGS(userId), {signal});
  },

  // DMs them and shows it in place of their next command
  createAdminUserWarning: (userId: string, reason: string) => {
    return apiRequest<AdminUserWarningCreated>(ApiEndpoints.ADMIN_USER_WARNINGS(userId), {method: 'POST', body: {reason}});
  },

  // owner only
  deleteAdminUserWarning: (userId: string, warningId: string) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_USER_WARNING(userId, warningId), {method: 'DELETE'});
  },

  fetchAdminTagDuplicates: (tagId: string, signal?: AbortSignal) => {
    return apiRequest<AdminTagDuplicates>(ApiEndpoints.ADMIN_TAG_DUPLICATES(tagId), {signal});
  },

  // any tag, wherever it lives; its aliases everywhere go with it. `userDuplicates` also deletes the owner's other tags
  // with the exact same content, `globalDuplicates` everyone's
  deleteAdminTag: (tagId: string, params: {userDuplicates?: boolean, globalDuplicates?: boolean, removal?: AdminRemoval} = {}) => {
    return apiRequest<AdminTagDeleteResult>(ApiEndpoints.ADMIN_TAG(tagId), {
      method: 'DELETE',
      query: {
        user_duplicates: (params.userDuplicates) ? true : undefined,
        global_duplicates: (params.globalDuplicates) ? true : undefined,
        ...removalQuery(params.removal),
      },
      // each duplicate is deleted on its own
      timeout: 120_000,
    });
  },

  // replaces `tagId` with `targetId` everywhere and deletes it (owner only); `dryRun` only counts what would move
  mergeAdminTag: (tagId: string, targetId: string, params: {dryRun?: boolean} = {}, signal?: AbortSignal) => {
    return apiRequest<AdminTagMergeSummary>(ApiEndpoints.ADMIN_TAG_MERGE(tagId), {
      method: 'POST',
      signal,
      body: {target_id: targetId, dry_run: !!params.dryRun},
      // moving a popular tag's use history can take a while
      timeout: 120_000,
    });
  },

  // every tag the user owns, everywhere; `count` is how many of theirs were deleted
  deleteAdminUserTags: (userId: string, removal?: AdminRemoval) => {
    return apiRequest<{count: number}>(ApiEndpoints.ADMIN_USER_TAGS(userId), {method: 'DELETE', query: removalQuery(removal)});
  },

  fetchAdminContentFlags: (params: {
    userId?: string,
    guildId?: string,
    channelId?: string,
    tagId?: string,
    commandId?: string,
    status?: number | null,
    category?: string,
    needsHumanReview?: boolean | null,
    autoConfirmed?: boolean | null,
    autoReview?: ContentFlagAutoReviewFilter | null,
    // a full hash or a prefix of one, `none` for flags from before it was recorded
    promptHash?: string,
    type?: ContentFlagType | null,
    includeBlocked?: boolean,
    search?: string,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<ContentFlagsPage>(ApiEndpoints.ADMIN_CONTENT_FLAGS, {
      signal,
      query: {
        user_id: params.userId || undefined,
        community_id: params.guildId || undefined,
        channel_id: params.channelId || undefined,
        tag_id: params.tagId || undefined,
        command_id: params.commandId || undefined,
        status: params.status,
        category: params.category || undefined,
        needs_human_review: params.needsHumanReview,
        auto_confirmed: params.autoConfirmed,
        auto_review: params.autoReview || undefined,
        prompt_hash: params.promptHash || undefined,
        type: params.type || undefined,
        include_blocked: params.includeBlocked || undefined,
        search: params.search || undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  fetchAdminContentFlagCensorPreview: (flagId: string, signal?: AbortSignal) => {
    return apiRequest<{spans: Array<CensorSpan>}>(ApiEndpoints.ADMIN_CONTENT_FLAG_CENSOR_PREVIEW(flagId), {signal});
  },

  fetchAdminContentFlagMatches: (flagId: string, signal?: AbortSignal) => {
    return apiRequest<ContentFlagMatches>(ApiEndpoints.ADMIN_CONTENT_FLAG_MATCHES(flagId), {signal});
  },

  // starts fetching a flag's source media (by the api, never the browser) like `.download` does, it waits a couple
  // seconds for it; poll `fetchJob` if it's still going. The file comes back once, base64 in
  // `result.response.items[0].file.value`, and nothing is kept or uploaded
  startAdminContentFlagMedia: (flagId: string, signal?: AbortSignal) => {
    return apiRequest<JobResponse>(ApiEndpoints.ADMIN_CONTENT_FLAG_MEDIA(flagId), {method: 'POST', signal});
  },

  fetchAdminContentFlagFrames: (flagId: string, signal?: AbortSignal) => {
    return apiRequest<ContentFlagKeptFrames>(ApiEndpoints.ADMIN_CONTENT_FLAG_FRAMES(flagId), {signal});
  },

  fetchJob: (jobId: string, signal?: AbortSignal) => {
    return studioApiRequest<JobResponse>(ApiEndpoints.JOB(jobId), {signal});
  },

  // stops it if it's queued or running, then deletes it
  deleteJob: (jobId: string) => {
    return studioApiRequest<void>(ApiEndpoints.JOB(jobId), {method: 'DELETE'});
  },

  // one flag, for a link to it that isn't on the loaded list page
  fetchAdminContentFlag: (flagId: string, signal?: AbortSignal) => {
    return apiRequest<ContentFlag>(ApiEndpoints.ADMIN_CONTENT_FLAG(flagId), {signal});
  },

  patchAdminContentFlag: (flagId: string, body: ContentFlagPatch) => {
    return apiRequest<ContentFlag>(ApiEndpoints.ADMIN_CONTENT_FLAG(flagId), {method: 'PATCH', body});
  },

  // owner only: legal hold, block (optional), then a CyberTipline report with the flag's frames
  reportAdminContentFlagNcmec: (flagId: string, body: NcmecReportRequest) => {
    return apiRequest<NcmecReportResult>(ApiEndpoints.ADMIN_CONTENT_FLAG_NCMEC(flagId), {method: 'POST', body});
  },

  fetchAdminNcmec: (signal?: AbortSignal) => {
    return apiRequest<NcmecStatus>(ApiEndpoints.ADMIN_NCMEC, {signal});
  },

  checkAdminNcmec: () => {
    return apiRequest<NcmecStatus>(ApiEndpoints.ADMIN_NCMEC_CHECK, {method: 'POST'});
  },

  // a report attempt with its text, a draft's is what to paste into NCMEC's website
  fetchAdminNcmecReport: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<NcmecReportDetail>(ApiEndpoints.ADMIN_NCMEC_REPORT(reportId), {signal});
  },

  fetchAdminNcmecReportFile: (reportId: string, index: number) => {
    return apiRequest<Blob>(ApiEndpoints.ADMIN_NCMEC_REPORT_FILE(reportId, index), {responseType: 'blob', timeout: 60_000});
  },

  // turns a media flag into a text flag on its prompt, dropping the media's hashes (can't be undone)
  flagAdminContentFlagPrompt: (flagId: string) => {
    return apiRequest<ContentFlag>(ApiEndpoints.ADMIN_CONTENT_FLAG_PROMPT(flagId), {method: 'POST'});
  },

  translateAdminContentFlag: (flagId: string) => {
    return apiRequest<ContentFlag>(ApiEndpoints.ADMIN_CONTENT_FLAG_TRANSLATE(flagId), {method: 'POST'});
  },

  // accepts the model's confirm/dismiss suggestions on these pending flags (and their same-content copies)
  acceptAdminContentFlagSuggestions: (flagIds: Array<string>) => {
    return apiRequest<ContentFlagSuggestionsAccepted>(ApiEndpoints.ADMIN_CONTENT_FLAGS_ACCEPT_SUGGESTIONS, {method: 'POST', body: {flag_ids: flagIds}});
  },

  fetchAdminReports: (params: {
    type?: number | null,
    status?: number | null,
    awaitingReply?: boolean | null,
    anonymous?: boolean | null,
    query?: string,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<ReportsPage>(ApiEndpoints.ADMIN_REPORTS, {
      signal,
      query: {
        type: params.type,
        status: params.status,
        awaiting_reply: params.awaitingReply ?? undefined,
        anonymous: params.anonymous ?? undefined,
        query: params.query || undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  fetchAdminReport: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<Report>(ApiEndpoints.ADMIN_REPORT(reportId), {signal});
  },

  patchAdminReport: (reportId: string, body: ReportPatch) => {
    return apiRequest<Report>(ApiEndpoints.ADMIN_REPORT(reportId), {method: 'PATCH', body});
  },

  fetchAdminReportMessages: (reportId: string, signal?: AbortSignal) => {
    return apiRequest<ReportMessagesPage>(ApiEndpoints.ADMIN_REPORT_MESSAGES(reportId), {signal});
  },

  postAdminReportMessage: (reportId: string, content: string) => {
    return apiRequest<ReportMessage>(ApiEndpoints.ADMIN_REPORT_MESSAGES(reportId), {method: 'POST', body: {content}});
  },

  // what the reporter wrote, or one of the conversation's messages with `messageId`
  translateAdminReport: (reportId: string, messageId?: string) => {
    const endpoint = (messageId) ? ApiEndpoints.ADMIN_REPORT_MESSAGE_TRANSLATE(reportId, messageId) : ApiEndpoints.ADMIN_REPORT_TRANSLATE(reportId);
    return apiRequest<ReportTranslation>(endpoint, {method: 'POST'});
  },

  fetchAdminCreditTransactions: (params: {
    userId?: string,
    serverId?: string,
    type?: number | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminCreditTransactionsPage>(ApiEndpoints.ADMIN_CREDIT_TRANSACTIONS, {
      signal,
      query: {
        user_id: params.userId || undefined,
        community_id: params.serverId || undefined,
        type: params.type ?? undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  // takes a NotSoCredits refill back after a chargeback, from the buyer first and then the servers they gave to
  revokeAdminEntitlementCredits: (entitlementId: string) => {
    return apiRequest<CreditRevokeResult>(ApiEndpoints.ADMIN_ENTITLEMENT_CREDITS_REVOKE(entitlementId), {method: 'POST'});
  },

  // gives a user refill credits for free, a negative amount takes some away (up to what they have left)
  // `requestId` the same for every try of one grant: the api answers a repeat with the first one's result
  grantAdminUserCredits: (userId: string, amount: number, requestId?: string) => {
    return apiRequest<CreditGrantResult>(ApiEndpoints.ADMIN_USER_CREDITS_GRANT(userId), {method: 'POST', body: {amount, request_id: requestId}});
  },

  // takes back one staff grant, once: a second time is a 409 (`CREDIT_GRANT_ALREADY_REVERSED`)
  reverseAdminCreditGrant: (transactionId: string) => {
    return apiRequest<CreditGrantReverseResult>(ApiEndpoints.ADMIN_CREDIT_TRANSACTION_REVERSE(transactionId), {method: 'POST'});
  },

  fetchAdminEntitlements: (params: {
    userId?: string,
    provider?: string | null,
    premiumType?: number | null,
    active?: boolean | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminEntitlementsPage>(ApiEndpoints.ADMIN_ENTITLEMENTS, {
      signal,
      query: {
        user_id: params.userId || undefined,
        provider: params.provider || undefined,
        premium_type: params.premiumType ?? undefined,
        active: params.active ?? undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  fetchAdminFileStats: (expiringDays: number, signal?: AbortSignal) => {
    return apiRequest<AdminFileStats>(ApiEndpoints.ADMIN_STATS('files'), {signal, query: {expiring_days: expiringDays}});
  },

  // every other stats area takes a window of days
  fetchAdminStats: <T>(area: Exclude<AdminStatsArea, 'files'>, days: number, signal?: AbortSignal) => {
    return apiRequest<T>(ApiEndpoints.ADMIN_STATS(area), {signal, query: {days}});
  },

  fetchAdminVoices: (params: {
    query?: string,
    userId?: string,
    serverId?: string,
    owner?: 'user' | 'server' | null,
    platformType?: number | null,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminVoicesPage>(ApiEndpoints.ADMIN_VOICES, {
      signal,
      query: {
        query: params.query || undefined,
        user_id: params.userId || undefined,
        community_id: params.serverId || undefined,
        owner: params.owner || undefined,
        platform_type: params.platformType ?? undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  // any voice's stored clip, a user's or a server's
  fetchAdminVoiceClipAudio: (voiceId: string, clipId: string, signal?: AbortSignal) => {
    return apiRequest<Blob>(ApiEndpoints.ADMIN_VOICE_CLIP_AUDIO(voiceId, clipId), {signal, responseType: 'blob', timeout: 60_000});
  },

  patchAdminVoice: (voiceId: string, body: VoicePatch) => {
    return apiRequest<AdminVoice>(ApiEndpoints.ADMIN_VOICE(voiceId), {method: 'PATCH', body});
  },

  fetchAdminApplication: (applicationId: string, signal?: AbortSignal) => {
    return apiRequest<AdminApplicationDetail>(ApiEndpoints.ADMIN_APPLICATION(applicationId), {signal});
  },

  fetchAdminApplications: (params: {query?: string, userId?: string, disabled?: boolean | null, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<AdminApplicationsPage>(ApiEndpoints.ADMIN_APPLICATIONS, {
      signal,
      query: {
        query: params.query || undefined,
        user_id: params.userId || undefined,
        disabled: params.disabled ?? undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  patchAdminApplication: (applicationId: string, body: AdminApplicationPatch) => {
    return apiRequest<AdminApplication>(ApiEndpoints.ADMIN_APPLICATION(applicationId), {method: 'PATCH', body});
  },

  // revokes the old token; staff never see the new one
  resetAdminApplicationToken: (applicationId: string) => {
    return apiRequest<AdminApplication>(ApiEndpoints.ADMIN_APPLICATION_TOKEN_RESET(applicationId), {method: 'POST'});
  },

  deleteAdminApplication: (applicationId: string) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_APPLICATION(applicationId), {method: 'DELETE'});
  },

  fetchAdminApplicationAccess: (params: {query?: string, offset?: number, limit?: number}, signal?: AbortSignal) => {
    return apiRequest<ApplicationAccessPage>(ApiEndpoints.ADMIN_APPLICATION_ACCESS, {
      signal,
      query: {
        query: params.query || undefined,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  grantAdminApplicationAccess: (userId: string) => {
    return apiRequest<ApplicationAccessItem>(ApiEndpoints.ADMIN_APPLICATION_ACCESS_USER(userId), {method: 'PUT'});
  },

  // their applications stop working until it's given back, they aren't disabled
  revokeAdminApplicationAccess: (userId: string) => {
    return apiRequest<ApplicationAccessItem>(ApiEndpoints.ADMIN_APPLICATION_ACCESS_USER(userId), {method: 'DELETE'});
  },

  // owners only, the music nodes (a handful)
  fetchAdminVoiceNodes: (signal?: AbortSignal) => {
    return apiRequest<{nodes: Array<VoiceNode>}>(ApiEndpoints.ADMIN_VOICE_NODES, {signal});
  },

  // every node's live counts, asked for at once by the api
  fetchAdminVoiceNodesStats: (signal?: AbortSignal) => {
    return apiRequest<{nodes: Array<VoiceNodeStatsItem>}>(ApiEndpoints.ADMIN_VOICE_NODES_STATS, {signal});
  },

  // comes back with its password (a random one without `password`)
  createAdminVoiceNode: (body: VoiceNodeCreate) => {
    return apiRequest<VoiceNodeWithPassword>(ApiEndpoints.ADMIN_VOICE_NODES, {method: 'POST', body});
  },

  editAdminVoiceNode: (nodeId: string, body: VoiceNodeEdit) => {
    return apiRequest<VoiceNode>(ApiEndpoints.ADMIN_VOICE_NODE(nodeId), {method: 'PATCH', body});
  },

  revealAdminVoiceNode: (nodeId: string) => {
    return apiRequest<VoiceNodeWithPassword>(ApiEndpoints.ADMIN_VOICE_NODE_REVEAL(nodeId), {method: 'POST'});
  },

  resetAdminVoiceNodePassword: (nodeId: string) => {
    return apiRequest<VoiceNodeWithPassword>(ApiEndpoints.ADMIN_VOICE_NODE_PASSWORD_RESET(nodeId), {method: 'POST'});
  },

  testAdminVoiceNode: (nodeId: string) => {
    return apiRequest<VoiceNodeTest>(ApiEndpoints.ADMIN_VOICE_NODE_TEST(nodeId), {method: 'POST'});
  },

  deleteAdminVoiceNode: (nodeId: string) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_VOICE_NODE(nodeId), {method: 'DELETE'});
  },

  // owners only, every identity at once (a hundred or so), with each service's pool and the proxies
  fetchAdminIdentities: (signal?: AbortSignal) => {
    return apiRequest<AdminIdentities>(ApiEndpoints.ADMIN_IDENTITIES, {signal});
  },

  createAdminIdentity: (body: AdminIdentityCreate) => {
    return apiRequest<Identity>(ApiEndpoints.ADMIN_IDENTITIES, {method: 'POST', body});
  },

  // up to 100, one that can't be added doesn't stop the rest
  createAdminIdentities: (body: AdminIdentitiesBulkCreate) => {
    return apiRequest<AdminIdentitiesBulkResult>(ApiEndpoints.ADMIN_IDENTITIES_BULK, {method: 'POST', body});
  },

  // new cookies bring a dead identity back; provider + port re-pair it with another proxy
  patchAdminIdentity: (identityId: string, body: AdminIdentityPatch) => {
    return apiRequest<Identity>(ApiEndpoints.ADMIN_IDENTITY(identityId), {method: 'PATCH', body});
  },

  deleteAdminIdentity: (identityId: string) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_IDENTITY(identityId), {method: 'DELETE'});
  },

  // with their cookies and logins, the proxies stay. ids that don't exist (anymore) come back in `missing`
  deleteAdminIdentities: (identityIds: Array<string>) => {
    return apiRequest<{deleted: Array<string>, missing: Array<string>}>(ApiEndpoints.ADMIN_IDENTITIES_DELETE, {
      method: 'POST',
      body: {identity_ids: identityIds},
    });
  },

  putAdminIdentityLogin: (identityId: string, body: IdentityLogin) => {
    return apiRequest<Identity>(ApiEndpoints.ADMIN_IDENTITY_LOGIN(identityId), {method: 'PUT', body});
  },

  deleteAdminIdentityLogin: (identityId: string) => {
    return apiRequest<Identity>(ApiEndpoints.ADMIN_IDENTITY_LOGIN(identityId), {method: 'DELETE'});
  },

  // every call is written to the identity's audit log, so it's a POST
  revealAdminIdentityLogin: (identityId: string) => {
    return apiRequest<IdentityLoginReveal>(ApiEndpoints.ADMIN_IDENTITY_LOGIN_REVEAL(identityId), {method: 'POST'});
  },

  // identities of a service without accounts (global, geopy, google) on each proxy that has none yet
  assignAdminIdentities: (service: string, proxyIds: Array<number>, status: 'active' | 'disabled' = 'active') => {
    return apiRequest<{added: Array<string>, skipped: Array<number>, missing: Array<number>}>(ApiEndpoints.ADMIN_IDENTITIES_ASSIGN, {
      method: 'POST',
      body: {service, proxy_ids: proxyIds, status},
    });
  },

  unassignAdminIdentities: (service: string, proxyIds: Array<number>) => {
    return apiRequest<{removed: Array<string>, kept: Array<string>}>(ApiEndpoints.ADMIN_IDENTITIES_UNASSIGN, {method: 'POST', body: {service, proxy_ids: proxyIds}});
  },

  // cookies for many identities at once (a pending one becomes active), a result per item
  bulkAdminIdentityCookies: (items: Array<{identity_id: string, cookies: string}>) => {
    return apiRequest<{results: Array<{identity_id: string, status?: IdentityStatus, error?: string}>}>(ApiEndpoints.ADMIN_IDENTITIES_COOKIES, {
      method: 'POST',
      body: {items},
    });
  },

  // a preview unless `apply`
  bulkAddAdminProxies: (body: AdminProxiesBulk) => {
    return apiRequest<AdminProxiesBulkResult>(ApiEndpoints.ADMIN_IDENTITY_PROXIES_BULK, {method: 'POST', body});
  },

  patchAdminProxies: (body: AdminProxiesPatch) => {
    return apiRequest<{updated: Array<number>, failed: Array<{id: number, error: string}>}>(ApiEndpoints.ADMIN_IDENTITY_PROXIES, {method: 'PATCH', body});
  },

  patchAdminProxy: (proxyId: number, body: AdminProxyPatch) => {
    return apiRequest<IdentityProxyItem>(ApiEndpoints.ADMIN_IDENTITY_PROXY(proxyId), {method: 'PATCH', body});
  },

  // only the unused ones go, the rest come back in `in_use`
  deleteAdminProxies: (proxyIds: Array<number>) => {
    return apiRequest<{deleted: Array<number>, in_use: Array<{id: number, identities: Array<string>}>}>(ApiEndpoints.ADMIN_IDENTITY_PROXIES_DELETE, {
      method: 'POST',
      body: {proxy_ids: proxyIds},
    });
  },

  // every call is audited, so it's a POST
  revealAdminProxy: (proxyId: number) => {
    return apiRequest<ProxyReveal>(ApiEndpoints.ADMIN_IDENTITY_PROXY_REVEAL(proxyId), {method: 'POST'});
  },

  renameAdminIdentityLabel: (labelId: number, name: string) => {
    return apiRequest<Pick<IdentityLabel, 'id' | 'name'>>(ApiEndpoints.ADMIN_IDENTITY_LABEL(labelId), {method: 'PATCH', body: {name}});
  },

  deleteAdminIdentityLabel: (labelId: number) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_IDENTITY_LABEL(labelId), {method: 'DELETE'});
  },

  resumeAdminIdentityService: (service: string) => {
    return apiRequest<void>(ApiEndpoints.ADMIN_IDENTITY_SERVICE_RESUME(service), {method: 'POST'});
  },

  syncAdminIdentities: () => {
    return apiRequest<{flushed: number, identities: number, removed: number}>(ApiEndpoints.ADMIN_IDENTITIES_SYNC, {method: 'POST'});
  },

  fetchAdminGuilds: (params: {
    query?: string,
    inBot?: boolean | null,
    blocked?: boolean | null,
    // hours, only servers whose last content flag is that recent
    flaggedWithin?: number | null,
    sortBy?: AdminGuildsSortBy,
    offset?: number,
    limit?: number,
  }, signal?: AbortSignal) => {
    return apiRequest<AdminGuildsPage>(ApiEndpoints.ADMIN_GUILDS, {
      signal,
      query: {
        query: params.query || undefined,
        in_bot: params.inBot ?? undefined,
        blocked: params.blocked ?? undefined,
        flagged_within: params.flaggedWithin ?? undefined,
        sort_by: params.sortBy,
        offset: params.offset || undefined,
        limit: params.limit,
      },
    });
  },

  fetchAdminGuild: (guildId: string, signal?: AbortSignal) => {
    return apiRequest<AdminGuild>(ApiEndpoints.ADMIN_GUILD(guildId), {signal});
  },

  patchAdminGuild: (guildId: string, body: AdminGuildPatch) => {
    return apiRequest<AdminGuild>(ApiEndpoints.ADMIN_GUILD(guildId), {method: 'PATCH', body});
  },
};
