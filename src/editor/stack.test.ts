import { describe, expect, it } from 'vitest';

import { fileStepAllowed, overlaysVideo, stackKind } from './stack';
import type { EditorAsset, EditorEffect, EditorStep } from './types';


function step(effect: string, media?: string, hidden = false): EditorStep {
  return {id: `${effect}-${media ?? 'none'}`, effect, hidden, params: (media) ? {media} : {}};
}

function asset(id: string, kind: EditorAsset['kind']): EditorAsset {
  return {id, kind} as EditorAsset;
}

const VIDEO = asset('clip', 'video');
const PICTURE = asset('pic', 'image');
// the api editor catalogue's PLAYS_THROUGH_EFFECTS
const PLAYS_THROUGH = ['overlay', 'greenscreenoverlay', 'blend', 'greenscreen', 'watermark', 'join', 'overlayface'];


describe('overlaysVideo', () => {
  it.each(PLAYS_THROUGH)('%s with a video plays through', (effect) => {
    expect(overlaysVideo([step(effect, 'clip')], [VIDEO])).toBe(true);
  });

  it.each(PLAYS_THROUGH)('%s after a Still Frame stays a picture', (effect) => {
    expect(overlaysVideo([step('still'), step(effect, 'clip')], [VIDEO])).toBe(false);
  });

  it('a still file, a hidden step or another effect does not', () => {
    expect(overlaysVideo([step('overlay', 'pic')], [PICTURE])).toBe(false);
    expect(overlaysVideo([step('overlay', 'clip', true)], [VIDEO])).toBe(false);
    // a still png whatever it gets
    expect(overlaysVideo([step('faceswap', 'clip')], [VIDEO])).toBe(false);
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

  it.each(['join', 'overlayface'])('a picture with a %s video becomes a video, a Still Frame before it keeps a picture', (effect) => {
    expect(stackKind('image', [step(effect, 'clip')], [VIDEO])).toBe('video');
    expect(stackKind('video', [step('still'), step(effect, 'clip')], [VIDEO])).toBe('image');
  });
});


describe('fileStepAllowed', () => {
  it('excludes value and overlay/still/trim/ffmpeg effects from file sub-steps', () => {
    for (const id of ['value', 'overlay', 'addaudio', 'still', 'trim', 'ffmpeg']) {
      expect(fileStepAllowed({id, group: 'basic', params: []} as unknown as EditorEffect, false)).toBe(false);
    }
    expect(fileStepAllowed({id: 'blur', group: 'filter', params: [{name: 'sigma', kind: 'number'}]} as unknown as EditorEffect, false)).toBe(true);
  });
});
