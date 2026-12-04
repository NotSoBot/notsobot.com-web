import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { DiceTheme } from './characters';
import { apiRequest } from './client';
import { ApiEndpoints } from './endpoints';


// Realm Table server campaigns (notsobot.api views/me_campaigns.py). Any server member sees them and can join a roster
// with one of their Character Vault heroes, the GM (creator) and up to two co-GMs run the table. Behind the Character
// Vault beta, like the vault itself

export type CampaignStatus = 'active' | 'paused' | 'archived';
export type CampaignRole = 'gm' | 'co_gm' | 'player';
export type CampaignTemplateKey = 'blank' | 'sunken_belfry' | 'emberpeak_heist' | 'ashen_wyrm';

export const CAMPAIGN_TEMPLATES: ReadonlyArray<CampaignTemplateKey> = ['blank', 'sunken_belfry', 'emberpeak_heist', 'ashen_wyrm'];

export interface CampaignSettings {
  diagonal_rule?: '5-5-5' | '5-10-5';
  hp_visibility?: 'tier' | 'exact' | 'hidden';
  allow_homebrew?: boolean;
  leveling_mode?: 'milestone' | 'xp' | 'player_free';
  party_level_cap?: number;
  initiative_mode?: 'individual' | 'side_phases';
  turn_timer_seconds?: 0 | 45 | 60 | 90;
  map_theme?: string;
  lighting_tint?: 'day' | 'dusk' | 'night' | 'torchlit';
}

export interface CampaignCharacterSummary {
  id: string;
  name: string;
  class_id: string;
  ancestry_id: string;
  level: number;
  dice_theme: DiceTheme;
  portrait_url: string | null;
}

export interface CampaignMember {
  user_id: string;
  username: string;
  avatar: string | null;
  role: CampaignRole;
  joined_at: number;
  character: CampaignCharacterSummary | null;
}

export interface Campaign {
  id: string;
  guild_id: string;
  gm_user_id: string;
  co_gm_ids: Array<string>;
  name: string;
  synopsis: string;
  status: CampaignStatus;
  template_key: CampaignTemplateKey;
  settings: CampaignSettings;
  session_count: number;
  created_at: number;
  updated_at: number;
  member_count: number;
  my_role: CampaignRole | null;
  my_character_id: string | null;
}

// one campaign opened: its roster, and the saved table for its GM and co-GMs (null for everyone else)
export interface CampaignDetail extends Campaign {
  members: Array<CampaignMember>;
  table_state: Record<string, unknown> | null;
}

export interface CampaignList {
  items: Array<Campaign>;
  active_count: number;
  active_limit: number;
  // a server admin can delete any campaign
  can_manage: boolean;
}

export const campaignKeys = {
  list: (guildId: string) => ['me', 'guilds', guildId, 'campaigns'] as const,
  detail: (guildId: string, campaignId: string) => ['me', 'guilds', guildId, 'campaigns', campaignId] as const,
};


export function useGuildCampaignsQuery(guildId: string, enabled = true) {
  return useQuery({
    queryKey: campaignKeys.list(guildId),
    queryFn: () => apiRequest<CampaignList>(ApiEndpoints.USER_ME_GUILD_CAMPAIGNS(guildId)),
    enabled,
  });
}

export function useGuildCampaignQuery(guildId: string, campaignId: string | null) {
  return useQuery({
    queryKey: campaignKeys.detail(guildId, campaignId ?? ''),
    queryFn: () => apiRequest<CampaignDetail>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN(guildId, campaignId!)),
    enabled: Boolean(campaignId),
  });
}

export type CampaignAction =
  | {kind: 'create', name: string, synopsis: string, template_key: CampaignTemplateKey, character_id: string | null}
  | {kind: 'status', campaignId: string, status: CampaignStatus}
  | {kind: 'clone', campaignId: string}
  | {kind: 'delete', campaignId: string}
  | {kind: 'join', campaignId: string, character_id: string | null}
  | {kind: 'leave', campaignId: string}
  | {kind: 'remove', campaignId: string, userId: string};

function runCampaignAction(guildId: string, action: CampaignAction): Promise<CampaignDetail | void> {
  switch (action.kind) {
    case 'create': {
      const { kind: _kind, ...body } = action;
      return apiRequest<CampaignDetail>(ApiEndpoints.USER_ME_GUILD_CAMPAIGNS(guildId), {method: 'POST', body});
    }
    case 'status': return apiRequest<CampaignDetail>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN(guildId, action.campaignId), {method: 'PATCH', body: {status: action.status}});
    case 'clone': return apiRequest<CampaignDetail>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN_CLONE(guildId, action.campaignId), {method: 'POST'});
    case 'delete': return apiRequest<void>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN(guildId, action.campaignId), {method: 'DELETE'});
    case 'join': return apiRequest<CampaignDetail>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN_JOIN(guildId, action.campaignId), {method: 'POST', body: {character_id: action.character_id}});
    case 'leave': return apiRequest<void>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN_MEMBER(guildId, action.campaignId, '@me'), {method: 'DELETE'});
    case 'remove': return apiRequest<void>(ApiEndpoints.USER_ME_GUILD_CAMPAIGN_MEMBER(guildId, action.campaignId, action.userId), {method: 'DELETE'});
  }
}

// every change to a server's campaigns: what comes back is put in the opened campaign's cache, and the list refetches
export function useGuildCampaignMutation(guildId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (action: CampaignAction) => runCampaignAction(guildId, action),
    onSuccess: (result, action) => {
      if (result) {
        qc.setQueryData(campaignKeys.detail(guildId, result.id), result);
      } else if (action.kind === 'delete') {
        qc.removeQueries({queryKey: campaignKeys.detail(guildId, action.campaignId)});
      } else if ('campaignId' in action) {
        void qc.invalidateQueries({queryKey: campaignKeys.detail(guildId, action.campaignId)});
      }
      void qc.invalidateQueries({queryKey: campaignKeys.list(guildId), exact: true});
    },
  });
}
