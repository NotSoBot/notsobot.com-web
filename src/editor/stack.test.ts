import { describe, expect, it } from 'vitest';

import { evaluateFormula } from './formulas';
import { applyStackChange, fileStepAllowed, overlaysVideo, stackKind } from './stack';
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

  it('animating effects like spin turn a picture into a video', () => {
    expect(stackKind('image', [step('spin')])).toBe('video');
  });
});

describe('applyHistoryChange & evaluateFormula audit', () => {
  it('emits set_params for multi-param changes and set_param for single-param changes', () => {
    const s: EditorStep = {id: 's1', effect: 'text', hidden: false, params: {width: 0.5, size: 0.1}};
    const multi = applyStackChange([s], {
      kind: 'params',
      stepId: 's1',
      before: {width: 0.4, size: 0.08},
      after: {width: 0.5, size: 0.1},
    }, 'undo');
    expect(multi?.ops).toEqual([{op: 'set_params', step_id: 's1', values: {width: 0.4, size: 0.08}}]);

    const single = applyStackChange([s], {
      kind: 'params',
      stepId: 's1',
      before: {width: 0.4},
      after: {width: 0.5},
    }, 'undo');
    expect(single?.ops).toEqual([{op: 'set_param', step_id: 's1', name: 'width', value: 0.4}]);
  });

  it('supports unary plus and enforces compiler function arities', () => {
    const vals = new Map<string, number>();
    expect(evaluateFormula('+2 * 3', vals)).toBe(6);
    expect(evaluateFormula('min(3, 1)', vals)).toBe(1);
    expect(evaluateFormula('min(3)', vals)).toBeNull();
    expect(evaluateFormula('round(3.6)', vals)).toBe(4);
    expect(evaluateFormula('round(3.6, 1)', vals)).toBeNull();
    expect(evaluateFormula('abs(-5, 2)', vals)).toBeNull();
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
