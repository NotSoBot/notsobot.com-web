import type {Backgammon} from '@/i18n/locales/en/backgammon';
import type {Guide} from '../types';

export function backgammonGuide(text: Record<keyof typeof Backgammon, string>): Guide<'backgammon'> {
  const t = (key: keyof typeof Backgammon) => text[key];
  return {
    title: t('backgammon.title'),
    summary: t('backgammon.description'),
    quick: [t('backgammon.howto_1'), t('backgammon.howto_2'), t('backgammon.howto_5')],
    sections: [
      {id: 'starting', title: t('backgammon.howto_title'), blocks: [{kind: 'text', text: t('backgammon.howto_1')}]},
      {id: 'moving', title: t('backgammon.action_confirm'), blocks: [{kind: 'text', text: t('backgammon.howto_2')}]},
      {id: 'hitting-and-bar', title: t('backgammon.bar_label'), blocks: [{kind: 'text', text: t('backgammon.howto_3')}]},
      {
        id: 'bearing-off',
        title: t('backgammon.guide_bear'),
        blocks: [
          {kind: 'text', text: t('backgammon.howto_4')},
          {kind: 'text', text: t('backgammon.howto_5')},
        ],
      },
      {
        id: 'cube-and-matches',
        title: t('backgammon.settings_length'),
        blocks: [{kind: 'text', text: t('backgammon.howto_cube')}],
      },
      {
        id: 'variants',
        title: t('backgammon.settings_variant'),
        blocks: [
          {kind: 'text', text: t('backgammon.howto_hyper')},
          {kind: 'text', text: t('backgammon.howto_nack')},
        ],
      },
      {
        id: 'clock',
        title: t('backgammon.settings_clock'),
        blocks: [
          {kind: 'text', text: t('backgammon.settings_clock_hint')},
          {kind: 'text', text: t('backgammon.clock_none_hint')},
        ],
      },
      {
        id: 'settings',
        title: t('backgammon.settings_auto_forced'),
        blocks: [
          {kind: 'text', text: t('backgammon.settings_auto_forced_on_hint')},
          {kind: 'text', text: t('backgammon.settings_auto_roll_on_hint')},
        ],
      },
      {
        id: 'dice-check',
        title: t('backgammon.roll_sheet_title'),
        blocks: [{kind: 'text', text: t('backgammon.guide_check')}],
      },
      {id: 'rooms', title: t('backgammon.guide_rooms'), blocks: [{kind: 'text', text: t('backgammon.invite_alone')}]},
      {id: 'solo', title: t('backgammon.lobby_solo'), blocks: [{kind: 'text', text: t('backgammon.solo_rules')}]},
      {id: 'keys', title: t('backgammon.guide_keys'), blocks: [{kind: 'text', text: t('backgammon.guide_keyboard')}]},
    ],
  };
}
