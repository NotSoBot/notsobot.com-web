import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';

import markSvg from '@/assets/logos/NotSoMark.svg?raw';
import { useI18n } from '@/i18n';
import { prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

import { HANDOFF_MS, SLOW_LAUNCH_MS, STAGE_KEYS, STAGE_TEXT_DELAY_MS, type LoadingStage } from './loadingStage';


// The Activity's one loading frame, from the first byte to the first screen: the NotSoBot mark in the same spot the
// inline splash in activity.html paints (both use its `.nsb-*` rules, the mark at `--nsb-mark-y`, so React taking over
// moves nothing), the words under it. A failed launch is the same frame: the message in the words' place. Every slot
// below the mark has its own reserved height, so words appearing or changing never move the mark or the button
// (AGENTS.md: the controls hold still). Windows under 200px wide or 260px tall show the mark only (activity.html)


// when the frame first drew, ms since the page started (`performance.now()`): the launch's `splash_ms`, the bundle's time
let firstMountAt: number | null = null;

export function loadingMountedAt(): number | null {
  return firstMountAt;
}

export interface LoadingFailure {
  message: string,
  // the step and the api's or the sdk's error, small under the message
  detail?: string,
  onRetry?: () => void,
  retryLabel?: string,
}

export interface ActivityLoadingProps {
  stage: LoadingStage,
  // Discord's consent screen is next (the sign-in fallback): says so
  consent?: boolean,
  failure?: LoadingFailure,
  // inside a parent (the games half's frame) instead of the window's safe area
  inFrame?: boolean,
  // fading out over the first screen, the mark only
  leaving?: boolean,
  // dev mocks: the words and the slow note as given, no timers
  frozen?: {slow: boolean},
  // under the failure (the owners' startup log)
  below?: ReactNode,
}

export function ActivityLoading({ stage, consent = false, failure, inFrame = false, leaving = false, frozen, below }: ActivityLoadingProps) {
  const { t } = useI18n();
  const [ textShown, setTextShown ] = useState(Boolean(frozen) || Boolean(failure));
  const [ slow, setSlow ] = useState(Boolean(frozen?.slow));
  useLayoutEffect(() => {
    if (firstMountAt === null) {
      firstMountAt = performance.now();
    }
    // React's frame is up: the splash behind it (activity.html) is hidden by CSS the moment `#root` has a child
  }, []);
  useEffect(() => {
    if (frozen || failure) {
      return;
    }
    const text = window.setTimeout(() => setTextShown(true), STAGE_TEXT_DELAY_MS);
    const late = window.setTimeout(() => setSlow(true), SLOW_LAUNCH_MS);
    return () => {
      window.clearTimeout(text);
      window.clearTimeout(late);
    };
  }, [frozen, failure]);

  const words = (failure) ? failure.message : t(STAGE_KEYS[stage]);
  // the consent note until the slow one has something to say, the failure's detail in a failed frame
  const note = (failure) ? null : (slow) ? t('editor.activity.slow_note') : (consent) ? t('editor.activity.consent_note') : null;
  const showWords = !leaving && textShown;
  const busy = !failure && !leaving;
  return (
    <div
      className={cn('nsb-load', inFrame && 'nsb-load--frame', leaving && 'nsb-load--leaving')}
      data-loading-stage={(failure) ? 'failed' : stage}
      data-has-retry={(failure?.onRetry) ? '' : undefined}
      role={(failure) ? 'alert' : 'status'}
      aria-label={t('editor.activity.loading')}
    >
      <div className='nsb-mark' dangerouslySetInnerHTML={{__html: markSvg}}/>
      {(leaving) ? null : (
        <div className='nsb-load-slots'>
          <div className='nsb-load-bar' data-on={(busy && textShown) ? '' : undefined}><i/></div>
          {/* the words: 2 lines, the longest of en/es/pt */}
          <p className={cn('nsb-load-words h-12 text-base leading-6 text-balance', (failure) ? 'font-medium text-fg' : 'text-muted', 'transition-opacity duration-200', (showWords) ? 'opacity-100' : 'opacity-0')} aria-live='polite'>
            {(showWords || failure) ? words : null}
          </p>
          {/* the consent heads-up, the slow note or the failure's detail: 3 lines */}
          <p className={cn('nsb-load-note h-[3.75rem] text-sm leading-5 text-subtle text-balance', 'transition-opacity duration-200', ((note && textShown) || failure?.detail) ? 'opacity-100' : 'opacity-0')}>
            {(failure) ? (
              (failure.detail) ? <span className='line-clamp-3 font-mono text-xs leading-4 break-words' title={failure.detail}>{failure.detail}</span> : null
            ) : note}
          </p>
          <div className='nsb-load-retry flex h-11 items-start justify-center'>
            {(failure?.onRetry) ? (
              <button type='button' className='btn btn-secondary' onClick={failure.onRetry}>{failure.retryLabel}</button>
            ) : null}
          </div>
        </div>
      )}
      {(below) ? <div className='nsb-load-below'>{below}</div> : null}
    </div>
  );
}


export type Handoff = 'loading' | 'leaving' | 'gone';

// Whether the loading frame is still up, fading out (HANDOFF_MS, over the screen that took its place) or gone. No fade
// with Less motion or the system's reduce motion
export function useLoadingHandoff(loading: boolean): Handoff {
  const [ leaving, setLeaving ] = useState(false);
  const [ wasLoading, setWasLoading ] = useState(loading);
  if (wasLoading !== loading) {
    setWasLoading(loading);
    setLeaving(wasLoading && !loading && !prefersReducedMotion());
  }
  useEffect(() => {
    if (!leaving) {
      return;
    }
    const timer = window.setTimeout(() => setLeaving(false), HANDOFF_MS + 20);
    return () => window.clearTimeout(timer);
  }, [leaving]);
  return (loading) ? 'loading' : (leaving) ? 'leaving' : 'gone';
}
