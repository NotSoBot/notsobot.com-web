import { describe, expect, it, vi } from 'vitest';

import { EditorRoom } from '@/editor/room';
import { communityEndpoints } from '@/lib/api/endpoints';
import { guildIconUrl, userAvatarUrl } from '@/lib/discord';
import { discordSnowflakeTimestamp, notsoSnowflakeTimestamp } from '@/lib/utils';
import { runTagScript } from '@/lib/tagscript';
import { tokenizeTagScript } from '@/lib/tagscript/highlight';
import { dashboardServerPath } from './guildMeta';


describe('notsobot.com-web decoupling', () => {
  it('routes shared vs Discord-scoped tabs to /dashboard/communities', () => {
    expect(dashboardServerPath('123')).toBe('/dashboard/communities/123');
    expect(dashboardServerPath('123', 'home')).toBe('/dashboard/communities/123');
    expect(dashboardServerPath('123', 'tags')).toBe('/dashboard/communities/123/tags');
    expect(dashboardServerPath('123', 'settings')).toBe('/dashboard/communities/123/settings');
    expect(dashboardServerPath('123', 'music')).toBe('/dashboard/communities/123/discord/music');
    expect(dashboardServerPath('123', 'rules')).toBe('/dashboard/communities/123/discord/rules');
    expect(dashboardServerPath('123', 'warnings')).toBe('/dashboard/communities/123/discord/warnings');
    expect(dashboardServerPath('123', 'reports')).toBe('/dashboard/communities/123/discord/reports');
  });

  it('builds decoupled me and admin community endpoints', () => {
    const me = communityEndpoints('me', '123');
    expect(me.GUILD).toBe('/users/@me/communities/123');
    expect(me.TAGS).toBe('/users/@me/communities/123/tags');
    expect(me.MUSIC).toBe('/users/@me/communities/123/discord/music');
    expect(me.RULES).toBe('/users/@me/communities/123/discord/rules');

    const admin = communityEndpoints('admin', '456');
    expect(admin.GUILD).toBe('/admin/communities/456');
    expect(admin.TAGS).toBe('/admin/communities/456/tags');
    expect(admin.MUSIC).toBe('/admin/communities/456/discord/music');
    expect(admin.RULES).toBe('/admin/communities/456/discord/rules');
  });

  it('decodes NotSoBot vs Discord snowflake timestamps accurately', () => {
    const id = String(100_000_000n << 22n);
    expect(notsoSnowflakeTimestamp(id)).toBe(1_564_790_400_000 + 100_000_000);
    expect(discordSnowflakeTimestamp(id)).toBe(1_420_070_400_000 + 100_000_000);
  });

  it('isolates CDN avatar and guild icon URLs from internal IDs', () => {
    expect(userAvatarUrl({id: '900000000000000001', discriminator: '0', avatar: 'abc', avatar_url: 'https://cdn.nsb.gg/avatars/custom.webp'})).toBe('https://cdn.nsb.gg/avatars/custom.webp');
    expect(userAvatarUrl({id: '900000000000000001', discriminator: '0', discord_id: null, avatar: 'abc'})).toMatch(/^https:\/\/cdn\.discordapp\.com\/embed\/avatars\/\d+\.png$/);
    expect(userAvatarUrl({id: '900000000000000001', discriminator: '0', discord_id: '300505364032389122', avatar: 'abc'}, 64)).toBe('https://cdn.discordapp.com/avatars/300505364032389122/abc.png?size=64');

    expect(guildIconUrl({id: '900000000000000002', icon: 'xyz', icon_url: 'https://cdn.nsb.gg/icons/c.webp'})).toBe('https://cdn.nsb.gg/icons/c.webp');
    expect(guildIconUrl({id: '900000000000000002', discord_guild_id: null, icon: 'xyz'})).toBeNull();
    expect(guildIconUrl({id: '900000000000000002', discord_guild_id: '560595518129045504', icon: 'xyz'}, 64)).toBe('https://cdn.discordapp.com/icons/560595518129045504/xyz.png?size=64');
  });

  it('subscribes EditorRoom music events using community_id', () => {
    const sent: Array<Record<string, unknown>> = [];
    class MockSocket {
      static CONNECTING = 0;
      static OPEN = 1;
      static CLOSING = 2;
      static CLOSED = 3;
      readyState = MockSocket.OPEN;
      private handlers = new Map<string, Array<(event: {data?: string}) => void>>();
      constructor(_url: string) {}
      addEventListener(type: string, handler: (event: {data?: string}) => void) {
        this.handlers.set(type, [ ...(this.handlers.get(type) ?? []), handler ]);
      }
      send(raw: string) {
        sent.push(JSON.parse(raw));
      }
      close() {}
      triggerReady() {
        for (const h of this.handlers.get('message') ?? []) {
          h({data: JSON.stringify({op: 0, t: 'READY', d: {user_id: 'u1', socket_id: 's1', lobbies: [], members: []}})});
        }
      }
    }
    vi.stubGlobal('WebSocket', MockSocket);
    try {
      const room = new EditorRoom('ws://example.test/socket', 'tok');
      room.connect();
      const ws = (room as unknown as {socket: MockSocket}).socket;
      ws.triggerReady();
      sent.length = 0;
      room.setMusicGuild('777');
      expect(sent).toEqual([{op: 3, t: 'MUSIC_SUBSCRIBE', d: {community_id: '777'}}]);
      room.close();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('evaluates and highlights TagScript {platform} and {isdm}', async () => {
    const defaultResult = await runTagScript('{platform}|{isdm}');
    expect(defaultResult.text).toBe('discord|false');

    const telegramDmResult = await runTagScript('{platform}|{isdm}', {
      context: {platform: 'telegram', server: {id: '0', name: 'DM', memberCount: 2, isDm: true}},
    });
    expect(telegramDmResult.text).toBe('telegram|true');

    const tokens = tokenizeTagScript('{platform}{isdm}');
    expect(tokens.filter((token) => token.kind === 'fn-builtin').map((token) => token.text)).toEqual(['platform', 'isdm']);
  });
});
