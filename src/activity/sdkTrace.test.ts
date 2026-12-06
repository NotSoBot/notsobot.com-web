import { describe, expect, it } from 'vitest';

import { activityLog } from '@/editor/activityLog';
import { describeSdkMessage, traceStart } from './sdkTrace';


describe('describeSdkMessage', () => {
  it('names the opcode and the handshake’s fields', () => {
    expect(describeSdkMessage([0, {v: 1, encoding: 'json', client_id: '1', frame_id: 'f-1', sdk_version: '2.5.0'}]))
      .toBe('HANDSHAKE v=1 frame_id=f-1 sdk_version=2.5.0');
  });

  it('keeps a CLOSE’s code and message: why Discord refused', () => {
    expect(describeSdkMessage([2, {code: 4000, message: 'Already connected'}])).toBe('CLOSE code=4000 message=Already connected');
  });

  it('never logs a frame’s arguments (authenticate carries the access token)', () => {
    const line = describeSdkMessage([1, {cmd: 'AUTHENTICATE', nonce: 'n', args: {access_token: 'secret-token'}}]);
    expect(line).toBe('FRAME cmd=AUTHENTICATE evt=undefined');
    expect(line).not.toContain('secret-token');
  });

  it('keeps an error answer’s code and message', () => {
    expect(describeSdkMessage([1, {cmd: 'AUTHORIZE', evt: 'ERROR', data: {code: 4006, message: 'Not authenticated or invalid scope'}}]))
      .toBe('FRAME cmd=AUTHORIZE evt=ERROR code=4006 message=Not authenticated or invalid scope');
  });

  it('lists only the keys of a HELLO or anything unknown', () => {
    expect(describeSdkMessage([3, {frame_id: 'f-1', platform: 'desktop'}])).toBe('HELLO keys=frame_id,platform');
    expect(describeSdkMessage('hi')).toBe('not an SDK message (string)');
  });
});

describe('traceStart', () => {
  it('logs privacy-safe query facts without exposing raw custom_id or referrer_id', () => {
    activityLog.clear();
    const originalUrl = window.location.href;
    window.history.replaceState(null, '', '/?frame_id=f-1&platform=desktop&surface=1&referrer_id=123456789012345678&custom_id=invite:secretCode99');
    try {
      traceStart('https://discord.com/');
      const snapshot = activityLog.getSnapshot();
      const line = snapshot[snapshot.length - 1]?.text ?? '';
      expect(line).toContain('surface=1');
      expect(line).toContain('referrer_id=snowflake');
      expect(line).toContain('custom_id=present(19)');
      expect(line).not.toContain('123456789012345678');
      expect(line).not.toContain('secretCode99');
    } finally {
      window.history.replaceState(null, '', originalUrl);
      activityLog.clear();
    }
  });

  it('flags invalid referrer_id length without logging its value', () => {
    activityLog.clear();
    const originalUrl = window.location.href;
    window.history.replaceState(null, '', '/?frame_id=f-1&platform=desktop&referrer_id=app_launcher');
    try {
      traceStart('');
      const snapshot = activityLog.getSnapshot();
      const line = snapshot[snapshot.length - 1]?.text ?? '';
      expect(line).toContain('referrer_id=invalid(12)');
      expect(line).not.toContain('app_launcher');
    } finally {
      window.history.replaceState(null, '', originalUrl);
      activityLog.clear();
    }
  });
});
