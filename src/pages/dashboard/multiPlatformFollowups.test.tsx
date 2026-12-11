import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';
import { AuthContext, type AuthContextValue } from '@/auth/AuthContext';
import { IdFilter, SIGNED_ID_PATTERN, UNSIGNED_ID_PATTERN } from '@/components/ui/IdFilter';
import { PlatformMarkStack } from '@/components/ui/PlatformMark';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';
import { queryKeys } from '@/lib/api/queries';
import { createCommandUses, createGuilds } from '@/mocks/dashboard/fixtures';
import { CommandCard } from '@/pages/commands/CommandCards';
import { buildEntries } from '@/pages/commands/commandMeta';
import { CommunitySwitcher } from '@/pages/dashboard/servers/CommunitySwitcher';
import { JoinSuggestion } from '@/pages/dashboard/servers/JoinSuggestion';
import { ServerHome } from '@/pages/dashboard/servers/ServerHome';


let root: Root | null = null;
let container: HTMLDivElement | null = null;

describe('Multi-platform dashboard & commands follow-ups', () => {
  beforeAll(async () => {
    setActiveLanguage('en', await loadDictionary('en'));
    await loadDashboardText();
  });

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    document.body.innerHTML = '';
    vi.useRealTimers();
  });

  it('suggests an owned server with the same platform name and skips unrelated or managed servers', () => {
    const [discord, , , , telegram] = createGuilds().map((entry) => entry.summary);
    const name = 'NotSoServer';
    const group = {...telegram, platforms: [{...telegram.platforms![0], name}]};
    const server = {...discord, platforms: [{...discord.platforms![0], name: ' NOTSOSERVER '}]};
    const other = {...discord, id: 'other', name: "Cake's Emojis"};
    const render = (communities: typeof discord[]) => act(() => root!.render(<JoinSuggestion communities={communities}/>));
    render([other, {...server, owner: false, can_manage: true}, group]);
    expect(container!.querySelector('[role="status"]')).toBeNull();
    render([other, server, group]);
    expect(container!.textContent).toContain('Is NotSoServer on Telegram the same community as  NOTSOSERVER  on Discord?');
  });

  it('opens a Telegram community when the API omits Discord collections', () => {
    const entry = createGuilds()[4];
    const guild = {...entry.summary, ...entry.detail, premium_server: false, editable: {
      settings: true, prefixes: false, rules: false, rules_admin: false, loggers: false, music: false, moderation: false, reminders: true, tags: true,
    }};
    for (const field of ['rules', 'prefixes', 'loggers']) Reflect.deleteProperty(guild, field);
    const auth: AuthContextValue = {
      status: 'anonymous', user: null, token: null, isAuthenticated: false, loggedOut: false,
      login: vi.fn(), loginWithDiscord: vi.fn(), logout: vi.fn(async () => {}), completeLogin: vi.fn(), retry: vi.fn(),
    };
    const client = new QueryClient();
    const html = renderToStaticMarkup(
      <QueryClientProvider client={client}><AuthContext.Provider value={auth}><MemoryRouter><ServerHome guild={guild}/></MemoryRouter></AuthContext.Provider></QueryClientProvider>,
    );
    expect(html).toContain('Language');
    expect(html).not.toContain('Block rules');
  });

  it('validates negative Telegram chat IDs in IdFilter when signed is enabled', () => {
    expect(UNSIGNED_ID_PATTERN.test('-1001998877665')).toBe(false);
    expect(SIGNED_ID_PATTERN.test('-1001998877665')).toBe(true);
    expect(SIGNED_ID_PATTERN.test('1200000000000000010')).toBe(true);

    vi.useFakeTimers();
    const onChange = vi.fn();
    act(() => {
      root!.render(
        <IdFilter signed label='Channel ID' placeholder='Any channel' value='' onChange={onChange}/>,
      );
    });

    const input = container!.querySelector('input')!;
    expect(input.getAttribute('inputMode')).toBe('text');
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
      setter.call(input, '-1001998877665');
      input.dispatchEvent(new Event('input', {bubbles: true}));
    });
    act(() => {
      vi.advanceTimersByTime(450);
    });
    expect(onChange).toHaveBeenCalledWith('-1001998877665');
  });

  it('places role="option" and aria-selected directly on <button> in CommunitySwitcher and closes on Tab-out and external scroll', () => {
    const fixtures = createGuilds();
    const guilds = fixtures.map((guild) => guild.summary);
    const active = {
      ...guilds[0],
      ...fixtures[0].detail,
      editable: {
        settings: true, prefixes: false, rules: false, rules_admin: false, loggers: false,
        music: false, moderation: false, reminders: false, tags: false,
      },
    };
    const client = new QueryClient({defaultOptions: {queries: {retry: false, staleTime: Infinity}}});
    client.setQueryData(queryKeys.meGuilds(null), {addable: [], complete: true, communities: guilds, guilds});
    client.setQueryData(queryKeys.meSettings(null), {dashboard_pinned_communities: [guilds[0].id]});
    const auth: AuthContextValue = {
      status: 'anonymous', user: null, token: null, isAuthenticated: false, loggedOut: false,
      login: vi.fn(), loginWithDiscord: vi.fn(), logout: vi.fn(async () => {}),
      completeLogin: vi.fn(), retry: vi.fn(),
    };

    act(() => {
      root!.render(
        <QueryClientProvider client={client}>
          <MemoryRouter initialEntries={[`/dashboard/communities/${active.id}`]}>
            <AuthContext.Provider value={auth}>
              <CommunitySwitcher guild={active}/>
            </AuthContext.Provider>
          </MemoryRouter>
        </QueryClientProvider>,
      );
    });

    const trigger = container!.querySelector('button[aria-haspopup="listbox"]') as HTMLButtonElement;
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
      bottom: 80, height: 48, left: 16, right: 272, top: 32, width: 256, x: 16, y: 32, toJSON: () => ({}),
    });

    act(() => {
      trigger.click();
    });

    const listbox = document.body.querySelector('[role="listbox"]')!;
    expect(listbox).not.toBeNull();
    expect(listbox.tagName).toBe('DIV');

    const options = Array.from(listbox.querySelectorAll('[role="option"]'));
    expect(options.length).toBe(guilds.length);
    for (const opt of options) {
      expect(opt.tagName).toBe('BUTTON');
      expect(opt.querySelector('button')).toBeNull();
    }
    const selectedOpt = listbox.querySelector('[role="option"][aria-selected="true"]')!;
    expect(selectedOpt.textContent).toContain(active.name);

    // Internal scroll inside listbox keeps popover open
    act(() => {
      listbox.dispatchEvent(new Event('scroll'));
    });
    expect(document.body.querySelector('[role="listbox"]')).not.toBeNull();

    // External scroll closes popover
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(document.body.querySelector('[role="listbox"]')).toBeNull();

    // Re-open and Tab out from the last focusable link closes popover
    act(() => {
      trigger.click();
    });
    const allLink = document.body.querySelector('a[href="/dashboard/communities"]') as HTMLAnchorElement;
    allLink.focus();
    act(() => {
      allLink.dispatchEvent(new KeyboardEvent('keydown', {key: 'Tab', bubbles: true}));
    });
    expect(document.body.querySelector('[role="listbox"]')).toBeNull();
  });

  it('renders Discord platform badges on Discord-only cards in mixed All view and un-overlaps PlatformMarkStack', () => {
    const stackHtml = renderToStaticMarkup(<PlatformMarkStack platforms={['discord', 'telegram']}/>);
    expect(stackHtml).toContain('gap-0.5');
    expect(stackHtml).not.toContain('-space-x-1.5');

    const entries = buildEntries([
      {
        id: 'music.play',
        enabled: true,
        media: [],
        preview_example: null,
        metadata: [{
          aliases: [],
          args: [],
          category: 'MUSIC',
          credits: [],
          description: 'Play music',
          dmable: false,
          enabled: true,
          examples: [],
          external_id: '1',
          name: 'music play',
          platform: 'discord',
          premium: null,
          ratelimits: [],
          type: 1,
          usage: '',
        }],
      },
    ], undefined);

    const cardHtml = renderToStaticMarkup(
      <MemoryRouter>
        <CommandCard entry={entries[0]} stats='ready' showPlatforms/>
      </MemoryRouter>,
    );
    expect(cardHtml).toContain('aria-label="Discord"');

    const uses = createCommandUses();
    expect(uses.every((u) => u.platform === 'discord' || u.platform === 'telegram')).toBe(true);
  });
});
