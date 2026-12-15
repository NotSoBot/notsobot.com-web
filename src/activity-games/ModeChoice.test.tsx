import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeAll, expect, it, vi } from 'vitest';

import '@/test/renderHook';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';

import { ModeChoice } from './ModeChoice';


beforeAll(async () => {
  setActiveLanguage('en', await loadDictionary('en'));
  await loadDashboardText();
});

it('shows only available game shortcuts and sends each click to the right game', () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const room = {you: '1', members: [], subscribe: () => () => {}};
  const fish = vi.fn();
  const table = vi.fn();
  const browse = vi.fn();
  const render = (fishing: boolean, tabletop: boolean) => {
    act(() => root.render(
      <ModeChoice
        room={room}
        onEdit={vi.fn()}
        onGame={browse}
        onFish={fishing ? fish : undefined}
        onRealmTable={tabletop ? table : undefined}
      />,
    ));
    expect(Boolean(host.querySelector('[data-fishing-card]'))).toBe(fishing);
    expect(Boolean(host.querySelector('[data-realm-table-card]'))).toBe(tabletop);
  };
  try {
    render(false, false);
    render(true, false);
    render(true, true);
    host.querySelector<HTMLButtonElement>('[data-realm-table-card] button')!.click();
    expect(table).toHaveBeenCalledOnce();
    expect(fish).not.toHaveBeenCalled();
    host.querySelector<HTMLButtonElement>('[data-fishing-card] button')!.click();
    expect(fish).toHaveBeenCalledOnce();
    expect(browse).not.toHaveBeenCalled();
    render(false, true);
    render(false, false);
  } finally {
    act(() => root.unmount());
  }
});
