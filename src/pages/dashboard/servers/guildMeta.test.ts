import { describe, expect, it } from 'vitest';

import { ApiErrorCodes, ApiRequestError } from '@/lib/api';

import { dashboardServerPath, SERVER_TAB_GROUPS, sortedTabs, switchTargetTab, tabAvailable, tabFromPathname, type ServerTab } from './guildMeta';
import { mergedCommunityRedirectPath } from './ServerPage';


describe('community tabs', () => {
  it('reads the page a url under a community is on', () => {
    expect(tabFromPathname('/dashboard/communities/1', '1')).toBe('home');
    expect(tabFromPathname('/dashboard/communities/1/', '1')).toBe('home');
    expect(tabFromPathname('/dashboard/communities/1/settings', '1')).toBe('settings');
    expect(tabFromPathname('/dashboard/communities/1/discord/music', '1')).toBe('music');
    expect(tabFromPathname('/dashboard/communities/1/platforms', '1')).toBe('platforms');
    // older urls of pages that moved
    expect(tabFromPathname('/dashboard/communities/1/music', '1')).toBe('music');
    expect(tabFromPathname('/dashboard/communities/1/ai', '1')).toBe('notsoai');
    expect(tabFromPathname('/dashboard/communities/1/discord/loggers', '1')).toBe('settings');
    // not under this community
    expect(tabFromPathname('/dashboard/communities/2/settings', '1')).toBe('home');
  });

  it('round-trips every page through its path', () => {
    for (const group of SERVER_TAB_GROUPS) {
      for (const tab of group.tabs) {
        expect(tabFromPathname(dashboardServerPath('42', tab.id), '42')).toBe(tab.id);
      }
    }
  });

  it('keeps a platform’s own pages to the communities that live on it', () => {
    const discord = SERVER_TAB_GROUPS.find((group) => group.id === 'discord');
    expect(discord && 'platform' in discord && discord.platform).toBe('discord');
    for (const tab of ['music', 'reports', 'rules', 'warnings'] satisfies Array<ServerTab>) {
      expect(tabAvailable(tab, ['discord'])).toBe(true);
      expect(tabAvailable(tab, ['discord', 'telegram'])).toBe(true);
      expect(tabAvailable(tab, ['telegram'])).toBe(false);
    }
    for (const tab of ['home', 'tags', 'settings', 'platforms', 'credits'] satisfies Array<ServerTab>) {
      expect(tabAvailable(tab, ['telegram'])).toBe(true);
    }
  });

  it('takes the page you’re on to another community when it has it, its Home when not', () => {
    expect(switchTargetTab('settings', ['telegram'])).toBe('settings');
    expect(switchTargetTab('music', ['discord'])).toBe('music');
    expect(switchTargetTab('music', ['telegram'])).toBe('home');
    expect(switchTargetTab('warnings', ['discord', 'telegram'])).toBe('warnings');
  });

  it('sorts Home first and the beta page last, the rest by label', () => {
    const labels: Partial<Record<ServerTab, string>> = {campaigns: 'Aaa', fonts: 'Fonts', home: 'Zzz', tags: 'Tags', voices: 'Voices'};
    const tabs = (['voices', 'campaigns', 'tags', 'home', 'fonts'] satisfies Array<ServerTab>).map((id) => ({id}));
    expect(sortedTabs(tabs, (id) => labels[id] ?? id).map((tab) => tab.id)).toEqual(['home', 'fonts', 'tags', 'voices', 'campaigns']);
  });

  it('redirects absorbed community URLs on COMMUNITY_MERGED while keeping the open tab', () => {
    const merged = new ApiRequestError(404, {code: ApiErrorCodes.COMMUNITY_MERGED, message: 'Joined', status: 404, survivor_id: '1001'});
    expect(mergedCommunityRedirectPath(merged, '/dashboard/communities/2002', '2002')).toBe('/dashboard/communities/1001');
    expect(mergedCommunityRedirectPath(merged, '/dashboard/communities/2002/platforms', '2002')).toBe('/dashboard/communities/1001/platforms');
    expect(mergedCommunityRedirectPath(merged, '/dashboard/communities/2002/tags', '2002')).toBe('/dashboard/communities/1001/tags');

    const unknown = new ApiRequestError(404, {code: ApiErrorCodes.UNKNOWN_SERVER, message: 'Unknown', status: 404});
    expect(mergedCommunityRedirectPath(unknown, '/dashboard/communities/2002', '2002')).toBeNull();
  });
});
