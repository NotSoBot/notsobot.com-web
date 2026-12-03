// Discord's `SHARE_CONTENT` RPC command and the render share's other pieces.
//
// `SHARE_CONTENT` isn't in any published embedded-app-sdk (2.5.0, 3.0.0-beta.4): it's read from Discord's own client
// (discord-webarchive, web.ab385e8d0b568060.js ~2070038, 2026-11-28). It opens a dialog where they send the render as
// their own message with the file attached (no `authenticate`, the embedded scope is enough). Only in a frame (an App
// Channel): a classic Activity launch answers "Command not available for this application".
//
// The sdk sends it fine, but drops the answer: its response and error schemas only take commands it knows
// (`nativeEnumType(Commands)`), so the promise `sendCommand` gives back never settles. The answer is read here instead,
// from the same window messages, by its `cmd` (one share at a time: the render panel's button waits for it).

// what the client takes (its `Ba` byte checks): anything else is refused, so it isn't tried
export const SHARE_CONTENT_TYPES: ReadonlySet<string> = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'video/mp4', 'video/webm']);
// the client's limit on an attachment's base64 `data` (14e6 characters), about 10.5 MB of file. Their upload limit is
// checked too, past it Discord answers with an error and the share moves on to the next way
export const SHARE_CONTENT_MAX_DATA = 14_000_000;
// the client cuts a name to 48 characters (and its extension comes from the type), 64 is what it accepts
const SHARE_CONTENT_FILENAME_LENGTH = 64;
// the dialog stays open as long as they like, but an answer that never comes (a client without the command that says
// nothing) can't keep the button spinning forever
const SHARE_CONTENT_WAIT = 5 * 60 * 1000;

const SHARE_CONTENT = 'SHARE_CONTENT';
const FRAME_OPCODE = 1;
const ERROR_EVENT = 'ERROR';
// the sdk's own list (Discord.mjs `getAllowedOrigins`)
const ALLOWED_ORIGINS: ReadonlySet<string> = new Set([
  'https://discord.com',
  'https://discordapp.com',
  'https://ptb.discord.com',
  'https://ptb.discordapp.com',
  'https://canary.discord.com',
  'https://canary.discordapp.com',
  'https://staging.discord.co',
  'https://pax.discord.com',
]);

function isLocalhost(): boolean {
  const host = window.location.hostname;
  return host === 'localhost' || host.endsWith('.localhost');
}

function isAllowedOrigin(origin: string): boolean {
  if (origin === 'null') {
    return isLocalhost();
  }
  return origin === window.location.origin || ALLOWED_ORIGINS.has(origin);
}

export interface ShareContentAttachment {
  // base64, without a `data:` prefix
  data: string,
  filename: string,
  content_type: string,
}

export interface ShareContentArgs {
  content: string,
  custom_id?: string,
  attachments?: Array<ShareContentAttachment>,
  preview_title?: string,
  preview_subtitle?: string,
}

export interface ShareContentResult {
  success: boolean,
  didCopyLink: boolean,
  didSendMessage: boolean,
}

export class ShareContentError extends Error {
  code: number | null;

  constructor(code: number | null, message: string) {
    super(message);
    this.code = code;
  }
}

// the sdk's `sendCommand` is private in its types, there at runtime
interface CommandSender {
  sendCommand: (payload: {cmd: string, args: unknown}) => Promise<unknown>,
}

// `[1, {cmd: 'SHARE_CONTENT', evt, data}]` from Discord, null for anything else
export function shareContentAnswer(message: unknown): {error: boolean, data: Record<string, unknown>} | null {
  if (!Array.isArray(message) || message[0] !== FRAME_OPCODE) {
    return null;
  }
  const frame = message[1] as {cmd?: unknown, evt?: unknown, data?: unknown} | null;
  if (!frame || frame.cmd !== SHARE_CONTENT) {
    return null;
  }
  const data = (frame.data && typeof frame.data === 'object') ? frame.data as Record<string, unknown> : {};
  return {error: frame.evt === ERROR_EVENT, data};
}

// Opens Discord's share dialog. Resolves with what they did (`didSendMessage: false` when they closed it), rejects with
// a `ShareContentError` when Discord refused it (not a frame, a file over their limit, a type it won't take)
export function shareContent(sdk: unknown, args: ShareContentArgs, wait: number = SHARE_CONTENT_WAIT): Promise<ShareContentResult> {
  return new Promise((resolve, reject) => {
    let timer: number | undefined;
    const done = () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timer);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent || !isAllowedOrigin(event.origin)) {
        return;
      }
      const answer = shareContentAnswer(event.data);
      if (answer === null) {
        return;
      }
      done();
      if (answer.error) {
        const code = (typeof answer.data.code === 'number') ? answer.data.code : null;
        reject(new ShareContentError(code, String(answer.data.message ?? 'SHARE_CONTENT failed')));
        return;
      }
      resolve({
        success: answer.data.success === true,
        didCopyLink: answer.data.didCopyLink === true,
        didSendMessage: answer.data.didSendMessage === true,
      });
    };
    window.addEventListener('message', onMessage);
    timer = window.setTimeout(() => {
      done();
      resolve({success: false, didCopyLink: false, didSendMessage: false});
    }, wait);
    try {
      // its own promise never settles (see the top), only a send that throws matters
      (sdk as CommandSender).sendCommand({cmd: SHARE_CONTENT, args}).catch(() => undefined);
    } catch (error) {
      done();
      reject(new ShareContentError(null, (error instanceof Error) ? error.message : String(error)));
    }
  });
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  // in pieces, `String.fromCharCode(...all)` overflows the stack on a big file
  for (let start = 0; start < bytes.length; start += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
  }
  return btoa(binary);
}

export function shareContentFilename(filename: string): string {
  if (filename.length <= SHARE_CONTENT_FILENAME_LENGTH) {
    return filename;
  }
  const dot = filename.lastIndexOf('.');
  const extension = (0 < dot && filename.length - dot <= 9) ? filename.slice(dot) : '';
  return filename.slice(0, SHARE_CONTENT_FILENAME_LENGTH - extension.length) + extension;
}

// The render as a `SHARE_CONTENT` attachment, null when Discord wouldn't take it (its type, or past the data limit) so
// the share goes straight to the next way. `url` is fetched through the Activity's `/cdn-nsb-gg` mapping (patchUrlMappings)
const SHARE_CONTENT_MAX_BYTES = Math.floor(SHARE_CONTENT_MAX_DATA / 4) * 3;

export async function renderAttachment(url: string, filename: string, mimetype: string): Promise<ShareContentAttachment | null> {
  if (!SHARE_CONTENT_TYPES.has(mimetype)) {
    return null;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`cdn answered ${response.status}`);
  }
  const rawLength = response.headers.get('content-length');
  const contentLength = rawLength !== null ? Number(rawLength) : NaN;
  if (Number.isFinite(contentLength) && SHARE_CONTENT_MAX_BYTES < contentLength) {
    await response.body?.cancel();
    return null;
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  // base64 is 4 characters for every 3 bytes
  if (SHARE_CONTENT_MAX_DATA < Math.ceil(bytes.length / 3) * 4) {
    return null;
  }
  return {data: bytesToBase64(bytes), filename: shareContentFilename(filename), content_type: mimetype};
}
