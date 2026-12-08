import { Check, ChevronDown } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';

import { useDismiss } from '@/hooks/useDismiss';
import { cn } from '@/lib/utils';


export interface SelectOption {
  value: string,
  label: string,
  lang?: string,
}


// Accessible custom dropdown trigger + listbox (avoids Chromium's native <select> wrapping inside flex containers)
export function Select({ id, value, options, onChange, disabled = false, placement = 'down', size = 'md', ariaLabel, className }: {
  id?: string,
  value: string,
  options: Array<SelectOption>,
  onChange: (value: string) => void,
  disabled?: boolean,
  placement?: 'down' | 'up',
  size?: 'sm' | 'md',
  ariaLabel?: string,
  className?: string,
}) {
  const [ open, setOpen ] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useDismiss(rootRef, open, () => setOpen(false));
  const currentIndex = options.findIndex((option) => option.value === value);
  const selected = (currentIndex >= 0) ? options[currentIndex] : options[0];

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || !options.length) {
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        const delta = (event.key === 'ArrowDown') ? 1 : -1;
        const nextIndex = (currentIndex >= 0) ? Math.min(Math.max(currentIndex + delta, 0), options.length - 1) : 0;
        onChange(options[nextIndex].value);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn('relative', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <button
        id={id}
        type='button'
        aria-label={ariaLabel}
        aria-haspopup='listbox'
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKeyDown}
        className={cn(
          'flex w-full items-center justify-between gap-2 border border-line-strong bg-deep text-left text-fg transition-colors outline-none hover:border-subtle/60 focus:border-brand disabled:cursor-not-allowed disabled:opacity-60',
          (size === 'sm') ? 'h-9 rounded-md px-2.5 text-[13px]' : 'h-10 rounded-lg px-3 text-base sm:text-sm',
        )}
      >
        <span className='min-w-0 flex-1 truncate'>{selected?.label ?? value}</span>
        <ChevronDown aria-hidden className={cn('size-4 shrink-0 text-muted transition-transform', open && 'rotate-180')}/>
      </button>
      {(open) ? (
        <div
          role='listbox'
          className={cn(
            'absolute right-0 left-0 z-30 flex max-h-60 flex-col gap-0.5 overflow-y-auto rounded-xl border border-line-strong bg-surface-2 p-1 shadow-xl shadow-black/50',
            (placement === 'up') ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          )}
        >
          {options.map((option) => {
            const active = option.value === (selected?.value ?? value);
            return (
              <button
                key={option.value}
                type='button'
                role='option'
                lang={option.lang}
                aria-selected={active}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  'flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors',
                  (size === 'sm') ? 'text-[13px]' : 'text-sm',
                  (active) ? 'bg-surface-3 font-semibold text-white' : 'text-fg hover:bg-surface-3/60',
                )}
              >
                <span className='min-w-0 flex-1 truncate'>{option.label}</span>
                {(active) ? <Check aria-hidden className='size-4 shrink-0 text-brand-text'/> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
