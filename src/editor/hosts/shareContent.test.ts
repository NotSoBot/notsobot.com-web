import { afterEach, describe, expect, it, vi } from 'vitest';

import { nsbPageUrl } from '../nsbLinks';
import { renderAttachment, SHARE_CONTENT_MAX_DATA, shareContent, shareContentAnswer, ShareContentError, shareContentFilename } from './shareContent';


function answer(frame: Record<string, unknown>, origin: string = 'https://discord.com', source: Window | null = window.parent) {
  window.dispatchEvent(new MessageEvent('message', {data: [1, frame], origin, source}));
}

function fakeSdk() {
  const sent: Array<{cmd: string, args: unknown}> = [];
  // like the sdk's: a promise that never settles for a command it doesn't know
  const sdk = {sendCommand: (payload: {cmd: string, args: unknown}) => {
    sent.push(payload);
    return new Promise(() => undefined);
  }};
  return {sdk, sent};
}


describe('shareContentAnswer', () => {
  it('reads a SHARE_CONTENT reply and an error for it', () => {
    expect(shareContentAnswer([1, {cmd: 'SHARE_CONTENT', evt: null, data: {success: true}}])).toEqual({error: false, data: {success: true}});
    expect(shareContentAnswer([1, {cmd: 'SHARE_CONTENT', evt: 'ERROR', data: {code: 4000, message: 'no'}}])).toEqual({error: true, data: {code: 4000, message: 'no'}});
  });

  it('ignores other commands, opcodes and shapes', () => {
    expect(shareContentAnswer([1, {cmd: 'SHARE_LINK', data: {}}])).toBeNull();
    expect(shareContentAnswer([0, {cmd: 'SHARE_CONTENT'}])).toBeNull();
    expect(shareContentAnswer({cmd: 'SHARE_CONTENT'})).toBeNull();
    expect(shareContentAnswer([1, null])).toBeNull();
  });
});


describe('shareContent', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('sends SHARE_CONTENT and resolves with what Discord answered, the sdk’s own promise never does', async () => {
    const { sdk, sent } = fakeSdk();
    const shared = shareContent(sdk, {content: 'Made with /editor'});
    expect(sent).toEqual([{cmd: 'SHARE_CONTENT', args: {content: 'Made with /editor'}}]);
    answer({cmd: 'SHARE_CONTENT', evt: null, nonce: 'n', data: {success: true, didCopyLink: false, didSendMessage: true}});
    await expect(shared).resolves.toEqual({success: true, didCopyLink: false, didSendMessage: true});
  });

  it('rejects with the code when Discord refuses it (a classic launch, not a frame)', async () => {
    const { sdk } = fakeSdk();
    const shared = shareContent(sdk, {content: 'x'});
    answer({cmd: 'SHARE_CONTENT', evt: 'ERROR', data: {code: 4002, message: 'Command not available for this application'}});
    await expect(shared).rejects.toBeInstanceOf(ShareContentError);
    await expect(shared).rejects.toMatchObject({code: 4002});
  });

  it('only takes Discord’s origins', async () => {
    vi.useFakeTimers();
    const { sdk } = fakeSdk();
    const shared = shareContent(sdk, {content: 'x'}, 1000);
    answer({cmd: 'SHARE_CONTENT', evt: null, data: {success: true, didCopyLink: false, didSendMessage: true}}, 'https://evil.example');
    vi.advanceTimersByTime(1000);
    // the forged "sent" was ignored: it ran out as closed
    await expect(shared).resolves.toEqual({success: false, didCopyLink: false, didSendMessage: false});
  });

  it('counts an answer that never comes as closed', async () => {
    vi.useFakeTimers();
    const { sdk } = fakeSdk();
    const shared = shareContent(sdk, {content: 'x'}, 1000);
    vi.advanceTimersByTime(1000);
    await expect(shared).resolves.toMatchObject({didSendMessage: false});
  });

  it('rejects null origin on non-localhost and messages from non-parent windows', async () => {
    vi.useFakeTimers();
    const origLocation = window.location;
    try {
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: {...origLocation, hostname: 'notsobot.com', origin: 'https://notsobot.com'},
      });
      const { sdk } = fakeSdk();
      const shared = shareContent(sdk, {content: 'x'}, 1000);
      answer({cmd: 'SHARE_CONTENT', evt: null, data: {success: true}}, 'null', window.parent);
      answer({cmd: 'SHARE_CONTENT', evt: null, data: {success: true}}, 'https://discord.com', null);
      vi.advanceTimersByTime(1000);
      await expect(shared).resolves.toEqual({success: false, didCopyLink: false, didSendMessage: false});
    } finally {
      Object.defineProperty(window, 'location', {configurable: true, value: origLocation});
    }
  });
});


describe('shareContentFilename', () => {
  it('keeps short names and the extension of long ones', () => {
    expect(shareContentFilename('cat.mp4')).toBe('cat.mp4');
    const long = `${'a'.repeat(100)}.webm`;
    expect(shareContentFilename(long)).toHaveLength(64);
    expect(shareContentFilename(long).endsWith('.webm')).toBe(true);
  });
});


describe('renderAttachment', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('skips types Discord’s dialog won’t take without fetching', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    await expect(renderAttachment('https://cdn.nsb.gg/a.mp3', 'a.mp3', 'audio/mpeg')).resolves.toBeNull();
    await expect(renderAttachment('https://cdn.nsb.gg/a.mov', 'a.mov', 'video/quicktime')).resolves.toBeNull();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('is base64 of the bytes, null past the data limit', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array([137, 80, 78, 71]))));
    await expect(renderAttachment('https://cdn.nsb.gg/a.png', 'a.png', 'image/png')).resolves.toEqual({data: 'iVBORw==', filename: 'a.png', content_type: 'image/png'});
    const tooBig = new Uint8Array(SHARE_CONTENT_MAX_DATA / 4 * 3 + 3);
    vi.stubGlobal('fetch', vi.fn(async () => new Response(tooBig)));
    await expect(renderAttachment('https://cdn.nsb.gg/a.png', 'a.png', 'image/png')).resolves.toBeNull();
  });

  it('aborts oversize downloads upfront using Content-Length without buffering body', async () => {
    const cancel = vi.fn(async () => undefined);
    const arrayBuffer = vi.fn();
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      headers: new Headers({'content-length': String(SHARE_CONTENT_MAX_DATA)}),
      body: {cancel},
      arrayBuffer,
    })));
    await expect(renderAttachment('https://cdn.nsb.gg/big.png', 'big.png', 'image/png')).resolves.toBeNull();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(arrayBuffer).not.toHaveBeenCalled();
  });
});


describe('nsbPageUrl', () => {
  it('is the file’s nsb.gg page, never the cdn’s link', () => {
    expect(nsbPageUrl('https://cdn.nsb.gg/AbC123.mp4')).toBe('https://nsb.gg/AbC123');
    expect(nsbPageUrl('https://cdn.nsb.gg/AbC123.mp4', {share: 'true'})).toBe('https://nsb.gg/AbC123?share=true');
    expect(nsbPageUrl('https://cdn.nsb.gg/AbC123.mp4', {download: 'true'})).toBe('https://nsb.gg/AbC123?download=true');
  });

  it('is null for anything that isn’t one of the cdn’s files', () => {
    expect(nsbPageUrl('https://example.com/AbC123.mp4')).toBeNull();
    expect(nsbPageUrl('https://cdn.nsb.gg/assets/tags/1/2.png')).toBeNull();
    expect(nsbPageUrl('https://cdn.nsb.gg/')).toBeNull();
    expect(nsbPageUrl('not a url')).toBeNull();
  });
});
