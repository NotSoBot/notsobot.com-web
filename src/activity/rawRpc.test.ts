import { afterEach, describe, expect, it, vi } from 'vitest';

import { parseFrameMessage, RawRpcError, sendRawCommand, subscribeRawEvent } from './rawRpc';


function answer(frame: Record<string, unknown>, origin: string = 'https://discord.com', source: Window | null = window.parent) {
  window.dispatchEvent(new MessageEvent('message', {data: [1, frame], origin, source}));
}

function fakeSourceSdk() {
  const posted: Array<{frame: Record<string, unknown>, origin: string}> = [];
  const sdk = {
    sourceOrigin: 'https://discord.com',
    source: {
      postMessage: (msg: unknown, origin: string) => {
        const tuple = msg as [number, Record<string, unknown>];
        posted.push({frame: tuple[1], origin});
      },
    },
  };
  return {sdk, posted};
}

function fakeCommandSdk() {
  const sent: Array<{cmd: string, args?: unknown, evt?: string}> = [];
  const sdk = {
    sendCommand: (payload: {cmd: string, args?: unknown, evt?: string}) => {
      sent.push(payload);
      return new Promise(() => undefined);
    },
  };
  return {sdk, sent};
}


describe('parseFrameMessage', () => {
  it('parses [1, frame] and ignores invalid opcodes or shapes', () => {
    expect(parseFrameMessage([1, {cmd: 'GET_CONTEXT', nonce: '1', data: {platform: 'desktop'}}])).toEqual({
      cmd: 'GET_CONTEXT',
      evt: undefined,
      nonce: '1',
      data: {platform: 'desktop'},
    });
    expect(parseFrameMessage([0, {cmd: 'GET_CONTEXT'}])).toBeNull();
    expect(parseFrameMessage({cmd: 'GET_CONTEXT'})).toBeNull();
    expect(parseFrameMessage([1, null])).toBeNull();
  });
});


describe('sendRawCommand', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('sends via sdk.source with nonce correlation and resolves with response data', async () => {
    const { sdk, posted } = fakeSourceSdk();
    const promise = sendRawCommand<{enabled: boolean}>(sdk, 'SET_AUDIO_SESSION_TYPE', {type: 'ambient'});
    expect(posted).toHaveLength(1);
    const nonce = posted[0].frame.nonce as string;
    expect(typeof nonce).toBe('string');
    expect(posted[0].frame).toMatchObject({cmd: 'SET_AUDIO_SESSION_TYPE', args: {type: 'ambient'}});

    // Mismatched nonce is ignored
    answer({cmd: 'SET_AUDIO_SESSION_TYPE', evt: null, nonce: 'wrong-nonce', data: {enabled: false}});
    // Matching nonce resolves
    answer({cmd: 'SET_AUDIO_SESSION_TYPE', evt: null, nonce, data: {enabled: true}});
    await expect(promise).resolves.toEqual({enabled: true});
  });

  it('falls back to sdk.sendCommand when sdk.source is absent', async () => {
    const { sdk, sent } = fakeCommandSdk();
    const promise = sendRawCommand<{platform: string}>(sdk, 'GET_CONTEXT');
    expect(sent).toEqual([{cmd: 'GET_CONTEXT'}]);
    answer({cmd: 'GET_CONTEXT', evt: null, data: {platform: 'desktop'}});
    await expect(promise).resolves.toEqual({platform: 'desktop'});
  });

  it('rejects with RawRpcError on ERROR event', async () => {
    const { sdk, posted } = fakeSourceSdk();
    const promise = sendRawCommand(sdk, 'SET_AUDIO_SESSION_TYPE', {type: 'ambient'});
    const nonce = posted[0].frame.nonce as string;
    answer({cmd: 'SET_AUDIO_SESSION_TYPE', evt: 'ERROR', nonce, data: {code: 4002, message: 'Unsupported command'}});
    await expect(promise).rejects.toBeInstanceOf(RawRpcError);
    await expect(promise).rejects.toMatchObject({code: 4002, message: 'Unsupported command'});
  });

  it('ignores disallowed origins and rejects on timeout', async () => {
    vi.useFakeTimers();
    const { sdk, posted } = fakeSourceSdk();
    const promise = sendRawCommand(sdk, 'GET_CONTEXT', undefined, 500);
    const nonce = posted[0].frame.nonce as string;
    answer({cmd: 'GET_CONTEXT', evt: null, nonce, data: {ok: true}}, 'https://evil.example');
    vi.advanceTimersByTime(500);
    await expect(promise).rejects.toMatchObject({message: 'GET_CONTEXT timed out'});
  });
});


describe('subscribeRawEvent', () => {
  it('subscribes, dispatches matching events (with optional session_id filter), and unsubscribes on dispose', () => {
    const { sdk, posted } = fakeSourceSdk();
    const received: Array<Record<string, unknown>> = [];
    const unsub = subscribeRawEvent(sdk, 'VOICE_SESSION_SPEAKING_START', {session_id: 's1'}, (data) => {
      received.push(data);
    });

    expect(posted[0].frame).toMatchObject({cmd: 'SUBSCRIBE', evt: 'VOICE_SESSION_SPEAKING_START', args: {session_id: 's1'}});

    answer({cmd: 'DISPATCH', evt: 'VOICE_SESSION_SPEAKING_START', data: {session_id: 's2', user_id: '999'}});
    answer({cmd: 'DISPATCH', evt: 'VOICE_SESSION_SPEAKING_START', data: {session_id: 's1', user_id: '123'}});
    expect(received).toEqual([{session_id: 's1', user_id: '123'}]);

    unsub();
    expect(posted[1].frame).toMatchObject({cmd: 'UNSUBSCRIBE', evt: 'VOICE_SESSION_SPEAKING_START', args: {session_id: 's1'}});

    answer({cmd: 'DISPATCH', evt: 'VOICE_SESSION_SPEAKING_START', data: {session_id: 's1', user_id: '456'}});
    expect(received).toHaveLength(1);
  });
});
