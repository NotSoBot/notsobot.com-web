import { describe, expect, it, vi } from 'vitest';

import { frameOf, KeptFrame } from './keptFrame';


// timers by hand: `run` is the kept frame's end
function manualTimers() {
  const pending = new Map<number, () => void>();
  let next = 1;
  return {
    timers: {
      set: (run: () => void) => {
        const id = next++;
        pending.set(id, run);
        return id;
      },
      clear: (id: unknown) => {
        pending.delete(id as number);
      },
    },
    pending,
    fire: () => {
      for (const [ id, run ] of [...pending]) {
        pending.delete(id);
        run();
      }
    },
  };
}


describe('KeptFrame', () => {
  it('mounts when shown and stays mounted, hidden, until its time runs out', () => {
    const { timers, pending, fire } = manualTimers();
    const frame = new KeptFrame(1000, timers);
    expect(frame.mounted).toBe(false);
    frame.show();
    expect(frame.state).toBe('shown');
    frame.hide();
    expect(frame.state).toBe('kept');
    expect(frame.mounted).toBe(true);
    expect(pending.size).toBe(1);
    fire();
    expect(frame.state).toBe('gone');
    expect(frame.mounted).toBe(false);
  });

  it('tells the half\'s page only when a kept frame is shown again, not when a new one mounts', () => {
    const { timers, pending } = manualTimers();
    const frame = new KeptFrame(1000, timers);
    const shown = vi.fn();
    frame.shownListeners.add(shown);
    frame.show();
    expect(shown).not.toHaveBeenCalled();
    frame.hide();
    frame.show();
    expect(shown).toHaveBeenCalledTimes(1);
    // its time stopped: it isn't taken away while it's on screen
    expect(pending.size).toBe(0);
    // shown twice in a row (StrictMode's second effect) is once
    frame.show();
    expect(shown).toHaveBeenCalledTimes(1);
  });

  it('lets go of the half\'s listeners with the frame, and a listener that throws doesn\'t stop the others', () => {
    const { timers, fire } = manualTimers();
    const frame = new KeptFrame(1000, timers);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const after = vi.fn();
    frame.shownListeners.add(() => {
      throw new Error('boom');
    });
    frame.shownListeners.add(after);
    frame.show();
    frame.hide();
    frame.show();
    expect(after).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalled();
    frame.hide();
    fire();
    expect(frame.shownListeners.size).toBe(0);
    // a new frame: nothing to tell
    frame.show();
    expect(after).toHaveBeenCalledTimes(1);
  });

  it('hiding a frame that isn\'t on screen does nothing, and subscribers hear every change', () => {
    const { timers, pending, fire } = manualTimers();
    const frame = new KeptFrame(1000, timers);
    const changes = vi.fn();
    frame.subscribe(changes);
    frame.hide();
    expect(pending.size).toBe(0);
    expect(changes).not.toHaveBeenCalled();
    frame.show();
    frame.hide();
    frame.hide();
    expect(pending.size).toBe(1);
    fire();
    // shown, kept, gone
    expect(changes).toHaveBeenCalledTimes(3);
  });
});


describe('frameOf', () => {
  // a frame's page has its own `Object` (what it makes is an instance of that, not of this page's): stood in for here
  // by a class per frame, the test environment loads no frame pages
  function fakeFrame() {
    class FrameObject {}
    return {element: {contentWindow: {Object: FrameObject}} as unknown as HTMLIFrameElement, FrameObject};
  }

  it('tells which frame\'s page made something, and null for this page\'s own', () => {
    const games = fakeFrame();
    const studio = fakeFrame();
    const frames = {games: games.element, studio: studio.element};
    expect(frameOf(new studio.FrameObject(), frames)).toBe('studio');
    expect(frameOf(new games.FrameObject(), frames)).toBe('games');
    expect(frameOf(() => 1, frames)).toBeNull();
    expect(frameOf({}, frames)).toBeNull();
  });

  it('is null for what isn\'t an object, for frames that aren\'t there, and for another origin\'s frame', () => {
    expect(frameOf('text', {games: null, studio: null})).toBeNull();
    expect(frameOf(null, {games: null})).toBeNull();
    expect(frameOf({}, {})).toBeNull();
    const crossOrigin = {get contentWindow(): never {
      throw new Error('cross-origin');
    }} as unknown as HTMLIFrameElement;
    expect(frameOf({}, {games: crossOrigin})).toBeNull();
  });
});
