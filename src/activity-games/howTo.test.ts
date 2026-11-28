import { afterEach, describe, expect, it } from 'vitest';

import { forgetPlayedGames } from './howTo';
import { ROOM_GAMES } from './roomGames';


describe('forgetPlayedGames', () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it('opens every room game\'s How to play card again, not only the first games\'', () => {
    // the games half's keys (notsogames.com-web's howTo.ts): played, and their own fold
    for (const game of ROOM_GAMES) {
      window.localStorage.setItem(`nsb.activity.game_played.${game.id}`, '1');
      window.localStorage.setItem(`nsb.activity.lobby_rules.${game.id}`, 'closed');
    }
    window.localStorage.setItem('nsb.activity.games.rooms_tab', 'global');
    forgetPlayedGames();
    for (const game of ROOM_GAMES) {
      expect(window.localStorage.getItem(`nsb.activity.game_played.${game.id}`)).toBeNull();
      expect(window.localStorage.getItem(`nsb.activity.lobby_rules.${game.id}`)).toBeNull();
    }
    // nothing else the Activity saved
    expect(window.localStorage.getItem('nsb.activity.games.rooms_tab')).toBe('global');
  });

  it('covers the table games', () => {
    expect(ROOM_GAMES.map((game) => game.id)).toEqual(expect.arrayContaining(['drop_four', 'mancala', 'spill']));
  });
});
