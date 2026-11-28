// What a polled status page shows (StatusPage, VoiceStatusPage), their root's `data-state`: `loading` before the first
// answer, `failed` when there's never been one (the poll keeps asking), `stale` when the last poll failed and the
// numbers on screen are the last ones that came, `ready` otherwise
export type PollState = 'loading' | 'failed' | 'stale' | 'ready';

export function pollState({ hasData, isPending, isError }: {hasData: boolean, isPending: boolean, isError: boolean}): PollState {
  if (hasData) {
    return (isError) ? 'stale' : 'ready';
  }
  return (isPending) ? 'loading' : 'failed';
}
