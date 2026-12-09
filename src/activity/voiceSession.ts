import type { ActivityVoiceParticipant, ActivityVoiceSessionState } from './shell';
import { sendRawCommand, subscribeRawEvent } from './rawRpc';


// Frame-backed Discord Voice Session coordinator (zero OAuth, `RPC_EMBEDDED_APP_SCOPE`).
// Probes `GET_VOICE_CAPABILITIES`, starts a voice session via `START_VOICE_SESSION` when connected, and tracks live
// participants + speaking state via `VOICE_SESSION_PARTICIPANTS_UPDATE`, `VOICE_SESSION_SPEAKING_START`, and
// `VOICE_SESSION_SPEAKING_STOP`. Gracefully no-ops on classic non-Frame launches or outside voice channels.
//
// TODO(voice-spatial): Once Discord rolls out `capabilities.spatial.available === true` in Frame voice sessions, wire
// 3D co-op worlds (`MuckDive`, `Fishing`, `BotQuarry`, `WreckingDay`, `RealmTable`, `PipPond`) using:
//   - `ENABLE_VOICE_SPATIAL` ({ session_id }) / `DISABLE_VOICE_SPATIAL` ({ session_id })
//   - `UPDATE_VOICE_SPATIAL` ({ session_id, listener: { position, forward }, sources: [{ user_id, position, gain? }] })
//     (Discord enforces max 50 sources and 20 updates/sec)
//   - `SET_VOICE_SPATIAL_ACOUSTICS` ({ session_id, acoustics: { binaural, distance_attenuation, air_absorption } })

export const INITIAL_VOICE_SESSION_STATE: ActivityVoiceSessionState = {
  active: false,
  sessionId: null,
  channelId: null,
  participants: [],
  speakingUserIds: [],
  spatialAvailable: false,
};

interface VoiceCapabilitiesResponse {
  available?: boolean,
  connected?: boolean,
  spatial?: {
    available?: boolean,
  },
}

interface StartVoiceSessionResponse {
  session_id: string,
  channel_id: string,
  capabilities?: VoiceCapabilitiesResponse,
  participants?: Array<ActivityVoiceParticipant>,
}

const PROBE_COOLDOWN_MS = 10_000;

export interface VoiceSessionController {
  start: () => Promise<void>,
  reprobeIfInactive: () => Promise<void>,
  stop: () => void,
}

export function createVoiceSessionController(
  sdk: unknown,
  onChange: (state: ActivityVoiceSessionState) => void,
  log?: (text: string) => void,
): VoiceSessionController {
  let disposed = false;
  let probing = false;
  let lastProbeAt = 0;
  let sessionId: string | null = null;
  let channelId: string | null = null;
  let spatialAvailable = false;
  let participants: ReadonlyArray<ActivityVoiceParticipant> = [];
  let speaking = new Set<string>();
  let unsubs: Array<() => void> = [];

  const emit = () => {
    if (disposed) {
      return;
    }
    onChange({
      active: sessionId !== null,
      sessionId,
      channelId,
      participants,
      speakingUserIds: [...speaking],
      spatialAvailable,
    });
  };

  const teardownSubscriptions = () => {
    for (const unsub of unsubs) {
      unsub();
    }
    unsubs = [];
    const closingSessionId = sessionId;
    sessionId = null;
    channelId = null;
    spatialAvailable = false;
    participants = [];
    speaking = new Set();
    if (closingSessionId) {
      void sendRawCommand(sdk, 'STOP_VOICE_SESSION', {session_id: closingSessionId}, 1000).catch(() => undefined);
    }
  };

  const attachSession = (started: StartVoiceSessionResponse) => {
    teardownSubscriptions();
    sessionId = started.session_id;
    channelId = started.channel_id;
    spatialAvailable = Boolean(started.capabilities?.spatial?.available);
    participants = Array.isArray(started.participants) ? started.participants : [];
    speaking = new Set();

    const args = {session_id: started.session_id};
    unsubs.push(
      subscribeRawEvent<{session_id?: string, participants?: Array<ActivityVoiceParticipant>}>(
        sdk,
        'VOICE_SESSION_PARTICIPANTS_UPDATE',
        args,
        (data) => {
          if (disposed || !sessionId) {
            return;
          }
          const next = Array.isArray(data?.participants) ? data.participants : [];
          participants = next;
          const validIds = new Set(next.map((participant) => participant.user_id));
          let changed = false;
          for (const id of [...speaking]) {
            if (!validIds.has(id)) {
              speaking.delete(id);
              changed = true;
            }
          }
          if (changed) {
            speaking = new Set(speaking);
          }
          emit();
        },
      ),
      subscribeRawEvent<{session_id?: string, user_id?: string}>(
        sdk,
        'VOICE_SESSION_SPEAKING_START',
        args,
        (data) => {
          if (disposed || !sessionId || typeof data?.user_id !== 'string') {
            return;
          }
          if (!speaking.has(data.user_id)) {
            speaking = new Set(speaking);
            speaking.add(data.user_id);
            emit();
          }
        },
      ),
      subscribeRawEvent<{session_id?: string, user_id?: string}>(
        sdk,
        'VOICE_SESSION_SPEAKING_STOP',
        args,
        (data) => {
          if (disposed || !sessionId || typeof data?.user_id !== 'string') {
            return;
          }
          if (speaking.has(data.user_id)) {
            speaking = new Set(speaking);
            speaking.delete(data.user_id);
            emit();
          }
        },
      ),
    );
    emit();
  };

  const probe = async (): Promise<void> => {
    if (disposed || probing || sessionId !== null) {
      return;
    }
    probing = true;
    lastProbeAt = Date.now();
    try {
      const caps = await sendRawCommand<VoiceCapabilitiesResponse>(sdk, 'GET_VOICE_CAPABILITIES', undefined, 2000);
      if (disposed || !caps?.available || !caps?.connected) {
        return;
      }
      const started = await sendRawCommand<StartVoiceSessionResponse>(sdk, 'START_VOICE_SESSION', undefined, 2500);
      if (disposed || !started?.session_id) {
        return;
      }
      attachSession(started);
      log?.(`← START_VOICE_SESSION ${started.channel_id} (${started.participants?.length ?? 0} participants, spatial=${String(Boolean(started.capabilities?.spatial?.available))})`);
    } catch (error) {
      log?.(`VOICE_SESSION skipped: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      probing = false;
    }
  };

  return {
    start: probe,
    reprobeIfInactive: async () => {
      if (disposed || sessionId !== null || Date.now() - lastProbeAt < PROBE_COOLDOWN_MS) {
        return;
      }
      await probe();
    },
    stop: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      teardownSubscriptions();
      onChange(INITIAL_VOICE_SESSION_STATE);
    },
  };
}
