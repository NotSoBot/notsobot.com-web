import type {Baduk} from '@/i18n/locales/en/baduk';
import type {Guide} from '../types';

export function badukGuide(text: Record<keyof typeof Baduk, string>): Guide<'go'> {
  const t = (key: keyof typeof Baduk) => text[key];
  return {
    title: t('baduk.title'),
    summary: t('baduk.description'),
    quick: [t('baduk.rules_play'), t('baduk.rules_score')],
    sections: [
      {id: 'starting', title: t('baduk.board'), blocks: [{kind: 'text', text: t('baduk.description')}]},
      {id: 'placing', title: t('baduk.place'), blocks: [{kind: 'text', text: t('baduk.controls')}]},
      {
        id: 'capturing-and-ko',
        title: t('baduk.captures'),
        blocks: [
          {kind: 'text', text: t('baduk.rules_play')},
          {kind: 'text', text: t('baduk.ko')},
        ],
      },
      {
        id: 'counting',
        title: t('baduk.agree'),
        blocks: [
          {kind: 'text', text: t('baduk.rules_score')},
          {kind: 'text', text: t('baduk.dispute')},
        ],
      },
      {id: 'capture-go', title: t('baduk.capture'), blocks: [{kind: 'text', text: t('baduk.rules_target')}]},
      {id: 'clock', title: t('baduk.time'), blocks: [{kind: 'text', text: t('baduk.clocks')}]},
      {id: 'settings', title: t('baduk.handicap'), blocks: [{kind: 'text', text: t('baduk.rules_handicap')}]},
      {id: 'keys', title: t('baduk.guide_keys'), blocks: [{kind: 'text', text: t('baduk.keys')}]},
      {id: 'rooms', title: t('baduk.guide_rooms'), blocks: [{kind: 'text', text: t('baduk.guide_room_play')}]},
      {id: 'solo', title: t('baduk.guide_solo'), blocks: [{kind: 'text', text: t('baduk.guide_practice')}]},
    ],
  };
}
