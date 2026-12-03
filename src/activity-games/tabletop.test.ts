import { describe, expect, it } from 'vitest';

import { emitActivityMusicEvent, subscribeActivityMusicEvent } from './voiceMusic';
import {
  collectTabletopSfx,
  filterTabletopSfx,
  resolvePinnedSfxPads,
} from '@/pages/dashboard/servers/TabletopMixerSection';
import { defaultMusicView } from '@/pages/dashboard/servers/tabs/ServerMusicPage';
import type { AudioScene, GuildTabletop } from '@/lib/api/types';


const SAMPLE_DATA: Pick<GuildTabletop, 'discord_soundboard' | 'guild_assets' | 'starter_pack' | 'user_assets'> = {
  discord_soundboard: {
    guild_sounds: [
      {sound_id: '901', name: 'Goblin Cackle', volume: 1.0, emoji_id: null, emoji_name: '👺', guild_id: '1', available: true, url: 'https://cdn.discordapp.com/soundboard-sounds/901', default_sound: false},
    ],
    default_sounds: [
      {sound_id: '101', name: 'Quack', volume: 0.9, emoji_id: null, emoji_name: '🦆', guild_id: null, available: true, url: 'https://cdn.discordapp.com/soundboard-sounds/101', default_sound: true},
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
      {id: 's1', kind: 'sfx', name: 'Dragon Roar', url: 'https://cdn.nsb.gg/roar.ogg', source: 'starter', emoji: '🐉', default_volume: 100},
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
    expect(pads.find((p) => p.id === '901')?.discordGroup).toBe('guild');
    expect(pads.find((p) => p.id === '101')?.discordGroup).toBe('default');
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
