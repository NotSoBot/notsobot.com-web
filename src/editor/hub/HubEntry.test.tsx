import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';

import type { EditorApi, EditorHost } from '../api';
import type { EditorCatalogue, EditorTemplate } from '../types';
import { HubEntry } from './HubEntry';
import type { HubPage, HubTemplate } from './types';


// The Activity's hub panel over the start screen (HubEntry → HubPanel → HubBrowser) on real React in happy-dom, against
// a fake api: what a Try does when its template answers after the panel was closed


function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });
  return {promise, resolve};
}

const listed: HubTemplate = {
  code: 'abc', name: 'Wobble', user: {id: '1', username: 'someone', avatar_url: null}, effects: ['blur'], step_count: 1,
  uses: 3, created: 0, description: null, preview: null, users: 2, users_week: 1, published_at: 0, kinds: ['image'], groups: ['style'],
};

const loaded: EditorTemplate = {
  code: 'abc', name: 'Wobble', steps: [], catalogue_version: 1, uses: 3, created: 0,
  user: {id: '1', username: 'someone', avatar_url: null}, is_owner: false, locked: false,
};

function fakeHost(template: Promise<EditorTemplate>): EditorHost {
  const api: Pick<EditorApi, 'effects' | 'hub' | 'hubTemplate' | 'template'> = {
    effects: async () => ({effects: [], groups: [], limits: {max_stroke_points: 0, max_strokes: 0, max_text_length: 0}, version: 1}) satisfies EditorCatalogue,
    hub: async (): Promise<HubPage> => ({templates: [listed], next: null}),
    hubTemplate: async () => listed,
    template: () => template,
  };
  return {api: api as EditorApi, errorOf: () => null, premiumUrl: '/premium', templateUrl: (code) => code};
}


let root: Root | null = null;
let container: HTMLElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

async function render(host: EditorHost, onPick: (template: EditorTemplate) => void) {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<HubEntry host={host} picked={null} onPick={onPick} onUnpick={() => undefined}/>);
  });
}

// the entry's own button (Browse), then the panel's list settles
async function openPanel() {
  const buttons = container!.querySelectorAll('button');
  await act(async () => {
    buttons[buttons.length - 1].click();
  });
}

function tryButton(): HTMLButtonElement {
  const button = document.querySelector<HTMLButtonElement>('article[data-state] button.btn');
  if (!button) {
    throw new Error('no card on the panel');
  }
  return button;
}

function panelOpen(): boolean {
  return Boolean(document.querySelector('[role="dialog"], dialog, article[data-state]'));
}


describe('the hub panel', () => {
  it('puts a tried template on the start screen and closes', async () => {
    const answer = deferred<EditorTemplate>();
    const onPick = vi.fn();
    await render(fakeHost(answer.promise), onPick);
    await openPanel();
    await act(async () => {
      tryButton().click();
    });
    expect(document.querySelector('article[data-state]')?.getAttribute('data-state')).toBe('trying');
    await act(async () => {
      answer.resolve(loaded);
    });
    expect(onPick).toHaveBeenCalledExactlyOnceWith(loaded);
    expect(panelOpen()).toBe(false);
  });

  it('picks nothing when the template answers after the panel was closed', async () => {
    const answer = deferred<EditorTemplate>();
    const onPick = vi.fn();
    await render(fakeHost(answer.promise), onPick);
    await openPanel();
    await act(async () => {
      tryButton().click();
    });
    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
    });
    expect(panelOpen()).toBe(false);
    await act(async () => {
      answer.resolve(loaded);
    });
    expect(onPick).not.toHaveBeenCalled();
  });
});
