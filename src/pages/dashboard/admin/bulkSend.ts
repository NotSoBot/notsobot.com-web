// Sending a long list a request at a time, for the owner dialogs that add or update many identities at once (Add from
// logins, Upload cookies). Each request answers item by item. One that fails stops the run, leaving the rest unsent:
// what was answered before it is kept, so a retry sends only what was refused or never went.

export interface BulkRun {
  // the items this run was given
  total: number,
  // how many of them got an answer, in order: the rest weren't sent
  sent: number,
  // by item key: null when it went through, the api's reason when it was refused. Unsent ones aren't in it
  outcomes: Record<string, string | null>,
  // why the request that stopped the run failed, null when every one was answered
  failure: string | null,
}

// idle: nothing sent yet, pending: a run is going, error: a request failed (some items unsent), partial: every item
// was answered and some were refused, done: every item went through
export type BulkPhase = 'idle' | 'pending' | 'error' | 'partial' | 'done';

// `send` answers one chunk, an entry per item in its order: null when it went through, the reason when it didn't.
// `onProgress` gets the run after each answered chunk. Never throws, a failed request is the run's `failure`
export async function sendInChunks<T>({ items, size, key, send, onProgress, describeError }: {
  items: Array<T>,
  size: number,
  key: (item: T) => string,
  send: (chunk: Array<T>) => Promise<Array<string | null>>,
  onProgress?: (run: BulkRun) => void,
  describeError: (error: unknown) => string,
}): Promise<BulkRun> {
  let run: BulkRun = {total: items.length, sent: 0, outcomes: {}, failure: null};
  for (let start = 0; start < items.length; start += size) {
    const chunk = items.slice(start, start + size);
    let answers: Array<string | null>;
    try {
      answers = await send(chunk);
    } catch (error) {
      return {...run, failure: describeError(error)};
    }
    const outcomes = {...run.outcomes};
    chunk.forEach((item, index) => {
      // an answer missing from the response isn't counted as going through
      outcomes[key(item)] = (index < answers.length) ? answers[index] : 'No answer for it';
    });
    run = {...run, sent: start + chunk.length, outcomes};
    onProgress?.(run);
  }
  return run;
}

// a retry's run on top of the one before it: the earlier answers stay unless the retry answered them again
export function mergeRuns(previous: BulkRun | null, next: BulkRun): BulkRun {
  return {...next, outcomes: {...previous?.outcomes, ...next.outcomes}};
}

export function bulkPhase(run: BulkRun | null, sending: boolean): BulkPhase {
  if (sending) {
    return 'pending';
  }
  if (!run) {
    return 'idle';
  }
  if (run.failure) {
    return 'error';
  }
  return (Object.values(run.outcomes).some((outcome) => outcome !== null)) ? 'partial' : 'done';
}

// of `keys`, the ones still to send: everything before a run, after one the refused and the unsent
export function keysToSend(keys: Array<string>, run: BulkRun | null): Array<string> {
  return (run) ? keys.filter((key) => run.outcomes[key] !== null) : keys;
}
