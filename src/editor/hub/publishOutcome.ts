import type { EditorApiError } from '../api';
import type { EditorTemplate } from '../types';


// Publish runs the check on the editor queue and answers when it's done, up to 90 s. The browser giving up (its
// timeout, a dropped connection, a gateway's 502/504) says nothing about the api, which may still save a verdict. So
// before the dialog says anything, it reads the template back (`GET /editor/templates/<code>`, the owner's `hub`)
// until that shows the publish landed, or the wait below runs out


// how often and how long it reads the template back: the api holds a check up to 240 s (`CHECK_LOCK_TTL`), the
// browser gave up at 90 s, a minute more covers a check that was nearly done
export const CONFIRM_INTERVAL = 5 * 1000;
export const CONFIRM_ATTEMPTS = 13;


// whether a failed publish may have gone through anyway: no answer from the api at all (timeout, network), or a
// gateway's error page in its place (a 5xx without the api's error code). An api error with its code is its verdict
export function publishUncertain(error: EditorApiError | null): boolean {
  return error === null || (error.status >= 500 && error.code === null);
}


// whether `after` (read back) shows a publish of `description` that started from `before` landed: its status moved,
// its description became the one sent, or it has a new sample render (every passing check stores its own)
export function publishLanded(before: EditorTemplate, after: EditorTemplate, description: string): boolean {
  const was = before.hub;
  const now = after.hub;
  if (!now) {
    return false;
  }
  if ((was?.status ?? 'none') !== now.status) {
    return true;
  }
  const sent = description.trim() || null;
  if (sent !== null && now.description === sent && (was?.description ?? null) !== sent) {
    return true;
  }
  const wasPreview = was?.preview?.file_id ?? was?.preview?.url ?? null;
  const nowPreview = now.preview?.file_id ?? now.preview?.url ?? null;
  return nowPreview !== null && nowPreview !== wasPreview;
}


export type PublishConfirmation =
  // it went through: the template as it is now, with its verdict
  | {kind: 'landed', template: EditorTemplate}
  // read back fine, and still as it was: the publish didn't happen (Retry)
  | {kind: 'not_landed', template: EditorTemplate}
  // the template couldn't be read either (Retry)
  | {kind: 'unknown'};


function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      resolve();
    }, {once: true});
  });
}


// reads the template back right away, then every `CONFIRM_INTERVAL` while it's unchanged, `CONFIRM_ATTEMPTS` reads at
// most. A read that fails counts as an attempt; only when every one failed is the answer `unknown`
export async function confirmPublish(
  read: () => Promise<EditorTemplate>,
  before: EditorTemplate,
  description: string,
  signal?: AbortSignal,
): Promise<PublishConfirmation> {
  let last: EditorTemplate | null = null;
  for (let attempt = 0; attempt < CONFIRM_ATTEMPTS; attempt++) {
    if (attempt) {
      await wait(CONFIRM_INTERVAL, signal);
    }
    if (signal?.aborted) {
      break;
    }
    try {
      const template = await read();
      if (publishLanded(before, template, description)) {
        return {kind: 'landed', template};
      }
      last = template;
    } catch {
      // the connection may still be down, the next read tries again
    }
  }
  return (last) ? {kind: 'not_landed', template: last} : {kind: 'unknown'};
}
