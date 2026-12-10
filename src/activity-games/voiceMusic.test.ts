import { describe, expect, it } from 'vitest';

import type { GuildMusic, GuildMusicQueueItem } from '@/lib/api/types';

import { formatVoiceTrackTitle, matchesMusicCommunity, voiceTrackElapsed } from './voiceMusic';


function makeItem(overrides: Partial<GuildMusicQueueItem> = {}): GuildMusicQueueItem {
  return {
    batch_id: null,
    batch_name: null,
    created: 0,
    guild_id: '1',
    id: '10',
    position: 0,
    source: 'opus',
    status: 'playing',
    track: {
      album: null,
      artist: 'Lorde',
      duration: 200_000,
      isrc: null,
      thumbnail: null,
      title: 'Green Light',
      url: null,
    },
    url: 'https://open.spotify.com/track/123',
    user_id: '2',
    ...overrides,
  };
}

function makeMusic(overrides: Partial<GuildMusic> = {}): GuildMusic {
  return {
    crossfade: 0,
    current: makeItem(),
    dj_only: true,
    dj_role_id: null,
    fair_queue: false,
    held_position: null,
    loop: 'off',
    max_duration: null,
    no_duplicates: false,
    pause_alone: true,
    pause_timeout: 180,
    premium: true,
    queue: [],
    queue_limit: 1000,
    sound: {effects: [], tempo: 100, volume: 100},
    session: {
      channel_id: '3',
      effects: [],
      finished: false,
      guild_id: '1',
      node_id: null,
      paused: false,
      paused_alone: false,
      position: 40_000,
      speed: 1,
      stay: true,
      tempo: 100,
      volume: 100,
    },
    stay: true,
    vote_pause: true,
    vote_resume: true,
    vote_skip: true,
    ...overrides,
  };
}

it('routes music by community, or by Discord guild for platform-only events', () => {
  const event = {t: 'music_sfx', community_id: '11', guild_id: '22'} as const;
  expect(matchesMusicCommunity(event, '11', '22')).toBe(true);
  expect(matchesMusicCommunity(event, '22', '11')).toBe(false);
  expect(matchesMusicCommunity({t: 'music_state', guild_id: '22'}, '11', '22')).toBe(true);
  expect(matchesMusicCommunity({t: 'music_state', guild_id: '11'}, '11', '22')).toBe(false);
  expect(matchesMusicCommunity({t: 'music_tabletop'}, '11', '22')).toBe(true);
});

describe('formatVoiceTrackTitle', () => {
  it('formats opus tracks with artist and title', () => {
    expect(formatVoiceTrackTitle(makeItem())).toBe('Lorde - Green Light');
  });

  it('formats opus tracks without artist using title only', () => {
    expect(formatVoiceTrackTitle(makeItem({
      track: {album: null, artist: null, duration: 100_000, isrc: null, thumbnail: null, title: 'Tavern Ambience', url: null},
    }))).toBe('Tavern Ambience');
  });

  it('prefers filename for URL items, then falls back to decoded URL path segment', () => {
    expect(formatVoiceTrackTitle(makeItem({source: 'url', track: null, filename: 'dungeon_loop.mp3', url: 'https://cdn.nsb.gg/x'}))).toBe('dungeon_loop.mp3');
    expect(formatVoiceTrackTitle(makeItem({source: 'url', track: null, filename: null, url: 'https://notsobot.com/audio/rain%20loop.ogg'}))).toBe('rain loop.ogg');
  });
});

describe('voiceTrackElapsed', () => {
  it('advances playing track position by elapsed time multiplied by speed and clamps to duration', () => {
    const music = makeMusic({
      session: {
        channel_id: '3',
        effects: ['nightcore'],
        finished: false,
        guild_id: '1',
        node_id: null,
        paused: false,
        paused_alone: false,
        position: 50_000,
        speed: 1.5,
        stay: true,
        tempo: 100,
        volume: 100,
      },
    });
    expect(voiceTrackElapsed(music, 10_000, 30_000)).toEqual({
      duration: 200_000,
      position: 80_000,
      ratio: 0.4,
      speed: 1.5,
    });
    expect(voiceTrackElapsed(music, 10_000, 200_000).position).toBe(200_000);
    expect(voiceTrackElapsed(music, 10_000, 200_000).ratio).toBe(1);
  });

  it('freezes position when paused and uses held_position when there is no session', () => {
    const pausedMusic = makeMusic({
      session: {
        channel_id: '3',
        effects: [],
        finished: false,
        guild_id: '1',
        node_id: null,
        paused: true,
        paused_alone: false,
        position: 60_000,
        speed: 1,
        stay: true,
        tempo: 100,
        volume: 100,
      },
    });
    expect(voiceTrackElapsed(pausedMusic, 10_000, 50_000)).toEqual({
      duration: 200_000,
      position: 60_000,
      ratio: 0.3,
      speed: 1,
    });

    const heldMusic = makeMusic({session: null, held_position: 100_000});
    expect(voiceTrackElapsed(heldMusic, 10_000, 50_000)).toEqual({
      duration: 200_000,
      position: 100_000,
      ratio: 0.5,
      speed: 1,
    });
  });
});
