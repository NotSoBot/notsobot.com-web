import { useSyncExternalStore } from 'react';

import type { ActivityVoiceParticipant, ActivityVoiceSessionState } from '@/activity/shell';


const EMPTY_STATE: ActivityVoiceSessionState = {
  active: false,
  sessionId: null,
  channelId: null,
  participants: [],
  speakingUserIds: [],
  spatialAvailable: false,
};

let currentState: ActivityVoiceSessionState = EMPTY_STATE;
let speakingSet: ReadonlySet<string> = new Set();
let participantMap: ReadonlyMap<string, ActivityVoiceParticipant> = new Map();
const listeners = new Set<() => void>();

export function getLocalVoiceSession(): ActivityVoiceSessionState {
  return currentState;
}

export function setLocalVoiceSession(next: ActivityVoiceSessionState | null): void {
  const normalized = next ?? EMPTY_STATE;
  if (currentState === normalized) {
    return;
  }
  currentState = normalized;
  speakingSet = new Set(normalized.speakingUserIds);
  participantMap = new Map(normalized.participants.map((participant) => [participant.user_id, participant]));
  listeners.forEach((listener) => listener());
}

export function subscribeVoiceSession(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useVoiceSession(): ActivityVoiceSessionState {
  return useSyncExternalStore(subscribeVoiceSession, getLocalVoiceSession, () => EMPTY_STATE);
}

export function useIsUserSpeaking(userId: string): boolean {
  return useSyncExternalStore(
    subscribeVoiceSession,
    () => speakingSet.has(userId),
    () => false,
  );
}

export function useVoiceParticipant(userId: string): ActivityVoiceParticipant | null {
  return useSyncExternalStore(
    subscribeVoiceSession,
    () => participantMap.get(userId) ?? null,
    () => null,
  );
}
