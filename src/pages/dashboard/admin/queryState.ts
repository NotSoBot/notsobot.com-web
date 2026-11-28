// What a list or section that shows one query is doing, the value of its `data-state`:
//   loading: nothing yet, failed: nothing to show (the request failed), stale: a refresh failed and what's shown is from
//   before it, refreshing: a refresh (or another filter's request) on the way, ready: up to date
export type QueryViewState = 'loading' | 'failed' | 'stale' | 'refreshing' | 'ready';

export function queryViewState({ isPending, hasData, isError, isFetching }: {
  isPending: boolean,
  hasData: boolean,
  isError: boolean,
  isFetching: boolean,
}): QueryViewState {
  if (isPending) {
    return 'loading';
  }
  if (!hasData) {
    return 'failed';
  }
  if (isError) {
    return 'stale';
  }
  return (isFetching) ? 'refreshing' : 'ready';
}
