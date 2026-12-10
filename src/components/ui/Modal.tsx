import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';


// open modals, innermost last: Escape only closes the top one, so a confirm dialog over a modal doesn't close both
const openModals: Array<symbol> = [];
// the page's own styles from before the first modal opened, put back once the last one closes. each modal saving and
// restoring its own breaks when they close together in another order (deleting from a confirm over a modal closes
// both, the outer one first): the inner one would put back the `hidden` it found and the page would stay unscrollable
let pageStyles: {overflow: string, position: string} | null = null;

// for keyboard shortcuts of a modal that shouldn't fire while another one is open over it
export function openModalCount(): number {
  return openModals.length;
}


export function Modal({ labelledBy, onClose, className, stickyClose = false, anchor = 'center', contained = false, children }: {
  labelledBy: string,
  onClose: () => void,
  className?: string,
  stickyClose?: boolean,
  anchor?: 'center' | 'top' | 'sheet' | 'sheet-top',
  // `contained`: caps dialog height to the viewport so ModalHeader and ModalFooter stay pinned while ModalBody scrolls
  contained?: boolean,
  children: ReactNode,
}) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const self = useRef(Symbol('modal')).current;
  const openerRef = useRef<HTMLElement | null | undefined>(undefined);
  if (openerRef.current === undefined) {
    openerRef.current = document.activeElement as HTMLElement | null;
  }
  useFocusTrap(dialogRef, () => openModals.at(-1) === self);

  useEffect(() => {
    const focusedNow = document.activeElement as HTMLElement | null;
    const fallback = (focusedNow && focusedNow !== document.body && !dialogRef.current?.contains(focusedNow)) ? focusedNow : null;
    const previouslyFocused = openerRef.current;
    const field = dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]');
    if (field && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      field.focus({preventScroll: true});
      if (field instanceof HTMLInputElement) {
        field.select();
      }
    } else {
      closeRef.current?.focus({preventScroll: true});
    }
    if (!openModals.length) {
      pageStyles = {overflow: document.body.style.overflow, position: document.documentElement.style.position};
      document.body.style.overflow = 'hidden';
      document.documentElement.style.position = 'relative';
    }
    openModals.push(self);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented && openModals.at(-1) === self) {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const index = openModals.indexOf(self);
      if (index !== -1) {
        openModals.splice(index, 1);
      }
      if (!openModals.length && pageStyles) {
        document.body.style.overflow = pageStyles.overflow;
        document.documentElement.style.position = pageStyles.position;
        pageStyles = null;
      }
      ((previouslyFocused?.isConnected) ? previouslyFocused : fallback)?.focus?.({preventScroll: true});
    };
  }, [self]);

  return createPortal(
    <>
      <div aria-hidden className='absolute inset-0 z-50 min-h-lvh animate-fade-in bg-black/70'/>
      <div className={cn(
        'fixed inset-0 z-50 flex items-start justify-center overflow-y-auto',
        (contained)
          ? 'px-3 pt-6 pb-6 sm:px-6 sm:py-8'
          : 'px-3 pt-12 pb-6 sm:px-6 sm:pt-20 sm:pb-10',
        (anchor === 'sheet' || anchor === 'sheet-top') && ((contained) ? 'max-sm:px-0 max-sm:pt-8 max-sm:pb-0' : 'max-sm:px-0 max-sm:pb-0'),
      )}>
        <div aria-hidden className='fixed inset-0 animate-fade-in backdrop-blur-sm' onClick={onClose}/>
        <div
          ref={dialogRef}
          role='dialog'
          aria-modal='true'
          aria-labelledby={labelledBy}
          className={cn(
            'relative w-full max-w-4xl animate-modal-in rounded-xl border border-line-strong bg-bg shadow-2xl shadow-black/60',
            (contained) && 'flex max-h-[min(calc(100dvh-3rem),42rem)] flex-col overflow-hidden sm:max-h-[min(calc(100dvh-4rem),42rem)]',
            (contained && (anchor === 'sheet' || anchor === 'sheet-top')) && 'max-sm:max-h-[90dvh]',
            (anchor === 'center') && 'my-auto',
            (anchor === 'sheet') && 'max-sm:mt-auto max-sm:max-w-none max-sm:animate-sheet-in max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0 sm:my-auto',
            (anchor === 'sheet-top') && 'max-sm:mt-auto max-sm:max-w-none max-sm:animate-sheet-in max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0',
            className,
          )}
        >
          <div className={cn(stickyClose && 'max-sm:sticky max-sm:-top-12 max-sm:z-20 max-sm:h-0')}>
            <button
              ref={closeRef}
              type='button'
              aria-label={t('ui.close')}
              onClick={onClose}
              className={cn(
                'absolute top-2.5 right-2.5 z-20 flex size-11 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-white',
                stickyClose && 'max-sm:bg-bg/90 max-sm:backdrop-blur',
              )}
            >
              <X className='size-5'/>
            </button>
          </div>
          {children}
        </div>
      </div>
    </>,
    document.body,
  );
}

/** Pinned non-scrolling header for a `contained` Modal. */
export function ModalHeader({ className, children }: {className?: string, children: ReactNode}) {
  return (
    <div data-modal-header className={cn('shrink-0 border-b border-line px-5 pt-5 pb-3.5 sm:px-6 sm:pt-5 sm:pb-4', className)}>
      {children}
    </div>
  );
}

/** Scrollable interior for a `contained` Modal; keeps header and footer pinned. */
export function ModalBody({ className, children }: {className?: string, children: ReactNode}) {
  return (
    <div data-modal-body className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-6 sm:py-5', className)}>
      {children}
    </div>
  );
}

/** Pinned action footer for a `contained` Modal; always visible without scrolling. */
export function ModalFooter({ className, children }: {className?: string, children: ReactNode}) {
  return (
    <div data-modal-footer className={cn('shrink-0 border-t border-line bg-bg/95 px-5 pt-3 pb-[max(1rem,var(--saib,0px))] backdrop-blur sm:px-6 sm:py-3.5', className)}>
      {children}
    </div>
  );
}
