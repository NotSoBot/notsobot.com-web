import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '@/test/renderHook';

import type { EditorApi, EditorApiError, EditorHost } from '../api';
import type { EditorTemplate } from '../types';
import { PublishDialog } from './Publish';
import { CONFIRM_ATTEMPTS, CONFIRM_INTERVAL, publishLanded, publishUncertain } from './publishOutcome';
import type { EditorTemplateHub } from './types';


// Publish when the browser gives up before the api answers: the dialog reads the template back and shows where it
// really stands (published, in review), or says it didn't go through with Retry


const hub = (patch: Partial<EditorTemplateHub> = {}): EditorTemplateHub => ({
  status: 'none', description: null, reason: null, published_at: null, preview: null, users: 0, ...patch,
});

const unlisted: EditorTemplate = {
  code: 'abc', name: 'Wobble', steps: [], catalogue_version: 1, uses: 0, created: 0,
  user: {id: '1', username: 'me', avatar_url: null}, is_owner: true, locked: false, hub: hub(),
};

const withHub = (patch: Partial<EditorTemplateHub>): EditorTemplate => ({...unlisted, hub: hub(patch)});

class FakeApiError extends Error {
  constructor(readonly apiError: EditorApiError) {
    super(apiError.message);
  }
}

function fakeHost(publish: () => Promise<EditorTemplate>, read: () => Promise<EditorTemplate>): EditorHost {
  const api: Pick<EditorApi, 'publishTemplate' | 'unpublishTemplate' | 'template'> = {
    publishTemplate: publish,
    unpublishTemplate: async () => unlisted,
    template: read,
  };
  return {
    api: api as EditorApi,
    errorOf: (error) => (error instanceof FakeApiError) ? error.apiError : null,
    premiumUrl: '/premium',
    templateUrl: (code) => code,
  };
}

const timeout = () => Promise.reject(new DOMException('The operation timed out.', 'TimeoutError'));


let root: Root | null = null;
let container: HTMLElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  vi.useRealTimers();
});

async function render(host: EditorHost, onChange: (template: EditorTemplate) => void, template = unlisted) {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  const draw = (current: EditorTemplate) => root!.render(
    <PublishDialog host={host} template={current} onChange={(next) => {
      onChange(next);
      draw(next);
    }} onClose={() => undefined}/>,
  );
  await act(async () => {
    draw(template);
  });
}

function form(): HTMLFormElement {
  const found = document.querySelector<HTMLFormElement>('form[data-state]');
  if (!found) {
    throw new Error('no publish form');
  }
  return found;
}

async function submit() {
  await act(async () => {
    form().requestSubmit();
  });
}

function submitButton(): HTMLButtonElement {
  return form().querySelector<HTMLButtonElement>('button[type="submit"]')!;
}


describe('publishUncertain', () => {
  it.each([
    ['no answer (timeout, network)', null, true],
    ['a gateway error page', {status: 504, code: null, message: '', body: null}, true],
    ['an api error with its code', {status: 500, code: 0, message: 'Internal', body: null}, false],
    ['the limit', {status: 400, code: 50065, message: '', body: {limit: 10}}, false],
    ['a check already running', {status: 409, code: 90008, message: '', body: null}, false],
  ] as Array<[string, EditorApiError | null, boolean]>)('%s → %s', (_, error, uncertain) => {
    expect(publishUncertain(error)).toBe(uncertain);
  });
});


describe('publishLanded', () => {
  it.each([
    ['unlisted to published', unlisted, withHub({status: 'published'}), '', true],
    ['unlisted to in review', unlisted, withHub({status: 'review'}), '', true],
    ['unlisted to rejected', unlisted, withHub({status: 'rejected', reason: 'no'}), '', true],
    ['still unlisted', unlisted, unlisted, 'hi', false],
    ['published, its new description saved', withHub({status: 'published', description: 'old'}), withHub({status: 'published', description: 'new'}), 'new', true],
    ['published, description still the old one', withHub({status: 'published', description: 'old'}), withHub({status: 'published', description: 'old'}), 'new', false],
    [
      'published, the same description checked again (a new sample)',
      withHub({status: 'published', description: 'a', preview: {url: 'u1', mimetype: 'image/png', width: 1, height: 1, file_id: '1'}}),
      withHub({status: 'published', description: 'a', preview: {url: 'u2', mimetype: 'image/png', width: 1, height: 1, file_id: '2'}}),
      'a',
      true,
    ],
  ] as Array<[string, EditorTemplate, EditorTemplate, string, boolean]>)('%s', (_, before, after, description, landed) => {
    expect(publishLanded(before, after, description)).toBe(landed);
  });
});


describe('the publish dialog', () => {
  it('shows "in review" when the publish timed out but the api had put it in review', async () => {
    const onChange = vi.fn();
    const read = vi.fn(async () => withHub({status: 'review', description: 'hi'}));
    await render(fakeHost(timeout, read), onChange);
    await submit();
    expect(read).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledExactlyOnceWith(withHub({status: 'review', description: 'hi'}));
    expect(form().getAttribute('data-state')).toBe('idle');
    expect(form().getAttribute('data-hub-status')).toBe('review');
    expect(document.querySelector('[role="alert"], .text-danger-text p')).toBeNull();
  });

  it('keeps reading while the check is still running, then shows it published', async () => {
    vi.useFakeTimers();
    const onChange = vi.fn();
    const answers = [unlisted, unlisted, withHub({status: 'published'})];
    const read = vi.fn(async () => answers.shift()!);
    await render(fakeHost(timeout, read), onChange);
    await submit();
    expect(form().getAttribute('data-state')).toBe('confirming');
    expect(onChange).not.toHaveBeenCalled();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(CONFIRM_INTERVAL * 2);
    });
    expect(read).toHaveBeenCalledTimes(3);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(withHub({status: 'published'}));
    expect(form().getAttribute('data-state')).toBe('idle');
    expect(form().getAttribute('data-hub-status')).toBe('published');
  });

  it('says it failed, with Retry, when the template never changed', async () => {
    vi.useFakeTimers();
    const read = vi.fn(async () => unlisted);
    const publish = vi.fn<() => Promise<EditorTemplate>>(timeout);
    await render(fakeHost(publish, read), vi.fn());
    await submit();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(CONFIRM_INTERVAL * CONFIRM_ATTEMPTS);
    });
    expect(read).toHaveBeenCalledTimes(CONFIRM_ATTEMPTS);
    expect(form().getAttribute('data-state')).toBe('error');
    expect(submitButton().textContent).toContain('Retry');
    expect(submitButton().disabled).toBe(false);

    publish.mockResolvedValueOnce(withHub({status: 'published'}));
    await submit();
    expect(publish).toHaveBeenCalledTimes(2);
    expect(form().getAttribute('data-hub-status')).toBe('published');
    expect(form().getAttribute('data-state')).toBe('idle');
  });

  it('shows the api\'s own error without reading the template back', async () => {
    const read = vi.fn(async () => unlisted);
    const refused = () => Promise.reject(new FakeApiError({status: 409, code: 90008, message: 'This template is being checked already, wait for it', body: null}));
    await render(fakeHost(refused, read), vi.fn());
    await submit();
    expect(read).not.toHaveBeenCalled();
    expect(form().getAttribute('data-state')).toBe('error');
    expect(form().textContent).toContain('being checked already');
    expect(submitButton().textContent).not.toContain('Retry');
  });
});
