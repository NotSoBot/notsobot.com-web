import { describe, expect, it, vi } from 'vitest';

import type { ActivityVoiceSessionState } from './shell';
import { createVoiceSessionController, INITIAL_VOICE_SESSION_STATE } from './voiceSession';


function createFakeRpcSdk() {
  const posted: Array<{frame: Record<string, unknown>}> = [];
  const sdk = {
    sourceOrigin: 'https://discord.com',
    source: {
      postMessage: (msg: unknown) => {
        const tuple = msg as [number, Record<string, unknown>];
        posted.push({frame: tuple[1]});
      },
    },
  };
  const reply = (cmd: string, data: Record<string, unknown>, evt: string | null = null) => {
    const req = [...posted].reverse().find((item) => item.frame.cmd === cmd);
    window.dispatchEvent(new MessageEvent('message', {
      data: [1, {cmd, evt, nonce: req?.frame.nonce, data}],
      origin: 'https://discord.com',
      source: window.parent,
    }));
  };
  const dispatch = (evt: string, data: Record<string, unknown>) => {
    window.dispatchEvent(new MessageEvent('message', {
      data: [1, {cmd: 'DISPATCH', evt, data}],
      origin: 'https://discord.com',
      source: window.parent,
    }));
  };
  return {sdk, posted, reply, dispatch};
}


describe('createVoiceSessionController', () => {
  it('starts a session, tracks participants and speaking events, and stops cleanly', async () => {
    const { sdk, posted, reply, dispatch } = createFakeRpcSdk();
    const states: Array<ActivityVoiceSessionState> = [];
    const controller = createVoiceSessionController(sdk, (state) => states.push(state));

    const startPromise = controller.start();
    reply('GET_VOICE_CAPABILITIES', {available: true, connected: true, spatial: {available: false}});
    await vi.waitFor(() => expect(posted.some((item) => item.frame.cmd === 'START_VOICE_SESSION')).toBe(true));

    reply('START_VOICE_SESSION', {
      session_id: 'vs-1',
      channel_id: 'ch-1',
      capabilities: {available: true, connected: true, spatial: {available: false}},
      participants: [
        {user_id: '111', username: 'alice', global_name: null, avatar: null, mute: false, deaf: false, self_mute: false, self_deaf: false, self_video: false},
        {user_id: '222', username: 'bob', global_name: null, avatar: null, mute: false, deaf: false, self_mute: true, self_deaf: false, self_video: false},
      ],
    });
    await startPromise;

    expect(states.at(-1)).toMatchObject({
      active: true,
      sessionId: 'vs-1',
      channelId: 'ch-1',
      speakingUserIds: [],
      spatialAvailable: false,
    });

    dispatch('VOICE_SESSION_SPEAKING_START', {session_id: 'vs-1', user_id: '111'});
    expect(states.at(-1)?.speakingUserIds).toEqual(['111']);

    // Removing participant 111 also clears their speaking state
    dispatch('VOICE_SESSION_PARTICIPANTS_UPDATE', {
      session_id: 'vs-1',
      participants: [
        {user_id: '222', username: 'bob', global_name: null, avatar: null, mute: false, deaf: false, self_mute: true, self_deaf: false, self_video: false},
      ],
    });
    expect(states.at(-1)?.speakingUserIds).toEqual([]);
    expect(states.at(-1)?.participants.map((p) => p.user_id)).toEqual(['222']);

    dispatch('VOICE_SESSION_SPEAKING_START', {session_id: 'vs-1', user_id: '222'});
    expect(states.at(-1)?.speakingUserIds).toEqual(['222']);
    dispatch('VOICE_SESSION_SPEAKING_STOP', {session_id: 'vs-1', user_id: '222'});
    expect(states.at(-1)?.speakingUserIds).toEqual([]);

    controller.stop();
    expect(posted.some((item) => item.frame.cmd === 'STOP_VOICE_SESSION')).toBe(true);
    expect(states.at(-1)).toEqual(INITIAL_VOICE_SESSION_STATE);
  });

  it('no-ops gracefully when voice is unavailable or refused', async () => {
    const { sdk, reply } = createFakeRpcSdk();
    const states: Array<ActivityVoiceSessionState> = [];
    const controller = createVoiceSessionController(sdk, (state) => states.push(state));

    const startPromise = controller.start();
    reply('GET_VOICE_CAPABILITIES', {code: 4002, message: 'Only a Conjuring app'}, 'ERROR');
    await startPromise;
    expect(states).toEqual([]);

    controller.stop();
  });
});
