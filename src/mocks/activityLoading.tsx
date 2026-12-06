import { useEffect, useState } from 'react';

import { ActivityLoading, useLoadingHandoff, type ActivityLoadingProps } from '@/activity/ActivityLoading';
import type { LoadingStage } from '@/activity/loadingStage';
import { useI18n } from '@/i18n';

import { ActivityChoiceMockApp } from './activityChoice';


// Dev mocks only: `/activity?mockLoading=connecting|signing|consent|opening|slow|failed|handoff` is the Activity's
// loading frame held on one state (or `handoff`, which walks connecting -> signing_in -> opening -> ModeChoice so the
// splash -> React -> first-screen hand-off can be verified visually, optionally with `&splashHold=1200`).
export const MOCK_LOADING_STATES = ['connecting', 'signing', 'consent', 'opening', 'slow', 'failed', 'handoff'] as const;
export type MockLoadingState = typeof MOCK_LOADING_STATES[number];

export function mockLoadingState(value: string | null): MockLoadingState {
  return (MOCK_LOADING_STATES as ReadonlyArray<string>).includes(value ?? '') ? value as MockLoadingState : 'connecting';
}

function MockLoadingHandoff() {
  const [ stage, setStage ] = useState<LoadingStage>('connecting');
  const [ loading, setLoading ] = useState(true);
  const handoff = useLoadingHandoff(loading);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage('signing_in'), 650);
    const t2 = window.setTimeout(() => setStage('opening'), 1150);
    const t3 = window.setTimeout(() => setLoading(false), 1600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (handoff === 'loading') {
    return <ActivityLoading stage={stage}/>;
  }
  return (
    <div className='contents'>
      <ActivityChoiceMockApp/>
      {(handoff === 'leaving') ? <ActivityLoading stage='opening' leaving/> : null}
    </div>
  );
}

export function ActivityLoadingMockApp({ state }: {state: MockLoadingState}) {
  const { t } = useI18n();
  if (state === 'handoff') {
    return <MockLoadingHandoff/>;
  }
  const props: Record<Exclude<MockLoadingState, 'handoff'>, ActivityLoadingProps> = {
    connecting: {stage: 'connecting', frozen: {slow: false}},
    signing: {stage: 'signing_in', frozen: {slow: false}},
    consent: {stage: 'signing_in', consent: true, frozen: {slow: false}},
    opening: {stage: 'opening', frozen: {slow: false}},
    slow: {stage: 'connecting', frozen: {slow: true}},
    failed: {
      stage: 'opening',
      failure: {
        message: t('editor.activity.failed'),
        detail: 'context: 500 (40001) Something broke on our side',
        retryLabel: t('common.try_again'),
        onRetry: () => window.location.reload(),
      },
    },
  };
  return <ActivityLoading {...props[state]}/>;
}
