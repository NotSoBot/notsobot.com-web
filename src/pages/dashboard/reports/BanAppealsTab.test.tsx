import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { loadDashboardText } from '@/i18n';
import { BanAppealsTab } from './BanAppealsTab';
import { BanAppealSettings } from '../servers/BanAppealSettings';


vi.mock('@/auth', () => ({useAuth: () => ({token: 'session'})}));

function render(admin = false) {
  const client = new QueryClient();
  const key = ['users', '@me', 'session'];
  const settings = [...key, 'communities', '17', 'ban-appeals'];
  client.setQueryData(settings, {channel_id: '18', limit: 3, wait_seconds: 1209600, decay_days: 60});
  client.setQueryData([...settings, 'channels'], {items: [{id: '18', name: 'staff'}]});
  client.setQueryData([...key, 'ban-appeals'], {
    items: ['ready', 'open', 'waiting', 'blocked', 'exhausted'].map((status, index) => ({
      status, guild_id: String(index), name: 'Club ' + index, attempts: 1, limit: 3, opens_at: 1893456000,
    })),
  });
  const root = document.createElement('div');
  root.innerHTML = renderToStaticMarkup(
    <QueryClientProvider client={client}>
      {admin ? <BanAppealSettings id='17' onDirtyChange={() => {}}/> : <BanAppealsTab/>}
    </QueryClientProvider>,
  );
  client.clear();
  return root;
}

describe('Discord ban appeals', () => {
  beforeAll(loadDashboardText);

  it('only eligible and open bans offer a DM, and no message editor is exposed', () => {
    const root = render();
    expect(Array.from(root.querySelectorAll('li button'), node => node.textContent)).toEqual(['Start appeal', 'Continue in DMs']);
    expect(root.textContent).toContain('No attempts left');
    expect(root.textContent).toContain('Appeals closed');
    expect(root.querySelector('textarea')).toBeNull();
    expect(root.querySelector('input')?.inputMode).toBe('numeric');
  });

  it('loads the selected channel and displays the server wait in days', () => {
    const root = render(true);
    expect(root.querySelector('select')?.value).toBe('18');
    expect(Array.from(root.querySelectorAll('input'), node => node.value)).toEqual(['3', '14', '60']);
    expect(root.querySelector('[role=switch]')?.getAttribute('aria-checked')).toBe('true');
    expect(root.querySelector<HTMLButtonElement>('button[type=submit]')?.disabled).toBe(true);
  });
});
