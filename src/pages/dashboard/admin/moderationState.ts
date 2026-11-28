// The staff moderation dialogs' states, as the `data-state` on their forms (docs/ui-state.md, "Dialog forms"). Pure, so
// they're tested without a browser (`moderationState.test.ts`); `import type` only.

import type { NcmecReportSummary, NcmecStatus } from '@/lib/api';


export type DialogFormState = 'idle' | 'pending' | 'error';

// a one-mutation dialog (block, warn, legal hold, edit): what it's doing
export function dialogFormState(mutation: {isPending: boolean, isError: boolean}): DialogFormState {
  return (mutation.isPending) ? 'pending' : (mutation.isError) ? 'error' : 'idle';
}


// What the NCMEC dialog knows about the api's NCMEC setup. `failed` is the status request failing: it isn't "not set
// up", the api may well be, so nothing can be sent until it's known (Retry). A refetch that fails keeps what it had
export type NcmecSetup = 'checking' | 'failed' | 'unconfigured' | 'test' | 'production';

export function ncmecSetup(status: {isError: boolean, data?: Pick<NcmecStatus, 'configured' | 'environment'> | undefined}): NcmecSetup {
  if (status.data) {
    if (!status.data.configured) {
      return 'unconfigured';
    }
    return (status.data.environment === 'production') ? 'production' : 'test';
  }
  return (status.isError) ? 'failed' : 'checking';
}

// the report can only go once the setup is known: the button says what it does by it (draft, test, real)
export function ncmecCanSubmit(setup: NcmecSetup): boolean {
  switch (setup) {
    case 'checking':
    case 'failed':
      return false;
    case 'unconfigured':
    case 'test':
    case 'production':
      return true;
    default: {
      const never: never = setup;
      return never;
    }
  }
}


// The NCMEC dialog's form: `saved` once a draft is written (nothing was sent), `sent` once the api filed it (the
// filing's own status is `data-report-status` next to it)
export type NcmecFormState = 'idle' | 'pending' | 'error' | 'saved' | 'sent';

export function ncmecFormState({ pending, error, done }: {
  pending: boolean,
  error: boolean,
  done: Pick<NcmecReportSummary, 'status'> | null,
}): NcmecFormState {
  if (pending) {
    return 'pending';
  }
  if (done) {
    return (done.status === 'draft') ? 'saved' : 'sent';
  }
  return (error) ? 'error' : 'idle';
}
