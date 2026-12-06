import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import type { EditorRoom, RoomCursor, RoomMember } from '../room';


// Live pointers of the others editing the same lobby: over the preview, over an effect tile (only for people looking
// at the same picker tab) and over a step. From the room's `cursor` events, nothing's saved


// a pointer that hasn't moved for this long is taken as gone (its "left" can be lost with a socket)
const CURSOR_STALE = 60 * 1000;
// a color per person, the same for everyone looking
const CURSOR_COLORS = ['#f04747', '#faa61a', '#43b581', '#1abc9c', '#3498db', '#9b59b6', '#e91e63', '#e67e22'];
const LIGHT_CURSORS = new Set(['#faa61a', '#43b581', '#1abc9c', '#e67e22']);


export function cursorColor(userId: string): string {
  let hash = 0;
  for (const character of userId) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return CURSOR_COLORS[hash % CURSOR_COLORS.length];
}


interface PlacedCursor {
  member: RoomMember,
  cursor: RoomCursor,
  color: string,
}

export type CursorSend = (cursor: RoomCursor | null) => void;

const EMPTY_CURSORS: ReadonlyArray<PlacedCursor> = [];

function bucketsFor(cursor: RoomCursor): Array<string> {
  if (cursor.at === 'preview') {
    return ['preview'];
  }
  if (cursor.at === 'picker') {
    return [`tab:${cursor.tab}`, `tile:${cursor.tab}\0${cursor.effect}`];
  }
  return [`step:${cursor.step_id}`];
}

function samePlacedList(a: ReadonlyArray<PlacedCursor>, b: ReadonlyArray<PlacedCursor>): boolean {
  if (a === b) {
    return true;
  }
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i += 1) {
    if (a[i].member !== b[i].member || a[i].cursor !== b[i].cursor || a[i].color !== b[i].color) {
      return false;
    }
  }
  return true;
}

class CursorStore {
  private raw = new Map<string, {cursor: RoomCursor, at: number}>();
  private editorsById = new Map<string, RoomMember>();
  private snapshots = new Map<string, ReadonlyArray<PlacedCursor>>();
  private listeners = new Map<string, Set<() => void>>();

  subscribe(bucket: string, listener: () => void): () => void {
    let set = this.listeners.get(bucket);
    if (!set) {
      set = new Set();
      this.listeners.set(bucket, set);
    }
    set.add(listener);
    return () => {
      set.delete(listener);
      if (set.size === 0) {
        this.listeners.delete(bucket);
      }
    };
  }

  getSnapshot(bucket: string): ReadonlyArray<PlacedCursor> {
    return this.snapshots.get(bucket) ?? EMPTY_CURSORS;
  }

  private buildBucket(bucket: string): ReadonlyArray<PlacedCursor> {
    const placed: Array<PlacedCursor> = [];
    for (const [userId, { cursor }] of this.raw) {
      if (!bucketsFor(cursor).includes(bucket)) {
        continue;
      }
      const member = this.editorsById.get(userId);
      if (member) {
        placed.push({member, cursor, color: cursorColor(userId)});
      }
    }
    return placed.length ? placed : EMPTY_CURSORS;
  }

  private notify(buckets: Iterable<string>): void {
    for (const bucket of buckets) {
      const next = this.buildBucket(bucket);
      const prev = this.snapshots.get(bucket) ?? EMPTY_CURSORS;
      if (samePlacedList(prev, next)) {
        continue;
      }
      if (next.length) {
        this.snapshots.set(bucket, next);
      } else {
        this.snapshots.delete(bucket);
      }
      const subs = this.listeners.get(bucket);
      if (subs) {
        for (const fn of [...subs]) {
          fn();
        }
      }
    }
  }

  setEditors(editors: Array<RoomMember>): void {
    this.editorsById = new Map(editors.map((member) => [member.user_id, member]));
    const active = new Set<string>(this.snapshots.keys());
    for (const { cursor } of this.raw.values()) {
      for (const bucket of bucketsFor(cursor)) {
        active.add(bucket);
      }
    }
    this.notify(active);
  }

  setCursor(userId: string, cursor: RoomCursor | null): void {
    const affected = new Set<string>();
    const existing = this.raw.get(userId);
    if (existing) {
      for (const bucket of bucketsFor(existing.cursor)) {
        affected.add(bucket);
      }
    }
    this.raw.delete(userId);
    if (cursor) {
      this.raw.set(userId, {cursor, at: Date.now()});
      for (const bucket of bucketsFor(cursor)) {
        affected.add(bucket);
      }
    }
    this.notify(affected);
  }

  clear(): void {
    if (!this.raw.size && !this.snapshots.size) {
      return;
    }
    const affected = [...this.snapshots.keys()];
    this.raw.clear();
    this.notify(affected);
  }

  sweep(now: number): void {
    const affected = new Set<string>();
    for (const [userId, value] of [...this.raw]) {
      if (now - value.at >= CURSOR_STALE) {
        this.raw.delete(userId);
        for (const bucket of bucketsFor(value.cursor)) {
          affected.add(bucket);
        }
      }
    }
    if (affected.size) {
      this.notify(affected);
    }
  }
}

const CursorSendContext = createContext<CursorSend | null>(null);
const CursorStoreContext = createContext<CursorStore | null>(null);


// your own pointer, for the others. null outside a group edit (the web, a solo edit in the Activity)
export function useCursorSend(): CursorSend | null {
  return useContext(CursorSendContext);
}

// only subscribers to this specific cursor bucket re-render when pointers in it change
function useCursorBucket(bucket: string): ReadonlyArray<PlacedCursor> {
  const store = useContext(CursorStoreContext);
  const subscribe = useCallback(
    (onStoreChange: () => void) => (store ? store.subscribe(bucket, onStoreChange) : () => undefined),
    [store, bucket],
  );
  const getSnapshot = useCallback(
    () => (store ? store.getSnapshot(bucket) : EMPTY_CURSORS),
    [store, bucket],
  );
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_CURSORS);
}


export function CursorProvider({ room, documentId, editors, children }: {
  room: EditorRoom | null,
  documentId: string,
  // this lobby's editors: a pointer stays only while its owner's one of them
  editors: Array<RoomMember>,
  children: ReactNode,
}) {
  const store = useMemo(() => new CursorStore(), []);

  useEffect(() => {
    store.setEditors(editors);
  }, [editors, store]);

  useEffect(() => {
    store.clear();
    if (!room) {
      return;
    }
    const unsubscribe = room.subscribe((event) => {
      if (event.t !== 'cursor' || event.document_id !== documentId || event.user_id === room.you) {
        return;
      }
      store.setCursor(event.user_id, event.cursor);
    });
    const sweep = window.setInterval(() => {
      store.sweep(Date.now());
    }, 5000);
    return () => {
      unsubscribe();
      window.clearInterval(sweep);
      store.clear();
      // theirs, for the others: gone with this editor
      room.sendCursor(null);
    };
  }, [documentId, room, store]);

  const send = useMemo<CursorSend | null>(() => (room) ? (cursor) => room.sendCursor(cursor) : null, [room]);

  return (
    <CursorSendContext.Provider value={send}>
      <CursorStoreContext.Provider value={store}>{children}</CursorStoreContext.Provider>
    </CursorSendContext.Provider>
  );
}


// where on `element` the pointer is, 0-1 each way
function relative(event: PointerEvent<Element>): {x: number, y: number} | null {
  const rect = event.currentTarget.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    return null;
  }
  const clamp = (value: number) => Math.round(Math.min(Math.max(value, 0), 1) * 10000) / 10000;
  return {x: clamp((event.clientX - rect.left) / rect.width), y: clamp((event.clientY - rect.top) / rect.height)};
}


// pointer handlers for the preview's media box
export function usePreviewPointer() {
  const send = useCursorSend();
  return useMemo(() => (send) ? {
    onPointerMove: (event: PointerEvent<Element>) => {
      const point = relative(event);
      if (point) {
        send({at: 'preview', ...point});
      }
    },
    onPointerLeave: () => send(null),
  } : {}, [send]);
}


// pointer handlers for an effect tile on a picker tab
export function tilePointer(send: CursorSend | null, tab: string, effect: string) {
  if (!send) {
    return {};
  }
  return {
    onPointerMove: (event: PointerEvent<Element>) => {
      const point = relative(event);
      send({at: 'picker', tab, effect, ...(point ?? {})});
    },
  };
}


function Arrow({ color, name, x, y }: {color: string, name: string, x: number, y: number}) {
  return (
    <span
      aria-hidden
      className='pointer-events-none absolute z-20 transition-[left,top] duration-75 ease-linear'
      style={{left: `${x * 100}%`, top: `${y * 100}%`}}
    >
      <svg width='16' height='18' viewBox='0 0 16 18' className='drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]'>
        <path d='M1 1 L1 15 L5 11 L8 17 L10.5 16 L7.5 10 L13 10 Z' fill={color} stroke='white' strokeWidth='1.2' strokeLinejoin='round'/>
      </svg>
      <span className={cn('absolute top-4 left-3 max-w-28 truncate rounded px-1.5 py-0.5 text-xs leading-tight font-semibold whitespace-nowrap', LIGHT_CURSORS.has(color) ? 'text-cta-ink' : 'text-white')} style={{backgroundColor: color}}>
        {name}
      </span>
    </span>
  );
}


// everyone's pointer over the preview, inside its (relative) media box
export function PreviewCursors() {
  const cursors = useCursorBucket('preview');
  if (!cursors.length) {
    return null;
  }
  return (
    <>
      {cursors.map(({ member, cursor, color }) => (cursor.at === 'preview') ? (
        <Arrow key={member.user_id} color={color} name={member.username} x={cursor.x} y={cursor.y}/>
      ) : null)}
    </>
  );
}


// pointers over this tile, from people on the same tab (another tab's tiles aren't where they look on yours)
export function TileCursors({ tab, effect }: {tab: string, effect: string}) {
  const cursors = useCursorBucket(`tile:${tab}\0${effect}`);
  if (!cursors.length) {
    return null;
  }
  return (
    <>
      {cursors.map(({ member, cursor, color }) => (cursor.at === 'picker' && cursor.tab === tab && cursor.effect === effect) ? (
        <Arrow key={member.user_id} color={color} name={member.username} x={cursor.x ?? 0.5} y={cursor.y ?? 0.5}/>
      ) : null)}
    </>
  );
}


// a dot per person looking at this tab, so you can see where everyone is in the picker
export function TabDots({ tab }: {tab: string}) {
  const cursors = useCursorBucket(`tab:${tab}`);
  if (!cursors.length) {
    return null;
  }
  return (
    <span aria-hidden className='pointer-events-none absolute top-0.5 right-0.5 flex -space-x-1'>
      {cursors.slice(0, 3).map(({ member, color }) => (
        <span key={member.user_id} title={member.username} className='size-2.5 rounded-full border border-deep' style={{backgroundColor: color}}/>
      ))}
    </span>
  );
}


// who's pointing at this step, faces in their color
export function StepCursors({ stepId }: {stepId: string}) {
  const cursors = useCursorBucket(`step:${stepId}`);
  if (!cursors.length) {
    return null;
  }
  return (
    <span className='flex shrink-0 -space-x-1.5' title={cursors.map(({ member }) => member.username).join(', ')}>
      {cursors.slice(0, 3).map(({ member, color }) => (
        (member.avatar_url) ? (
          <img key={member.user_id} src={member.avatar_url} alt='' className='size-5 rounded-full border-2 object-cover' style={{borderColor: color}}/>
        ) : (
          <span key={member.user_id} aria-hidden className='flex size-5 items-center justify-center rounded-full text-xs font-bold text-white' style={{backgroundColor: color}}>
            {member.username.charAt(0).toUpperCase()}
          </span>
        )
      ))}
    </span>
  );
}
