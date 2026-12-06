import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import '@/test/renderHook';
import { loadDashboardText, loadDictionary, setActiveLanguage } from '@/i18n/translate';

import { PipView, setPipStatus, useCompactLayout, type LayoutSubscriber } from './pip';


let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeAll(async () => {
  setActiveLanguage('en', await loadDictionary('en'));
  await loadDashboardText();
});

beforeEach(() => {
  delete document.documentElement.dataset.pip;
  setPipStatus(null);
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  if (root) {
    act(() => root!.unmount());
    root = null;
  }
  container?.remove();
  container = null;
  delete document.documentElement.dataset.pip;
  setPipStatus(null);
});


function CompactHarness({ subscribe }: {subscribe: LayoutSubscriber | null}) {
  const compact = useCompactLayout(subscribe);
  return <div data-compact={String(compact)}/>;
}


describe('notsobot useCompactLayout root scroll lock', () => {
  it('sets and clears data-pip="true" on documentElement', () => {
    let emit: ((mode: number) => void) | null = null;
    const subscribe: LayoutSubscriber = (listener) => {
      emit = listener;
      listener(0);
      return () => {
        emit = null;
      };
    };

    act(() => {
      root!.render(createElement(CompactHarness, {subscribe}));
    });
    expect(document.documentElement.dataset.pip).toBeUndefined();

    act(() => emit?.(1));
    expect(document.documentElement.dataset.pip).toBe('true');

    act(() => emit?.(0));
    expect(document.documentElement.dataset.pip).toBeUndefined();
  });
});


describe('notsobot PipView', () => {
  it('renders phase-aware fallbacks for the studio half and settings', () => {
    act(() => {
      root!.render(<PipView phase={{kind: 'studio_frame', launch: {screen: 'lobbies'}}}/>);
    });
    expect(container!.querySelector('[data-pip-view][data-state="hub"]')?.textContent).toContain('Studio Editor');

    act(() => {
      root!.render(<PipView phase={{kind: 'server_settings', guildId: '1'}}/>);
    });
    expect(container!.querySelector('[data-pip-view][data-state="hub"]')?.textContent).toContain('Server settings');

    act(() => {
      root!.render(<PipView phase={{kind: 'choice'}}/>);
    });
    expect(container!.querySelector('[data-pip-view][data-state="idle"]')?.textContent).toContain('NotSoBot');
  });

  it('renders music and editor statuses cleanly', () => {
    act(() => {
      root!.render(
        <PipView
          contained
          statusOverride={{
            kind: 'music',
            view: 'queue',
            mode: 'music',
            title: 'Synthwave Radio',
            artist: 'NotSoBot',
            thumbnail: null,
            paused: false,
          }}
        />,
      );
    });
    expect(container!.querySelector('[data-pip-view][data-state="music"]')?.textContent).toContain('Synthwave Radio');
  });
});
