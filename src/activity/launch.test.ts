import { describe, expect, it } from 'vitest';

import { launchLinkedGame, launchPromoCode, launchScreen, launchSharedGame, launchTemplateCode, studioEditLaunch, studioStartLaunch } from './launch';


describe('launchTemplateCode', () => {
  it('takes the template link they just clicked over the launch the bot noted', () => {
    expect(launchTemplateCode('template:Clicked', {surface: 'template_post', template_code: 'Stored'})).toBe('Clicked');
  });

  it('takes the link when there is no launch', () => {
    expect(launchTemplateCode('template:abcDEF', null)).toBe('abcDEF');
  });

  it("takes the launch's template without a link", () => {
    expect(launchTemplateCode(null, {surface: 'command', template_code: 'Stored'})).toBe('Stored');
    expect(launchTemplateCode(undefined, {surface: 'command', template_code: 'Stored'})).toBe('Stored');
  });

  it("keeps the launch's template when the link is something else", () => {
    expect(launchTemplateCode('invite:abc123def456', {template_code: 'Stored'})).toBe('Stored');
  });

  it("falls back to the launch's when the link's code isn't one", () => {
    expect(launchTemplateCode('template:', {template_code: 'Stored'})).toBe('Stored');
    expect(launchTemplateCode('template:not/a-code', {template_code: 'Stored'})).toBe('Stored');
    expect(launchTemplateCode('template:abcdefghijklm', {template_code: 'Stored'})).toBe('Stored');
  });

  it('is none without a template anywhere', () => {
    expect(launchTemplateCode(null, null)).toBeNull();
    expect(launchTemplateCode(null, {surface: 'entry_point'})).toBeNull();
    expect(launchTemplateCode(null, {template_code: 5})).toBeNull();
    expect(launchTemplateCode(null, {template_code: ''})).toBeNull();
  });
});


describe('launchScreen', () => {
  it('opens the app launcher button and its message\'s Join on the choice', () => {
    expect(launchScreen('entry_point', false)).toBe('choice');
    expect(launchScreen('entry_point_join', false)).toBe('choice');
  });

  it('opens the editor\'s Join on its rooms and the games\' Join on the games', () => {
    expect(launchScreen('join', false)).toBe('editor');
    expect(launchScreen('games_join', false)).toBe('games');
  });

  it('starts a new edit whatever the surface when something was launched on', () => {
    expect(launchScreen('entry_point_join', true)).toBe('start');
  });
});


describe('launchSharedGame', () => {
  it('opens a game result\'s Play in its game, on the games side', () => {
    expect(launchScreen('game_post', false)).toBe('games');
    expect(launchSharedGame({surface: 'game_post', game: 'hold_line'})).toBe('hold_line');
    expect(launchSharedGame({surface: 'game_post', game: 'loose_ends'})).toBe('loose_ends');
    expect(launchSharedGame({surface: 'game_post', game: 'lily_pads'})).toBe('lily_pads');
  });

  it('opens on the Games tab without the game, or one this build does not know', () => {
    // the api leaves it out of someone else's launch and of their own once it's not fresh
    expect(launchSharedGame({surface: 'game_post'})).toBeNull();
    expect(launchSharedGame({surface: 'game_post', game: 'not_a_real_game'})).toBeNull();
  });

  it('is only ever the game of a game result\'s launch', () => {
    expect(launchSharedGame({surface: 'games', game: 'hold_line'})).toBeNull();
    expect(launchSharedGame(null)).toBeNull();
  });
});


describe('launchLinkedGame', () => {
  it('takes the game a notsogames.com card’s Play in Discord named, for the games half to open', () => {
    expect(launchLinkedGame('play:drop_four')).toBe('drop_four');
    expect(launchLinkedGame('play:linux')).toBe('linux');
    expect(launchLinkedGame('play:all')).toBe('all');
  });

  it('leaves any other link or launch alone', () => {
    expect(launchLinkedGame(null)).toBeNull();
    expect(launchLinkedGame(undefined)).toBeNull();
    expect(launchLinkedGame('invite:abc123')).toBeNull();
    expect(launchLinkedGame('game:drop_four')).toBeNull();
    expect(launchLinkedGame('template:abcDEF')).toBeNull();
    expect(launchLinkedGame('play:')).toBeNull();
    expect(launchLinkedGame('play:Drop Four')).toBeNull();
    expect(launchLinkedGame(`play:${'a'.repeat(33)}`)).toBeNull();
  });
});


describe('launchPromoCode', () => {
  it('normalizes valid promo slugs', () => {
    expect(launchPromoCode('promo:discord_play')).toBe('discord_play');
    expect(launchPromoCode('promo:Summer-2026')).toBe('summer-2026');
  });

  it('rejects non-promo or malformed slugs', () => {
    expect(launchPromoCode(null)).toBeNull();
    expect(launchPromoCode('play:drop_four')).toBeNull();
    expect(launchPromoCode('promo:')).toBeNull();
    expect(launchPromoCode('promo:bad/slug')).toBeNull();
  });
});


describe('studioStartLaunch', () => {
  it('is the launch\'s media, with the template code when there is one', () => {
    expect(studioStartLaunch('https://cdn.nsb.gg/a.png', 'edit_media', null)).toEqual({screen: 'media', url: 'https://cdn.nsb.gg/a.png', surface: 'edit_media'});
    expect(studioStartLaunch('https://cdn.nsb.gg/a.png', 'command', 'AbC')).toEqual({screen: 'media', url: 'https://cdn.nsb.gg/a.png', surface: 'command', template: 'AbC'});
  });

  it('is the template alone without media, left for the studio half to fetch', () => {
    expect(studioStartLaunch(null, 'template_post', 'AbC')).toEqual({screen: 'template', code: 'AbC'});
  });

  it('is a new edit for everyone with neither', () => {
    expect(studioStartLaunch(null, null, null)).toEqual({screen: 'start', mode: 'public'});
  });
});


describe('studioEditLaunch', () => {
  it('opens the room list when a room is running, a new edit otherwise', () => {
    expect(studioEditLaunch(true)).toEqual({screen: 'lobbies'});
    expect(studioEditLaunch(false)).toEqual({screen: 'start', mode: 'public', backTo: 'activity'});
  });
});
