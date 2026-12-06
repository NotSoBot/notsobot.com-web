// The Discord Activity's entry (activity.html): its shell (src/activity/ActivityShell.tsx: the mode choice, the settings,
// the two halves' frames), no router, no site layout. The site's fonts and styles, and its strings: the shell's are in
// the dashboard bundle, loaded before the first render
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/figtree';
import '@fontsource-variable/jetbrains-mono';
import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { fitToKeyboard } from '@/activity/keyboard';
import { ActivityApp, API_BASE, STUDIO_API_BASE } from '@/activity/ActivityShell';
import { STUDIO_HALF_PATH } from '@/activity/shell';
import { setApiBase, setStudioApiBase } from '@/config';
import { DEFAULT_LANGUAGE, languageFromLocale } from '@/i18n';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';
import { applyActivityMotion } from '@/lib/activityPrefs';


// This page inside one of the Activity's own iframes (src/activity/shell.ts `GAMES_HALF_PATH`, `STUDIO_HALF_PATH`): the
// developer portal has no URL mapping `/games` → `notsogames.com/activity` (or `/studio` → `notsostudio.com/activity`),
// so Discord's `/` mapping served notsobot.com's page there instead of the half. Started anyway it would only send
// Discord a handshake of its own, which Discord ignores from a second page, and time out (seen 2026-11-27). Says what's
// missing instead
function insideOwnShell(): boolean {
  try {
    return window.parent !== window && Boolean(window.parent.__nsbActivityShell);
  } catch {
    // a parent on another origin isn't this Activity's page
    return false;
  }
}

function showMissingHalfMapping(): void {
  const studio = window.location.pathname.startsWith(STUDIO_HALF_PATH);
  const mapping = (studio) ? '/studio → notsostudio.com/activity' : '/games → notsogames.com/activity';
  console.warn(`[editor activity] notsobot.com's page loaded as the ${(studio) ? 'studio' : 'games'} half: the URL mapping ${mapping} is missing`);
  const root = document.getElementById('root');
  if (!root) {
    return;
  }
  const box = document.createElement('div');
  box.className = 'flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center';
  const title = document.createElement('p');
  title.className = 'text-lg font-semibold text-white';
  title.textContent = (studio) ? 'The editor couldn’t load.' : 'The games couldn’t load.';
  const detail = document.createElement('p');
  detail.className = 'max-w-md font-mono text-xs text-subtle';
  detail.textContent = `This Activity’s URL mapping ${mapping} is missing (Discord Developer Portal → Activities → URL Mappings).`;
  box.append(title, detail);
  root.replaceChildren(box);
}


async function start(): Promise<void> {
  if (insideOwnShell()) {
    showMissingHalfMapping();
    return;
  }
  // the site's api client (the Server and Your settings' dashboard pages) through Discord's proxy, like the Activity's own
  // requests, and its studio surface (their files, fonts and jobs) through the `/studio-api` mapping
  setApiBase(API_BASE);
  setStudioApiBase(STUDIO_API_BASE);
  // the Activity settings' Less motion, before anything animates
  applyActivityMotion();
  // a phone's keyboard: the page fits what's left above it
  fitToKeyboard();
  // Discord's own language (its client sets the iframe's), there's no url prefix or saved choice in here
  const params = new URLSearchParams(window.location.search);
  const langParam = (import.meta.env.DEV) ? params.get('lang') : null;
  const language = languageFromLocale(langParam ?? navigator.language) ?? DEFAULT_LANGUAGE;
  setActiveLanguage(language, await loadDictionary(language));
  await loadDashboardText();
  // dev mocks only: `/activity?mockLoading=connecting|signing|consent|opening|slow|failed|handoff` holds the loading
  // frame on a state (with optional `&splashHold=<ms>` to keep `#root` empty so the inline splash can be inspected)
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && params.has('mockLoading')) {
    const splashHoldMs = Math.min(5000, Math.max(0, Number(params.get('splashHold')) || 0));
    if (splashHoldMs > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, splashHoldMs));
    }
    const { ActivityLoadingMockApp, mockLoadingState } = await import('@/mocks/activityLoading');
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <ActivityLoadingMockApp state={mockLoadingState(params.get('mockLoading'))}/>
      </StrictMode>,
    );
    return;
  }
  // dev mocks only: `/activity?mockChoice=1` renders the Activity home choice screen without Discord
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && params.has('mockChoice')) {
    const { ActivityChoiceMockApp } = await import('@/mocks/activityChoice');
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <ActivityChoiceMockApp/>
      </StrictMode>,
    );
    return;
  }
  // dev mocks only: `/activity?mockShell=1` is the mode choice over a fake shell, Edit opening the studio half's frame
  // (src/mocks/activityShell.tsx)
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && params.has('mockShell')) {
    const { ActivityShellMockApp } = await import('@/mocks/activityShell');
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <ActivityShellMockApp/>
      </StrictMode>,
    );
    return;
  }
  // dev mocks only: `/activity?mockPip=choice|studio_frame|games_frame|server_settings|user_settings` is the shell's small
  // view (the corner window, a call's tile) on that screen with nothing of its own to say: its fallback
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && params.has('mockPip')) {
    const [ { PipView }, phases ] = await Promise.all([ import('@/activity/pip'), Promise.resolve({
      choice: {kind: 'choice'},
      studio_frame: {kind: 'studio_frame', launch: {screen: 'lobbies'}},
      games_frame: {kind: 'games_frame', launch: {screen: 'tab'}},
      server_settings: {kind: 'server_settings', guildId: '1100000000000000001'},
      user_settings: {kind: 'user_settings'},
    } as const) ]);
    const phase = phases[params.get('mockPip') as keyof typeof phases] ?? phases.choice;
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <PipView phase={phase}/>
      </StrictMode>,
    );
    return;
  }
  // dev mocks only: `/activity?mockSettings=1` is the server settings for the dashboard mocks' editable server, without
  // Discord. The mocks answer on the proxy path set above, links open in a new tab
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && new URLSearchParams(window.location.search).has('mockSettings')) {
    const viewParam = params.get('view');
    const initialMusicView = (viewParam === 'tabletop' || viewParam === 'library') ? viewParam : undefined;
    const [ { installDashboardMocks }, { ServerSettingsScreen } ] = await Promise.all([
      import('@/mocks/dashboard'),
      import('@/activity-games/server/ServerSettingsScreen'),
    ]);
    installDashboardMocks();
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <ServerSettingsScreen
          guildId='1100000000000000001'
          initialTab='music'
          initialMusicView={initialMusicView}
          siteUrl='https://notsobot.com'
          openExternal={(url) => window.open(url, '_blank', 'noopener')}
          // there's no mode choice here, Back starts it over
          onBack={() => window.location.reload()}
          renewing={false}
        />
      </StrictMode>,
    );
    return;
  }
  // dev mocks only: `/activity?mockUserSettings=1` is Your settings for the dashboard mocks' user, the same way
  if (import.meta.env.DEV && import.meta.env.VITE_DASHBOARD_MOCKS === 'true' && new URLSearchParams(window.location.search).has('mockUserSettings')) {
    const [ { installDashboardMocks }, { UserSettingsScreen } ] = await Promise.all([
      import('@/mocks/dashboard'),
      import('@/activity-games/user/UserSettingsScreen'),
    ]);
    installDashboardMocks();
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <UserSettingsScreen
          siteUrl='https://notsobot.com'
          openExternal={(url) => window.open(url, '_blank', 'noopener')}
          onBack={() => window.location.reload()}
          renewing={false}
        />
      </StrictMode>,
    );
    return;
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ActivityApp/>
    </StrictMode>,
  );
}

// a chunk or the dictionary that didn't load (a blip inside Discord's proxy) used to leave the Activity blank for good.
// Plain markup: the strings and the app are what failed to load
start().catch((error) => {
  console.warn('[editor activity] failed to start', (error instanceof Error) ? error.message : error);
  const root = document.getElementById('root');
  if (!root) {
    return;
  }
  root.textContent = '';
  const box = document.createElement('div');
  box.className = 'flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center';
  const text = document.createElement('p');
  text.className = 'text-muted';
  text.textContent = 'NotSoBot couldn’t load. Check your connection and try again.';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn-primary';
  button.textContent = 'Reload';
  button.addEventListener('click', () => window.location.reload());
  box.append(text, button);
  root.append(box);
});
