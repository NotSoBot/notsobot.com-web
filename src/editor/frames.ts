// The Activity socket's and notsogames.com's socket's frames (the api's utilities/tools/activity/frames.py). Every frame
// is a json object `{op, d, t?}`: `op` what kind of frame (`SocketOpcodes`), `t` the event's or command's name in
// UPPER_SNAKE (events and commands only), `d` its payload.
//
//   → {op: 2, d: {token, ...}}               IDENTIFY, the first frame
//   → {op: 1, d: null}                       HEARTBEAT
//   → {op: 3, t: 'GAME_JOIN', d: {room_id}}  COMMAND
//   ← {op: 0, t: 'GAME_READY', d: {...}}     EVENT
//   ← {op: 11, d: {now}}                     HEARTBEAT_ACK
//
// Everything past ./room.ts goes by the internal names, with the fields flat beside them: `{op: 'game_join', room_id}`
// out, `{t: 'game.ready', ...}` in. These two functions turn them into frames and back, nothing else builds or reads one.
// Same file in notsobot.com-web and notsogames.com-web.

export const SocketOpcodes = {
  EVENT: 0,
  HEARTBEAT: 1,
  IDENTIFY: 2,
  COMMAND: 3,
  HEARTBEAT_ACK: 11,
} as const;

export interface SocketFrame {
  op: number,
  t?: string,
  d: Record<string, unknown> | null,
}

// an event's internal name and fields (`{t: 'game.ready', room_id, ...}`)
export type SocketEvent = Record<string, unknown> & {t: string};

// the events whose internal name has a dot after its prefix (`game.ready`, `linux.data`): their listeners pick them
// out by it. No other event's name starts with one of these and an underscore (the api keeps it that way)
const DOTTED_PREFIXES = ['game', 'linux'];

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `{op: 'game_join', ...fields}` as the frame that goes out: `hello` is IDENTIFY, `ping` a HEARTBEAT
export function encodeFrame(message: Record<string, unknown>): SocketFrame {
  const { op, ...data } = message;
  if (op === 'hello') {
    return {op: SocketOpcodes.IDENTIFY, d: data};
  }
  if (op === 'ping') {
    return {op: SocketOpcodes.HEARTBEAT, d: null};
  }
  return {op: SocketOpcodes.COMMAND, t: String(op).toUpperCase(), d: data};
}

// an event's name on the socket as the internal one: `GAME_READY` → `game.ready`, `LOBBY_EDITED` → `lobby_edited`
export function eventName(name: string): string {
  const lower = name.toLowerCase();
  for (const prefix of DOTTED_PREFIXES) {
    if (lower.startsWith(`${prefix}_`)) {
      return `${prefix}.${lower.slice(prefix.length + 1)}`;
    }
  }
  return lower;
}

// a frame from the api as its event (`pong` for HEARTBEAT_ACK), null for anything that isn't one
export function decodeFrame(frame: unknown): SocketEvent | null {
  if (!isObject(frame)) {
    return null;
  }
  const data = isObject(frame.d) ? frame.d : {};
  if (frame.op === SocketOpcodes.HEARTBEAT_ACK) {
    return {...data, t: 'pong'};
  }
  if (frame.op !== SocketOpcodes.EVENT || typeof frame.t !== 'string' || !frame.t) {
    return null;
  }
  return {...data, t: eventName(frame.t)};
}

// a refusal's `command` (`GAME_GUESS`) as the internal name of the command it refused (`game_guess`), null without one
export function refusedCommand(event: Record<string, unknown>): string | null {
  return (typeof event.command === 'string' && event.command) ? event.command.toLowerCase() : null;
}
