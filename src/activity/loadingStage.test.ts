import { describe, expect, it } from 'vitest';

import markSvg from '@/assets/logos/NotSoMark.svg?raw';
import type { Step } from '@/editor/hosts/activityPhase';

import { stageOfStep, STAGE_KEYS } from './loadingStage';
import activityPage from '../../activity.html?raw';
import en from '../i18n/locales/en/editor.ts?raw';
import es from '../i18n/locales/es/editor.ts?raw';
import pt from '../i18n/locales/pt/editor.ts?raw';


describe('stageOfStep', () => {
  it.each<[Step, string]>([
    ['sdk', 'connecting'],
    ['ready', 'connecting'],
    ['signin', 'signing_in'],
    ['authorize', 'signing_in'],
    ['login', 'signing_in'],
    ['authenticate', 'signing_in'],
    ['context', 'opening'],
  ])('%s is the %s stage', (step, stage) => {
    expect(stageOfStep(step)).toBe(stage);
  });
});

describe('the loading frame', () => {
  it('has words for every stage in en, es and pt', () => {
    for (const [ language, text ] of Object.entries({en, es, pt})) {
      for (const key of [ ...Object.values(STAGE_KEYS), 'editor.activity.consent_note', 'editor.activity.slow_note' ]) {
        expect(text, `${language} ${key}`).toContain(`'${key}'`);
      }
    }
  });

  it('is the same mark in React and in the page\'s inline splash (notsogames.com-web has its own test for its copy)', () => {
    const mark = markSvg.trim();
    for (const [ page, html ] of Object.entries({activity: activityPage})) {
      expect(html, page).toContain(mark);
      // after #root, so it counts as nothing in it
      expect(html.indexOf('<div id="root"></div>')).toBeLessThan(html.indexOf('class="nsb-splash"'));
    }
  });

  it('keeps compact failed windows able to render Try again via data-has-retry', () => {
    expect(activityPage).toContain('.nsb-load[data-loading-stage=\'failed\'][data-has-retry]');
    expect(activityPage).toContain('.nsb-load-retry button');
  });
});
