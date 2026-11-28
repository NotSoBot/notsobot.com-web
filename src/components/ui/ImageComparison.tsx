import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';


// Before/after slider for command previews. Pointer events cover mouse, touch and pen;
// the handle is a focusable slider so it also works from the keyboard. Both images are fitted (not cropped) into the
// box, which takes `aspectRatio` (the result's), so a result a few pixels off the input's size still lines up.
// A drag belongs to the pointer that started it (a second finger does nothing), and ends however that pointer lets go:
// up, cancelled (the page took a vertical swipe), its capture lost, or a mouse moving with no button down.
// `data-state` is `idle` or `dragging`
export function ImageComparison({ before, after, aspectRatio = 1, className }: {
  before: string,
  after: string,
  aspectRatio?: number,
  className?: string,
}) {
  const { t } = useI18n();
  const [ position, setPosition ] = useState(50);
  // the pointer dragging the handle, null when none is
  const [ dragging, setDragging ] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && rect.width) {
      setPosition(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging !== null) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(event.pointerId);
    moveTo(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== dragging) {
      return;
    }
    // the button came up somewhere this element never heard about
    if (event.pointerType === 'mouse' && !event.buttons) {
      setDragging(null);
      return;
    }
    moveTo(event.clientX);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId === dragging) {
      setDragging(null);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey) ? 10 : 2;
    if (event.key === 'ArrowLeft') {
      setPosition((value) => Math.max(0, value - step));
    } else if (event.key === 'ArrowRight') {
      setPosition((value) => Math.min(100, value + step));
    } else {
      return;
    }
    event.preventDefault();
  };

  const style: CSSProperties = {aspectRatio};
  return (
    <div
      ref={containerRef}
      role='slider'
      tabIndex={0}
      aria-label={t('ui.comparison')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      data-state={(dragging === null) ? 'idle' : 'dragging'}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={onKeyDown}
      style={style}
      className={cn(
        // sideways drags move the slider, up and down still scrolls the page under the finger
        'relative w-full max-w-xs touch-pan-y overflow-hidden rounded border border-line bg-deep select-none',
        (dragging !== null) ? 'cursor-ew-resize' : 'cursor-pointer',
        className,
      )}
    >
      {/* clipped too (not just covered by "before"), so it doesn't show through a transparent "before" */}
      <div className='absolute inset-0' style={{clipPath: `inset(0 0 0 ${position}%)`}}>
        <img src={after} alt={t('commands.preview.after')} draggable={false} className='size-full object-contain'/>
        <span className='absolute top-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white'>{t('commands.preview.after')}</span>
      </div>

      <div className='absolute inset-0' style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}>
        <img src={before} alt={t('commands.preview.before')} draggable={false} className='size-full object-contain'/>
        <span className='absolute top-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white'>{t('commands.preview.before')}</span>
      </div>

      <div className='pointer-events-none absolute inset-y-0 w-0.5 bg-brand' style={{left: `${position}%`}}>
        <div className='absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0.5 rounded-full border-2 border-white bg-brand shadow-lg'>
          <span className='h-3 w-0.5 rounded bg-white'/>
          <span className='h-3 w-0.5 rounded bg-white'/>
        </div>
      </div>
    </div>
  );
}
