import { RotateCw, WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useI18n } from '@/i18n';

import type { EditorRoom, RoomStatus } from '../room';


// how long the socket has to be gone before it's said: a blip that's back within this shows nothing
const NOTICE_DELAY = 1500;
// a socket that has never been open gets longer: its first connect is still on its way when the first screen shows
const FIRST_NOTICE_DELAY = 5000;
// gone this long after it's said: a Retry beside it, the next try now instead of after the wait it's in (up to ~15 s
// between tries by then, src/editor/room.ts), for someone whose network just came back
const RETRY_DELAY = 10 * 1000;

// hidden, said, or said with Retry
type Away = 'no' | 'away' | 'stuck';


// The Activity lost its connection to the api (it restarted, the network dropped) and is reconnecting by itself
// (src/editor/room.ts): said on every screen, in the same place. Not a dialog: nothing has to be dismissed and the editor
// still saves over http meanwhile. Mounted once for as long as the Activity runs, so what it knows about the socket
// carries from screen to screen. `muted`: a game's own screen has its strip for this (src/activity-games/FlagGame.tsx),
// nothing is shown there but the socket is still followed. A first connect that doesn't come is said too, after
// FIRST_NOTICE_DELAY (the first screen doesn't wait for the socket), and a socket that's turned away for good ends the
// Activity with its own message. After RETRY_DELAY it offers Retry
export function ConnectionNotice({ room, muted = false }: {room: EditorRoom, muted?: boolean}) {
  const { t } = useI18n();
  const [ away, setAway ] = useState<Away>('no');
  // a try on its way (Retry does nothing then)
  const [ connecting, setConnecting ] = useState(room.status === 'connecting');

  useEffect(() => {
    let timer: number | null = null;
    let stuckTimer: number | null = null;
    // `you` comes with the first `ready` and stays: whether it has ever been open, whenever this is mounted
    let opened = room.isOpen || room.you !== null;
    const clear = () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
      if (stuckTimer !== null) {
        window.clearTimeout(stuckTimer);
        stuckTimer = null;
      }
    };
    const update = (status: RoomStatus) => {
      setConnecting(status === 'connecting');
      if (status === 'open') {
        opened = true;
      }
      if (status === 'open' || status === 'denied') {
        clear();
        setAway('no');
        return;
      }
      if (timer === null && stuckTimer === null) {
        timer = window.setTimeout(() => {
          timer = null;
          setAway('away');
          stuckTimer = window.setTimeout(() => {
            stuckTimer = null;
            setAway('stuck');
          }, RETRY_DELAY);
        }, (opened) ? NOTICE_DELAY : FIRST_NOTICE_DELAY);
      }
    };
    update(room.status);
    const unsubscribe = room.onStatus(update);
    return () => {
      unsubscribe();
      clear();
    };
  }, [room]);

  if (away === 'no' || muted) {
    return null;
  }
  return (
    <div
      role='status'
      data-state='reconnecting'
      className='pointer-events-none fixed top-[calc(0.5rem+var(--sait,0px))] left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-warning/50 bg-surface px-3 py-1.5 text-sm text-warning-text shadow-lg'
    >
      <WifiOff aria-hidden className='size-4 shrink-0'/>
      <span className='truncate'>{t('editor.activity.reconnecting')}</span>
      {(away === 'stuck') ? (
        <button
          type='button'
          disabled={connecting}
          onClick={() => room.reconnectNow()}
          className='pointer-events-auto -my-1 -mr-1.5 inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full px-2.5 font-semibold text-fg hover:bg-surface-2 disabled:opacity-50'
        >
          <RotateCw aria-hidden className='size-3.5'/>{t('common.retry')}
        </button>
      ) : null}
    </div>
  );
}
