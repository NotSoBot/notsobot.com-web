import { useCallback, useEffect, useRef, useState } from 'react';

import { pathId, type EditorRequest } from '@/editor/api';
import type { GuildMusic, GuildMusicQueueItem } from '@/lib/api/types';


const VOICE_MUSIC_POLL_MS = 10 * 1000;
const VOICE_MUSIC_CONTROL_REFRESH_MS = 1200;

export type ActivityMusicEvent =
  | {t: 'music_state', community_id?: string, guild_id?: string, channel_id?: string, mode?: string}
  | {t: 'music_tabletop', community_id?: string, guild_id?: string, mode?: string, active_scene_id?: string | null}
  | {t: 'music_sfx', community_id?: string, guild_id?: string, asset_id?: string, source?: string, name?: string, trigger_id?: string, user_id?: string, username?: string, stopped?: boolean};

const activityMusicListeners = new Set<(event: ActivityMusicEvent) => void>();

export function matchesMusicCommunity(event: ActivityMusicEvent, communityId: string, discordGuildId?: string | null): boolean {
  if (event.community_id) {
    return event.community_id === communityId;
  }
  return !event.guild_id || event.guild_id === discordGuildId;
}

export function emitActivityMusicEvent(event: ActivityMusicEvent): void {
  for (const listener of [...activityMusicListeners]) {
    if (!activityMusicListeners.has(listener)) {
      continue;
    }
    try {
      listener(event);
    } catch (error) {
      console.error('[activity music] listener failed', error);
    }
  }
}

export function subscribeActivityMusicEvent(listener: (event: ActivityMusicEvent) => void): () => void {
  activityMusicListeners.add(listener);
  return () => {
    activityMusicListeners.delete(listener);
  };
}

export type VoiceMusicQuickAction = 'pause' | 'resume' | 'skip';

export interface VoiceMusicState {
  music: GuildMusic | null,
  loading: boolean,
  fetchedAt: number,
  busyAction: VoiceMusicQuickAction | null,
  error: string | null,
  control: (action: VoiceMusicQuickAction) => Promise<void>,
}

export type VoiceTrackLike = Pick<GuildMusicQueueItem, 'filename' | 'source' | 'track' | 'url'>;

export function formatVoiceTrackTitle(item: VoiceTrackLike): string {
  if (item.source === 'opus' && item.track) {
    return (item.track.artist) ? `${item.track.artist} - ${item.track.title}` : item.track.title;
  }
  if (item.filename) {
    return item.filename;
  }
  try {
    const url = new URL(item.url);
    const segment = url.pathname.split('/').filter(Boolean).pop();
    return (segment) ? decodeURIComponent(segment) : url.hostname;
  } catch {
    return item.url;
  }
}

export function voiceTrackElapsed(music: GuildMusic, fetchedAt: number, now: number): {
  duration: number,
  position: number,
  ratio: number,
  speed: number,
} {
  const session = music.session;
  const duration = music.current?.track?.duration ?? 0;
  const speed = session?.speed || 1;
  const paused = Boolean(session?.paused);
  const elapsed = (session && !paused) ? Math.max(now - fetchedAt, 0) * speed : 0;
  const basePosition = session?.position ?? music.held_position ?? 0;
  const position = Math.min(basePosition + elapsed, duration || Infinity);
  const ratio = (duration > 0) ? Math.min(Math.max(position / duration, 0), 1) : 0;
  return {duration, position, ratio, speed};
}

// Lightweight live music poller & quick transport controller for the Activity home screen while in a voice channel.
// Avoids importing the full dashboard/TanStack query tree into the initial Activity entry chunk.
export function useActivityVoiceMusic({ enabled, communityId, guildId, discordGuildId, request }: {
  enabled: boolean,
  communityId?: string | null,
  guildId?: string | null,
  discordGuildId?: string | null,
  request: EditorRequest,
}): VoiceMusicState {
  const targetCommunityId = communityId ?? guildId ?? null;
  const [ music, setMusic ] = useState<GuildMusic | null>(null);
  const [ loading, setLoading ] = useState(false);
  const [ fetchedAt, setFetchedAt ] = useState(() => Date.now());
  const [ busyAction, setBusyAction ] = useState<VoiceMusicQuickAction | null>(null);
  const [ error, setError ] = useState<string | null>(null);

  const requestRef = useRef(request);
  requestRef.current = request;
  const musicRef = useRef(music);
  musicRef.current = music;
  const activeGuildRef = useRef<string | null>(null);
  const refreshTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
  }, []);

  const fetchMusic = useCallback(async (targetGuildId: string, showSpinner: boolean) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    if (showSpinner) {
      setLoading(true);
    }
    try {
      const next = await requestRef.current<GuildMusic>(`/users/@me/communities/${pathId(targetGuildId)}/discord/music`, {
        signal: controller.signal,
      });
      if (controller.signal.aborted || activeGuildRef.current !== targetGuildId) {
        return;
      }
      setMusic(next);
      setFetchedAt(Date.now());
      setError(null);
    } catch (err) {
      if (controller.signal.aborted || activeGuildRef.current !== targetGuildId) {
        return;
      }
      if (!musicRef.current) {
        setError((err instanceof Error && err.message) ? err.message : 'Couldn’t load voice music.');
      }
    } finally {
      if (!controller.signal.aborted && activeGuildRef.current === targetGuildId) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    clearRefreshTimer();
    abortRef.current?.abort();

    if (!enabled || !targetCommunityId) {
      activeGuildRef.current = null;
      setLoading(false);
      return;
    }

    const switchingGuild = activeGuildRef.current !== targetCommunityId;
    activeGuildRef.current = targetCommunityId;
    if (switchingGuild) {
      setMusic(null);
      setError(null);
    }

    void fetchMusic(targetCommunityId, !musicRef.current || switchingGuild);
    const interval = window.setInterval(() => {
      void fetchMusic(targetCommunityId, false);
    }, VOICE_MUSIC_POLL_MS);
    const unsubscribeEvents = subscribeActivityMusicEvent((event) => {
      if (event.t === 'music_sfx') {
        return;
      }
      if (matchesMusicCommunity(event, targetCommunityId, discordGuildId ?? targetCommunityId)) {
        void fetchMusic(targetCommunityId, false);
      }
    });

    return () => {
      window.clearInterval(interval);
      unsubscribeEvents();
      clearRefreshTimer();
      abortRef.current?.abort();
    };
  }, [enabled, targetCommunityId, discordGuildId, fetchMusic, clearRefreshTimer]);

  const control = useCallback(async (action: VoiceMusicQuickAction) => {
    if (!targetCommunityId || !enabled) {
      return;
    }
    setBusyAction(action);
    setError(null);
    const currentId = musicRef.current?.current?.id;
    try {
      await requestRef.current(`/users/@me/communities/${pathId(targetCommunityId)}/discord/music/control`, {
        method: 'POST',
        body: {
          action,
          ...(action === 'skip' && currentId) ? {item_id: currentId} : {},
        },
      });
      if (activeGuildRef.current !== targetCommunityId) {
        return;
      }
      clearRefreshTimer();
      refreshTimerRef.current = window.setTimeout(() => {
        refreshTimerRef.current = null;
        if (activeGuildRef.current === targetCommunityId) {
          void fetchMusic(targetCommunityId, false);
        }
      }, VOICE_MUSIC_CONTROL_REFRESH_MS);
    } catch (err) {
      if (activeGuildRef.current !== targetCommunityId) {
        return;
      }
      const status = (err as {status?: unknown} | null)?.status;
      setError((err instanceof Error && err.message) ? err.message : 'Music control failed.');
      if (status === 404 || status === 409) {
        void fetchMusic(targetCommunityId, false);
      }
    } finally {
      if (activeGuildRef.current === targetCommunityId) {
        setBusyAction(null);
      }
    }
  }, [enabled, targetCommunityId, fetchMusic, clearRefreshTimer]);

  return {music, loading, fetchedAt, busyAction, error, control};
}
