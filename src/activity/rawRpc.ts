// Raw Discord RPC transport over `postMessage` (`[1, frame]`) for commands and events not yet present in
// `@discord/embedded-app-sdk@2.5.0`'s compiled `Commands` / `Events` schemas (which drop unknown responses/events).

const FRAME_OPCODE = 1;
const ERROR_EVENT = 'ERROR';
const DISPATCH_CMD = 'DISPATCH';
const DEFAULT_TIMEOUT_MS = 10_000;

// `@discord/embedded-app-sdk` `Discord.mjs` `getAllowedOrigins`
export const ALLOWED_ORIGINS: ReadonlySet<string> = new Set([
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
  if (typeof window === 'undefined') {
    return false;
  }
  const host = window.location.hostname;
  return host === 'localhost' || host.endsWith('.localhost');
}

export function isAllowedOrigin(origin: string): boolean {
  if (origin === 'null') {
    return isLocalhost();
  }
  if (typeof window !== 'undefined' && origin === window.location.origin) {
    return true;
  }
  return ALLOWED_ORIGINS.has(origin);
}

export class RawRpcError extends Error {
  code: number | null;

  constructor(code: number | null, message: string) {
    super(message);
    this.name = 'RawRpcError';
    this.code = code;
  }
}

interface SdkTransportFields {
  source?: {
    postMessage: (message: unknown, targetOrigin: string, transfer?: Array<Transferable>) => void,
  } | null,
  sourceOrigin?: string,
  sendCommand?: (payload: {cmd: string, args?: unknown, evt?: string}) => Promise<unknown>,
}

function nextNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `nsb-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function dispatchPayload(
  sdk: unknown,
  payload: {cmd: string, args?: unknown, evt?: string},
): {nonce: string | null} {
  const fields = sdk as SdkTransportFields | null;
  if (fields?.source && typeof fields.source.postMessage === 'function' && typeof fields.sourceOrigin === 'string') {
    const nonce = nextNonce();
    fields.source.postMessage([FRAME_OPCODE, {...payload, nonce}], fields.sourceOrigin);
    return {nonce};
  }
  if (typeof fields?.sendCommand === 'function') {
    // Promise may never settle for commands outside SDK's compiled schema.
    fields.sendCommand(payload).catch(() => undefined);
    return {nonce: null};
  }
  throw new RawRpcError(null, 'Discord SDK transport is unavailable');
}

export function parseFrameMessage(message: unknown): {
  cmd?: unknown,
  evt?: unknown,
  nonce?: unknown,
  data: Record<string, unknown>,
} | null {
  if (!Array.isArray(message) || message[0] !== FRAME_OPCODE) {
    return null;
  }
  const frame = message[1] as {cmd?: unknown, evt?: unknown, nonce?: unknown, data?: unknown} | null;
  if (!frame || typeof frame !== 'object') {
    return null;
  }
  const data = (frame.data && typeof frame.data === 'object') ? frame.data as Record<string, unknown> : {};
  return {cmd: frame.cmd, evt: frame.evt, nonce: frame.nonce, data};
}

function expectedSource(): Window | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return (window.parent as Window & {opener?: Window | null}).opener ?? window.parent;
}

function isTrustedRpcEvent(event: MessageEvent): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const source = expectedSource();
  if (event.source !== source && event.source !== window.parent) {
    return false;
  }
  return isAllowedOrigin(event.origin);
}

/**
 * Sends a raw Discord RPC command and waits for its matching `[1, frame]` response over `postMessage`.
 */
export function sendRawCommand<T = Record<string, unknown>>(
  sdk: unknown,
  cmd: string,
  args?: unknown,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<T> {
  if (typeof window === 'undefined') {
    return Promise.reject(new RawRpcError(null, `${cmd} unavailable outside browser`));
  }
  return new Promise<T>((resolve, reject) => {
    let settled = false;
    let expectedNonce: string | null = null;
    let timer: number | undefined;

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (settled || !isTrustedRpcEvent(event)) {
        return;
      }
      const frame = parseFrameMessage(event.data);
      if (!frame || frame.cmd !== cmd) {
        return;
      }
      if (expectedNonce !== null && frame.nonce !== undefined && frame.nonce !== null && frame.nonce !== expectedNonce) {
        return;
      }
      settled = true;
      cleanup();
      if (frame.evt === ERROR_EVENT) {
        const code = (typeof frame.data.code === 'number') ? frame.data.code : null;
        reject(new RawRpcError(code, String(frame.data.message ?? `${cmd} failed`)));
        return;
      }
      resolve(frame.data as T);
    };

    window.addEventListener('message', onMessage);
    timer = window.setTimeout(() => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      reject(new RawRpcError(null, `${cmd} timed out`));
    }, timeoutMs);

    try {
      const payload: {cmd: string, args?: unknown} = (args === undefined) ? {cmd} : {cmd, args};
      expectedNonce = dispatchPayload(sdk, payload).nonce;
    } catch (error) {
      settled = true;
      cleanup();
      reject(error instanceof RawRpcError ? error : new RawRpcError(null, error instanceof Error ? error.message : String(error)));
    }
  });
}

/**
 * Subscribes to a raw Discord RPC `DISPATCH` event over `postMessage`.
 * Returns an unsubscribe function that removes the listener and sends `UNSUBSCRIBE`.
 */
export function subscribeRawEvent<T = Record<string, unknown>>(
  sdk: unknown,
  evt: string,
  args: unknown,
  listener: (data: T) => void,
): () => void {
  if (typeof window === 'undefined') {
    return () => undefined;
  }
  let active = true;
  const sessionFilter = (args && typeof args === 'object' && typeof (args as {session_id?: unknown}).session_id === 'string')
    ? (args as {session_id: string}).session_id
    : null;

  const onMessage = (event: MessageEvent) => {
    if (!active || !isTrustedRpcEvent(event)) {
      return;
    }
    const frame = parseFrameMessage(event.data);
    if (!frame || frame.cmd !== DISPATCH_CMD || frame.evt !== evt) {
      return;
    }
    if (sessionFilter !== null && typeof frame.data.session_id === 'string' && frame.data.session_id !== sessionFilter) {
      return;
    }
    listener(frame.data as T);
  };

  window.addEventListener('message', onMessage);
  try {
    const payload: {cmd: string, evt: string, args?: unknown} = (args === undefined)
      ? {cmd: 'SUBSCRIBE', evt}
      : {cmd: 'SUBSCRIBE', evt, args};
    dispatchPayload(sdk, payload);
  } catch {
    window.removeEventListener('message', onMessage);
    active = false;
    return () => undefined;
  }

  return () => {
    if (!active) {
      return;
    }
    active = false;
    window.removeEventListener('message', onMessage);
    try {
      const payload: {cmd: string, evt: string, args?: unknown} = (args === undefined)
        ? {cmd: 'UNSUBSCRIBE', evt}
        : {cmd: 'UNSUBSCRIBE', evt, args};
      dispatchPayload(sdk, payload);
    } catch {
      // ignore teardown errors
    }
  };
}
