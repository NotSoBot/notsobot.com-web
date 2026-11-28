import { describe, expect, it } from 'vitest';

import { overlaysVideo, stackKind } from './stack';
import type { EditorAsset, EditorStep } from './types';


function step(effect: string, media?: string, hidden = false): EditorStep {
  return {id: `${effect}-${media ?? 'none'}`, effect, hidden, params: (media) ? {media} : {}};
}

function asset(id: string, kind: EditorAsset['kind']): EditorAsset {
  return {id, kind} as EditorAsset;
}

const VIDEO = asset('clip', 'video');
const PICTURE = asset('pic', 'image');


describe('overlaysVideo', () => {
  // the effects the api's editor catalogue lists in PLAYS_THROUGH_EFFECTS
  it.each(['overlay', 'greenscreenoverlay', 'blend', 'greenscreen', 'watermark'])('%s with a video plays through', (effect) => {
    expect(overlaysVideo([step(effect, 'clip')], [VIDEO])).toBe(true);
  });

  it('a still file, a hidden step or another effect does not', () => {
    expect(overlaysVideo([step('overlay', 'pic')], [PICTURE])).toBe(false);
    expect(overlaysVideo([step('overlay', 'clip', true)], [VIDEO])).toBe(false);
    expect(overlaysVideo([step('join', 'clip')], [VIDEO])).toBe(false);
  });

  it('a video put on after a Still Frame stays a picture', () => {
    expect(overlaysVideo([step('still'), step('overlay', 'clip')], [VIDEO])).toBe(false);
    expect(overlaysVideo([step('overlay', 'clip'), step('still')], [VIDEO])).toBe(true);
  });

  it('a hidden Still Frame does not count', () => {
    expect(overlaysVideo([step('still', undefined, true), step('watermark', 'clip')], [VIDEO])).toBe(true);
  });
});


describe('stackKind', () => {
  it('a picture with a blend video becomes a video', () => {
    expect(stackKind('image', [step('blend', 'clip')], [VIDEO])).toBe('video');
  });

  it('a picture with a still blend stays a picture', () => {
    expect(stackKind('image', [step('blend', 'pic')], [PICTURE])).toBe('image');
  });
});
