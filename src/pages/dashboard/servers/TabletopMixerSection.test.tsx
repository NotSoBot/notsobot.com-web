import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { AuthContext, type AuthContextValue } from '@/auth/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';
import { loadDashboardText } from '@/i18n';
import { queryKeys } from '@/lib/api/queries';
import type { GuildTabletop, UserGuild } from '@/lib/api/types';
import { createGuilds } from '@/mocks/dashboard/fixtures';

import { TabletopMixerSection } from './TabletopMixerSection';


const member = createGuilds()[2];
const guild: UserGuild = {
  ...member.summary, ...member.detail, premium_server: false,
  editable: {
    settings: false, prefixes: false, rules: false, rules_admin: false, loggers: false,
    music: false, moderation: false, reminders: false, tags: false,
  },
};
const auth: AuthContextValue = {
  status: 'anonymous', user: null, token: null, isAuthenticated: false, loggedOut: false,
  login: vi.fn(), loginWithDiscord: vi.fn(), logout: vi.fn(async () => {}), completeLogin: vi.fn(), retry: vi.fn(),
};

function renderMixer({locked = false, sfx = false, host = false, inVoice = true, library = false} = {}) {
  const client = new QueryClient();
  client.setQueryData<GuildTabletop>(queryKeys.guildTabletop(null, 'me', guild.id), {
    guild_id: guild.id, mode: 'music', channel_id: '1', in_bot_voice: inVoice,
    locked, sfx_locked: sfx, can_lock: host, can_edit: inVoice && (!locked || host),
    state: {locked, sfx_locked: sfx, host_user_id: '42', active_scene_id: null, music: null, ambience: [], master_volume: 100},
    discord_soundboard: {guild_sounds: [], default_sounds: []},
    guild_assets: [], guild_scenes: [], user_scenes: [],
    user_assets: [
      {id: '1', kind: 'music', source: 'user', name: 'Lute', url: '/lute', default_volume: 80},
      {id: '2', kind: 'sfx', source: 'user', name: 'Bell', url: '/bell', default_volume: 80},
    ],
    starter_pack: {
      assets: [],
      scenes: [{id: '1', name: 'Tavern', source: 'starter', crossfade_ms: 0, ambience: [], pinned_sfx: []}],
    },
    limits: {
      ambience_max: 2, guild_assets_max: 30, user_assets_max: 30, scenes_max: 3,
      scene_crossfade: false, guild_premium: false, user_premium: false,
    },
  });
  const root = document.createElement('div');
  root.innerHTML = renderToStaticMarkup(
    <QueryClientProvider client={client}>
      <AuthContext.Provider value={auth}>
        <MemoryRouter>
          <ToastProvider><TabletopMixerSection guild={guild} view={library ? 'library' : 'tabletop'}/></ToastProvider>
        </MemoryRouter>
      </AuthContext.Provider>
    </QueryClientProvider>,
  );
  client.clear();
  return root;
}

describe('Tabletop host locks', () => {
  beforeAll(loadDashboardText);

  it('explains the mix lock outside the collapsed scene picker and leaves effects playable', () => {
    const root = renderMixer({locked: true});
    const notice = root.querySelector('[data-tabletop-deck] > [role="status"]');
    expect(notice?.textContent).toContain('The host locked scenes, music, and ambience.');
    expect(notice?.textContent).toContain('still play sound effects');
    expect(root.querySelector('summary')?.textContent).toContain('View scenes');
    expect(root.textContent).not.toContain('Choose a scene to play');
    expect(root.querySelector<HTMLButtonElement>('button[title="Tavern"]')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('button[aria-label="Play Bell in voice"]')?.disabled).toBe(false);
  });

  it.each([
    {locked: false, sfx: true, host: false, canSwitch: true, canPlay: false},
    {locked: true, sfx: true, host: false, canSwitch: false, canPlay: false},
    {locked: true, sfx: true, host: true, canSwitch: true, canPlay: true},
  ])('respects separate locks and host access ($locked, $sfx, $host)', (options) => {
    const root = renderMixer(options);
    expect(root.querySelector('[data-tabletop-deck] > [role="status"]') !== null).toBe(!options.host);
    expect(root.querySelector<HTMLButtonElement>('button[title="Tavern"]')?.disabled).toBe(!options.canSwitch);
    expect(root.querySelector<HTMLButtonElement>('button[aria-label="Play Bell in voice"]')?.disabled).toBe(!options.canPlay);
    expect(root.querySelector<HTMLButtonElement>('button[aria-label="Preview Bell just for me"]')?.disabled).toBe(false);
  });

  it('does not attribute a missing voice connection to the host', () => {
    const root = renderMixer({inVoice: false});
    expect(root.querySelector('[data-tabletop-deck] > [role="status"]')).toBeNull();
    expect(root.querySelector('details')?.textContent).toContain('Join the bot’s voice channel first.');
  });

  it('also prevents loading music from the library while allowing previews and effects', () => {
    const root = renderMixer({locked: true, library: true});
    const buttons = Array.from(root.querySelectorAll('button'));
    expect(buttons.find((b) => b.textContent === 'Load')?.disabled).toBe(true);
    expect(buttons.find((b) => b.textContent === 'Trigger')?.disabled).toBe(false);
    expect(root.querySelector<HTMLButtonElement>('button[aria-label="Preview Lute"]')?.disabled).toBe(false);
  });
});
