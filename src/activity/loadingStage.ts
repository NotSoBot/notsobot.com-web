import type { Step } from '@/editor/hosts/activityPhase';


// What the Activity's loading frame says while it starts (./ActivityLoading): the startup's seven steps
// (src/editor/hosts/activityPhase.ts) as the three people understand

export type LoadingStage = 'connecting' | 'signing_in' | 'opening';

const STAGE_OF_STEP: Record<Step, LoadingStage> = {
  sdk: 'connecting',
  ready: 'connecting',
  signin: 'signing_in',
  authorize: 'signing_in',
  login: 'signing_in',
  authenticate: 'signing_in',
  context: 'opening',
};

export function stageOfStep(step: Step): LoadingStage {
  return STAGE_OF_STEP[step];
}

export const STAGE_KEYS = {
  connecting: 'editor.activity.stage_connecting',
  signing_in: 'editor.activity.stage_signing_in',
  opening: 'editor.activity.stage_opening',
} as const satisfies Record<LoadingStage, string>;

// the words only come once the frame has been up this long: a launch that's quicker never flashes them
export const STAGE_TEXT_DELAY_MS = 400;
// a launch this slow says so
export const SLOW_LAUNCH_MS = 8 * 1000;
// the fade from the loading frame into the first screen
export const HANDOFF_MS = 180;
