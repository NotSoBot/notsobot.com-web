import { describe, expect, it } from 'vitest';

import { clampMs, LaunchRecorder, launchMetricsBody, osOfUserAgent, sendLaunchMetrics, type LaunchSummary } from './launchMetrics';


function summary(recorder: LaunchRecorder, extra: Partial<LaunchSummary> = {}): LaunchSummary {
  return {recorder, failure: null, platform: 'mobile', os: 'ios', surface: 'app_launcher', splashMs: 812.4, restored: false, shellVersion: 1, ...extra};
}

describe('LaunchRecorder', () => {
  it('times each step from when it began to when the next did, the page starting at 0', () => {
    const logged: Array<[string, number]> = [];
    const recorder = new LaunchRecorder((step, ms) => logged.push([step, ms]));
    recorder.enter('ready', 900);
    recorder.enter('signin', 1400);
    recorder.enter('context', 1650);
    recorder.finish(2000, false);
    expect(recorder.steps).toEqual({sdk: 900, ready: 500, signin: 250, context: 350});
    expect(recorder.totalMs).toBe(2000);
    expect(recorder.failedStep).toBeNull();
    expect(recorder.path).toBe('signin');
    expect(logged).toEqual([[ 'sdk', 900 ], [ 'ready', 500 ], [ 'signin', 250 ], [ 'context', 350 ]]);
  });

  it('says the consent screen was needed when authorize was entered', () => {
    const recorder = new LaunchRecorder();
    recorder.enter('ready', 100);
    recorder.enter('signin', 200);
    recorder.enter('authorize', 300);
    recorder.enter('login', 5300);
    recorder.enter('authenticate', 5400);
    recorder.enter('context', 5500);
    recorder.finish(5600, false);
    expect(recorder.path).toBe('authorize');
    expect(recorder.steps.authorize).toBe(5000);
  });

  it('names the step a failure stopped at, and has no sign-in path before the context', () => {
    const recorder = new LaunchRecorder();
    recorder.enter('ready', 100);
    recorder.enter('signin', 150);
    recorder.finish(900, true);
    expect(recorder.failedStep).toBe('signin');
    expect(recorder.path).toBeNull();
    expect(recorder.steps.signin).toBe(750);
  });

  it('ignores steps and a second finish after the launch is over (a Share\'s sign-in)', () => {
    const recorder = new LaunchRecorder();
    recorder.enter('context', 100);
    recorder.finish(200, false);
    recorder.enter('authorize', 9000);
    recorder.finish(9100, true);
    expect(recorder.steps).toEqual({sdk: 100, context: 100});
    expect(recorder.totalMs).toBe(200);
    expect(recorder.failedStep).toBeNull();
  });
});

describe('launchMetricsBody', () => {
  it('is exactly the api\'s body', () => {
    const recorder = new LaunchRecorder();
    recorder.enter('ready', 300);
    recorder.enter('context', 500);
    recorder.finish(900, false);
    expect(launchMetricsBody(summary(recorder))).toEqual({
      outcome: 'ok',
      path: 'signin',
      failed_step: null,
      failure: null,
      platform: 'mobile',
      os: 'ios',
      surface: 'app_launcher',
      steps_ms: {sdk: 300, ready: 200, context: 400},
      total_ms: 900,
      splash_ms: 812,
      restored: false,
      shell_version: 1,
    });
  });

  it('is a failed launch with its step and a failure of at most 64 characters', () => {
    const recorder = new LaunchRecorder();
    recorder.enter('ready', 100);
    recorder.finish(20100, true);
    const body = launchMetricsBody(summary(recorder, {failure: 'x'.repeat(100), platform: 'tablet', surface: 's'.repeat(40), splashMs: null}));
    expect(body.outcome).toBe('failed');
    expect(body.failed_step).toBe('ready');
    expect(body.failure).toHaveLength(64);
    expect(body.platform).toBeNull();
    expect(body.surface).toHaveLength(32);
    expect(body.splash_ms).toBeNull();
    expect(body.path).toBeNull();
  });

  it('clamps milliseconds to whole numbers from 0 to 600000', () => {
    expect(clampMs(-5)).toBe(0);
    expect(clampMs(Number.NaN)).toBe(0);
    expect(clampMs(12.6)).toBe(13);
    expect(clampMs(9_999_999)).toBe(600_000);
    const recorder = new LaunchRecorder();
    recorder.finish(9_999_999, false);
    const body = launchMetricsBody(summary(recorder));
    expect(body.total_ms).toBe(600_000);
    expect(body.steps_ms.sdk).toBe(600_000);
  });
});

describe('osOfUserAgent', () => {
  it.each([
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit', 'ios'],
    ['Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit', 'android'],
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) Discord/1.0', 'windows'],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Discord/1.0', 'mac'],
    ['Mozilla/5.0 (X11; Linux x86_64) Discord/1.0', 'linux'],
    ['curl/8', 'other'],
  ])('%s is %s', (userAgent, os) => {
    expect(osOfUserAgent(userAgent)).toBe(os);
  });
});

describe('sendLaunchMetrics', () => {
  const body = launchMetricsBody(summary(new LaunchRecorder()));

  it('posts once to /activity/launch-metrics with keepalive', () => {
    const calls: Array<[string, Record<string, unknown>]> = [];
    sendLaunchMetrics((async (path: string, options: Record<string, unknown>) => {
      calls.push([path, options]);
    }) as never, body);
    expect(calls).toHaveLength(1);
    expect(calls[0][0]).toBe('/activity/launch-metrics');
    expect(calls[0][1]).toMatchObject({method: 'POST', body, keepalive: true});
  });

  it('never throws, whether the request throws or rejects', () => {
    expect(() => sendLaunchMetrics((() => {
      throw new Error('sync');
    }) as never, body)).not.toThrow();
    expect(() => sendLaunchMetrics((() => Promise.reject(new Error('later'))) as never, body)).not.toThrow();
  });
});
