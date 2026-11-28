// Which of a paged list's four screens shows: the skeleton (first load, or stepping back from a page a delete left
// empty), the error (only when nothing is there to show: a failed refetch keeps the rows), the empty state, or the rows.
// The value goes on the list's wrapper as `data-state`. Used by the files, reports and tags pages and the saved fonts.
export type ListView = 'loading' | 'error' | 'empty' | 'ready';

export function listView({ pending, steppingBack = false, failed, count }: {
  pending: boolean,
  steppingBack?: boolean,
  failed: boolean,
  // the rows there are to show
  count: number,
}): ListView {
  if (pending || steppingBack) {
    return 'loading';
  }
  if (count) {
    return 'ready';
  }
  return (failed) ? 'error' : 'empty';
}
