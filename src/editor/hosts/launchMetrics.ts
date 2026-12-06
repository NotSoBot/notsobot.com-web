import type { EditorRequest } from '../api';
import type { Step } from './activityPhase';


// How long each step of the Activity's launch took, and the one summary of it sent to the api (`POST
// /activity/launch-metrics`, for the p50/p95 per platform and the consent fallback's rate). Its own file so it's tested
// without the SDK (./activity.tsx drives it)

export type LaunchOs = 'ios' | 'android' | 'windows' | 'mac' | 'linux' | 'other';

export interface LaunchMetricsBody {
  outcome: 'ok' | 'failed',
  // how they signed in: Discord's proxy headers, or the consent screen's fallback. null: it never got that far
  path: 'signin' | 'authorize' | null,
  failed_step: Step | null,
  failure: string | null,
  platform: 'desktop' | 'mobile' | null,
  os: LaunchOs,
  surface: string | null,
  steps_ms: Partial<Record<Step, number>>,
  total_ms: number,
  splash_ms: number | null,
  restored: boolean,
  shell_version: number,
}

const MAX_MS = 600 * 1000;
const MAX_FAILURE = 64;
const MAX_SURFACE = 32;

// whole milliseconds, 0..MAX_MS (NaN and negatives are 0)
export function clampMs(value: number): number {
  return (Number.isFinite(value)) ? Math.min(MAX_MS, Math.max(0, Math.round(value))) : 0;
}

export function osOfUserAgent(userAgent: string): LaunchOs {
  // (an iPad asks for the desktop site as a Mac: its touch points are what give it away, `iPadOS` below)
  if (/iPhone|iPad|iPod/i.test(userAgent)) {
    return 'ios';
  }
  if (/Android/i.test(userAgent)) {
    return 'android';
  }
  if (/Windows/i.test(userAgent)) {
    return 'windows';
  }
  if (/Macintosh|Mac OS X/i.test(userAgent)) {
    return 'mac';
  }
  if (/Linux|X11|CrOS/i.test(userAgent)) {
    return 'linux';
  }
  return 'other';
}

export function launchOs(): LaunchOs {
  const os = osOfUserAgent((typeof navigator === 'undefined') ? '' : navigator.userAgent);
  // iPadOS reports a Mac
  return (os === 'mac' && typeof navigator !== 'undefined' && 1 < navigator.maxTouchPoints) ? 'ios' : os;
}


// When each step began and ended, in `performance.now()` (the page starts at 0). A step ends when the next one starts or
// the launch does; one that's entered again adds up
export class LaunchRecorder {
  private current: Step = 'sdk';
  private startedAt = 0;
  private done = false;
  private readonly visited = new Set<Step>(['sdk']);
  readonly steps: Partial<Record<Step, number>> = {};
  // set once, at the first screen or the failure
  totalMs: number | null = null;
  failedStep: Step | null = null;

  // `onStep`: every finished step with its duration (the owners' log)
  constructor(private readonly onStep: (step: Step, ms: number) => void = () => undefined) {}

  get finished(): boolean {
    return this.done;
  }

  private close(at: number): void {
    const ms = clampMs(at - this.startedAt);
    this.steps[this.current] = (this.steps[this.current] ?? 0) + ms;
    this.onStep(this.current, ms);
  }

  enter(step: Step, at: number): void {
    // a Share's sign-in after the launch walks the same steps, none of it is the launch's
    if (this.done) {
      return;
    }
    this.close(at);
    this.current = step;
    this.startedAt = at;
    this.visited.add(step);
  }

  // the first screen showed (`failed`: the step the failure stopped at)
  finish(at: number, failed: boolean): void {
    if (this.done) {
      return;
    }
    this.done = true;
    this.close(at);
    this.totalMs = clampMs(at);
    this.failedStep = (failed) ? this.current : null;
  }

  // `authorize` if the consent screen was needed, otherwise `signin` once it got past it (to the context)
  get path(): 'signin' | 'authorize' | null {
    if (this.visited.has('authorize')) {
      return 'authorize';
    }
    return (this.visited.has('context')) ? 'signin' : null;
  }
}

export interface LaunchSummary {
  recorder: LaunchRecorder,
  failure: string | null,
  platform: string | null,
  os: LaunchOs,
  surface: string | null,
  splashMs: number | null,
  restored: boolean,
  shellVersion: number,
}

export function launchMetricsBody(summary: LaunchSummary): LaunchMetricsBody {
  const { recorder } = summary;
  const steps_ms: Partial<Record<Step, number>> = {};
  for (const [ step, ms ] of Object.entries(recorder.steps) as Array<[Step, number]>) {
    steps_ms[step] = clampMs(ms);
  }
  const failed = recorder.failedStep !== null || summary.failure !== null;
  return {
    outcome: (failed) ? 'failed' : 'ok',
    path: recorder.path,
    failed_step: recorder.failedStep,
    failure: (summary.failure) ? summary.failure.slice(0, MAX_FAILURE) : null,
    platform: (summary.platform === 'desktop' || summary.platform === 'mobile') ? summary.platform : null,
    os: summary.os,
    surface: (summary.surface) ? summary.surface.slice(0, MAX_SURFACE) : null,
    steps_ms,
    total_ms: recorder.totalMs ?? 0,
    splash_ms: (summary.splashMs === null) ? null : clampMs(summary.splashMs),
    restored: summary.restored,
    shell_version: summary.shellVersion,
  };
}

// One best-effort send: never waits, never throws, `keepalive` so closing the Activity right after still delivers it
export function sendLaunchMetrics(request: EditorRequest, body: LaunchMetricsBody): void {
  try {
    request<unknown>('/activity/launch-metrics', {method: 'POST', body, keepalive: true, timeout: 5 * 1000}).catch(() => undefined);
  } catch {
    // nothing to say about metrics
  }
}
