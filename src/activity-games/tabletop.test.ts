import { describe, expect, it } from 'vitest';

import { emitActivityMusicEvent, subscribeActivityMusicEvent } from './voiceMusic';
import {
  CREDITS_PER_MUSIC_SECOND,
  CREDITS_PER_SFX_SECOND,
  musicCreditCost,
  sfxCreditCost,
} from '@/lib/credits';
import {
  collectTabletopSfx,
  filterTabletopSfx,
  pickNextPreviewVariant,
  resolvePinnedSfxPads,
} from '@/pages/dashboard/servers/TabletopMixerSection';
import { defaultMusicView } from '@/pages/dashboard/servers/tabs/ServerMusicPage';
import type { AudioScene, GuildTabletop } from '@/lib/api/types';


const SAMPLE_DATA: Pick<GuildTabletop, 'discord_soundboard' | 'guild_assets' | 'starter_pack' | 'user_assets'> = {
  discord_soundboard: {
    guild_sounds: [
      {id: '901', name: 'Goblin Cackle', volume: 100, emoji_id: null, emoji_name: '👺', guild_id: '1', available: true, source: 'discord_soundboard', url: 'https://cdn.discordapp.com/soundboard-sounds/901', default: false},
    ],
    default_sounds: [
      {id: '101', name: 'Quack', volume: 90, emoji_id: null, emoji_name: '🦆', guild_id: null, available: true, source: 'discord_soundboard', url: 'https://cdn.discordapp.com/soundboard-sounds/101', default: true},
    ],
  },
  guild_assets: [
    {id: 'g1', kind: 'sfx', name: 'Critical Miss', url: 'https://cdn.nsb.gg/crit.ogg', source: 'guild', emoji: '💀', default_volume: 95},
    {id: 'g2', kind: 'music', name: 'Ignored Track', url: 'https://cdn.nsb.gg/bgm.ogg', source: 'guild', emoji: '🎵', default_volume: 70},
  ],
  user_assets: [
    {id: 'u1', kind: 'sfx', name: 'Nat 20 Fanfare', url: 'https://cdn.nsb.gg/nat20.ogg', source: 'user', emoji: '🎲', default_volume: 100},
  ],
  starter_pack: {
    assets: [
      {id: 's1', kind: 'sfx', name: 'Dragon Roar', url: 'https://cdn.nsb.gg/roar.ogg', variants: ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'], source: 'starter', emoji: '🐉', default_volume: 100},
    ],
    scenes: [],
  },
};

const SAMPLE_SCENE: AudioScene = {
  id: 'scene-1',
  name: 'Boss',
  source: 'starter',
  crossfade_ms: 1500,
  ambience: [],
  pinned_sfx: [
    {source: 'user', id: 'u1'},
    {source: 'starter', id: 's1'},
  ],
};

describe('collectTabletopSfx, filterTabletopSfx, and resolvePinnedSfxPads', () => {
  it('collects SFX across Discord guild+default soundboards, personal, server, and starter assets while omitting non-SFX kinds', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    expect(pads.map((p) => p.name)).toEqual(['Goblin Cackle', 'Nat 20 Fanfare', 'Critical Miss', 'Dragon Roar', 'Quack']);
    const goblin = pads.find((p) => p.id === '901');
    const quack = pads.find((p) => p.id === '101');
    const dragon = pads.find((p) => p.id === 's1');
    expect(goblin).toMatchObject({id: '901', key: 'discord_soundboard:901', defaultVolume: 100, discordGroup: 'guild'});
    expect(quack).toMatchObject({id: '101', key: 'discord_soundboard:101', defaultVolume: 90, discordGroup: 'default'});
    expect(dragon).toMatchObject({
      id: 's1',
      key: 'starter:s1',
      variantCount: 3,
      variants: ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'],
    });
  });

  it('cycles multi-variant preview takes cleanly in order so next play can pin the heard take', () => {
    const urls = ['https://cdn.nsb.gg/roar.ogg', 'https://cdn.nsb.gg/roar-2.ogg', 'https://cdn.nsb.gg/roar-3.ogg'];
    const first = pickNextPreviewVariant(urls, null);
    expect(first).toEqual({index: 1, total: 3, url: urls[0]});
    const second = pickNextPreviewVariant(urls, first.url);
    expect(second).toEqual({index: 2, total: 3, url: urls[1]});
    const third = pickNextPreviewVariant(urls, second.url);
    expect(third).toEqual({index: 3, total: 3, url: urls[2]});
    const wrapped = pickNextPreviewVariant(urls, third.url);
    expect(wrapped).toEqual({index: 1, total: 3, url: urls[0]});
  });

  it('resolves pinned SFX from active scene and filters cleanly across source tabs and search query', () => {
    const pads = collectTabletopSfx(SAMPLE_DATA);
    const pinned = resolvePinnedSfxPads(pads, SAMPLE_SCENE);
    expect(pinned.map((p) => p.name)).toEqual(['Nat 20 Fanfare', 'Dragon Roar']);
    expect(filterTabletopSfx(pads, 'pinned', '', pinned).map((p) => p.name)).toEqual(['Nat 20 Fanfare', 'Dragon Roar']);
    expect(filterTabletopSfx(pads, 'discord_soundboard', '', pinned).map((p) => p.name)).toEqual(['Goblin Cackle', 'Quack']);
    expect(filterTabletopSfx(pads, 'user', '', pinned).map((p) => p.name)).toEqual(['Nat 20 Fanfare']);
    expect(filterTabletopSfx(pads, 'all', 'dragon', pinned).map((p) => p.name)).toEqual(['Dragon Roar']);
  });
});

describe('defaultMusicView', () => {
  it('opens D&D Mixer by default for non-DJ VC members and respects explicit view param', () => {
    expect(defaultMusicView(null, false)).toBe('tabletop');
    expect(defaultMusicView(null, true)).toBe('queue');
    expect(defaultMusicView('queue', false)).toBe('queue');
    expect(defaultMusicView('library', false)).toBe('library');
    expect(defaultMusicView('tabletop', true)).toBe('tabletop');
  });
});

describe('activity music WS event bus', () => {
  it('notifies subscribers and cleans up on unsubscribe', () => {
    const seen: Array<string> = [];
    const unsubscribe = subscribeActivityMusicEvent((event) => {
      seen.push(event.t);
    });
    emitActivityMusicEvent({t: 'music_sfx', guild_id: '1', asset_id: 's1', source: 'starter', name: 'Dragon Roar'});
    emitActivityMusicEvent({t: 'music_tabletop', guild_id: '1'});
    unsubscribe();
    emitActivityMusicEvent({t: 'music_state', guild_id: '1'});
    expect(seen).toEqual(['music_sfx', 'music_tabletop']);
  });
});

describe('ElevenLabs audio credit cost helpers', () => {
  it('computes SFX (600/s) and music (225/s) credit costs without float rounding drift', () => {
    expect(CREDITS_PER_SFX_SECOND).toBe(600);
    expect(CREDITS_PER_MUSIC_SECOND).toBe(225);
    expect(sfxCreditCost(1)).toBe(600);
    expect(sfxCreditCost(5)).toBe(3_000);
    expect(sfxCreditCost(1.1)).toBe(660);
    expect(musicCreditCost(5)).toBe(1_125);
    expect(musicCreditCost(15)).toBe(3_375);
  });
});
