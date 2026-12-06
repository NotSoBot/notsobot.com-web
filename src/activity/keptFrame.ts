import { useEffect, useSyncExternalStore } from 'react';


// A half's frame (./ActivityShell.tsx `GamesFrame`, `StudioFrame`): in the page while it's on screen and kept there,
// hidden, for `keepMs` after they leave it. Coming back meanwhile shows the same frame at once, its page told to render
// its screens again (./shell.ts `onShown`); one not shown again in time is taken out of the page. `state`: on screen,
// kept or gone, as of the last change
export type KeptFrameState = 'gone' | 'shown' | 'kept';

export interface KeptFrameTimers {
  set: (run: () => void, ms: number) => unknown,
  clear: (timer: unknown) => void,
}

const WINDOW_TIMERS: KeptFrameTimers = {
  set: (run, ms) => window.setTimeout(run, ms),
  clear: (timer) => window.clearTimeout(timer as number),
};

export class KeptFrame {
  state: KeptFrameState = 'gone';
  // the half's page listening for `onShown`, let go with the frame
  readonly shownListeners = new Set<() => void>();
  private timer: unknown = null;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly keepMs: number, private readonly timers: KeptFrameTimers = WINDOW_TIMERS) {}

  // whether the frame is in the page (on screen or kept)
  get mounted(): boolean {
    return this.state !== 'gone';
  }

  // on screen: a kept frame's page is told (its screens render again), a new one mounts
  show(): void {
    if (this.state === 'shown') {
      return;
    }
    this.stopTimer();
    const wasKept = this.state === 'kept';
    this.state = 'shown';
    if (wasKept) {
      for (const listener of [...this.shownListeners]) {
        try {
          listener();
        } catch (error) {
          console.warn('[activity] a half failed to show again', error);
        }
      }
    }
    this.changed();
  }

  // off screen: kept, hidden, for `keepMs`, then gone with its listeners
  hide(): void {
    if (this.state !== 'shown') {
      return;
    }
    this.state = 'kept';
    this.timer = this.timers.set(() => {
      this.timer = null;
      this.state = 'gone';
      this.shownListeners.clear();
      this.changed();
    }, this.keepMs);
    this.changed();
  }

  dispose(): void {
    this.stopTimer();
    this.shownListeners.clear();
    this.listeners.clear();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private stopTimer(): void {
    if (this.timer !== null) {
      this.timers.clear(this.timer);
      this.timer = null;
    }
  }

  private changed(): void {
    for (const listener of [...this.listeners]) {
      listener();
    }
  }
}


// shows or hides a kept frame with the screen, and whether it's in the page
export function useKeptFrame(frame: KeptFrame, onScreen: boolean): boolean {
  useEffect(() => {
    if (onScreen) {
      frame.show();
    } else {
      frame.hide();
    }
  }, [frame, onScreen]);
  const mounted = useSyncExternalStore(frame.subscribe, () => frame.mounted);
  return onScreen || mounted;
}


// Which half's page made something (a function it handed over, an object it passed): both halves call the same shell
// object, and each frame's page has its own `Object`. Null when it's none of them (this page's own, a test)
export function frameOf<K extends string>(value: unknown, frames: Partial<Record<K, HTMLIFrameElement | null>>): K | null {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) {
    return null;
  }
  for (const [ kind, element ] of Object.entries(frames) as Array<[K, HTMLIFrameElement | null | undefined]>) {
    try {
      const realm = element?.contentWindow as (Window & {Object?: ObjectConstructor}) | null | undefined;
      if (realm?.Object && realm !== (window as unknown) && value instanceof realm.Object) {
        return kind;
      }
    } catch {
      // another origin's frame: not one of the halves
    }
  }
  return null;
}
