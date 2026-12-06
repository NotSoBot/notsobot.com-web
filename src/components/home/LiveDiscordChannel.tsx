import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import notSoLogo from '@/assets/logos/NotSoLogo.svg';
import { useI18n } from '@/i18n';
import { prefersReducedMotion } from '@/lib/motion';

import {
  activeComposerCommand,
  advanceChannelState,
  createInitialChannelState,
  nextPhaseDelayMs,
  type LiveDiscordChannelState,
  type RenderedDiscordMessage,
} from './liveDiscordLoop';


export function LiveDiscordChannel() {
  const { t } = useI18n();
  const [ state, setState ] = useState<LiveDiscordChannelState>(createInitialChannelState);
  const [ reducedMotion, setReducedMotion ] = useState(false);
  const [ hasOverflow, setHasOverflow ] = useState(false);
  const streamRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = streamRef.current;
    if (!el) {
      return;
    }
    setHasOverflow(el.scrollHeight > el.clientHeight + 2);
  }, [state.messages]);

  useEffect(() => {
    const syncMotion = () => setReducedMotion(prefersReducedMotion());
    syncMotion();
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    media?.addEventListener?.('change', syncMotion);
    const observer = (typeof MutationObserver !== 'undefined')
      ? new MutationObserver(syncMotion)
      : null;
    observer?.observe(document.documentElement, {attributes: true, attributeFilter: ['data-motion']});
    return () => {
      media?.removeEventListener?.('change', syncMotion);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    let timer: number | undefined;
    const clear = () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
    };

    const schedule = () => {
      clear();
      if (document.visibilityState === 'hidden') {
        return;
      }
      timer = window.setTimeout(() => {
        setState((current) => advanceChannelState(current));
      }, nextPhaseDelayMs(state));
    };

    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      clear();
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [state, reducedMotion]);

  const composer = activeComposerCommand(state);

  return (
    <aside
      id='home-channel'
      aria-label={t('home.channel.aria_label')}
      className='flex h-[29rem] w-full flex-col overflow-hidden rounded-xl border border-[#1e1f22] bg-[#313338] font-sans shadow-[0_8px_24px_rgb(0_0_0/0.35)] sm:h-[30.25rem]'
    >
      {/* Channel header */}
      <div className='flex h-11 shrink-0 items-center gap-2 border-b border-[#26272d] bg-[#313338] px-4 shadow-[0_1px_2px_rgb(0_0_0/0.18)]'>
        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#80848e' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
          <line x1='4' y1='9' x2='20' y2='9'/>
          <line x1='4' y1='15' x2='20' y2='15'/>
          <line x1='10' y1='3' x2='8' y2='21'/>
          <line x1='16' y1='3' x2='14' y2='21'/>
        </svg>
        <span className='text-sm font-semibold text-[#f2f3f5]'>general</span>
      </div>

      {/* Scrolling #general message stream */}
      <div
        ref={streamRef}
        aria-live='off'
        className='relative flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5'
      >
        {(hasOverflow) ? (
          <div
            aria-hidden
            className='pointer-events-none absolute inset-x-0 top-0 z-10 h-7 bg-gradient-to-b from-[#313338] via-[#313338]/75 to-transparent'
          />
        ) : null}

        {state.messages.map((item) => (
          <DiscordMessageRow key={item.id} item={item}/>
        ))}
      </div>

      {/* Bottom Discord #general composer */}
      <div className='shrink-0 bg-[#313338] px-3 pt-0 pb-2.5 sm:px-3.5 sm:pt-0.5 sm:pb-3'>
        <div className='flex h-10 min-w-0 items-center gap-2.5 rounded-lg bg-[#383a40] px-3'>
          <span
            aria-hidden
            className='inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#b5bac1] text-sm leading-none font-bold text-[#313338]'
          >
            +
          </span>
          <div className='flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden text-sm whitespace-nowrap'>
            {(composer) ? (
              <>
                <span className='shrink-0 font-medium text-[#f2f3f5]'>{composer.commandPrefix}</span>
                {(composer.showOptionPill) ? (
                  <span className='inline-flex min-w-0 items-center gap-1.5 rounded bg-[#2b2d31] px-2 py-0.5 text-xs'>
                    <span className='shrink-0 font-semibold text-[#b5bac1]'>{composer.optionKey}</span>
                    <span className='inline-flex min-w-0 items-center overflow-hidden text-ellipsis text-[#f2f3f5]'>
                      {composer.optionValue}
                      <span aria-hidden className='ml-0.5 inline-block h-3.5 w-[1.5px] shrink-0 bg-[#f2f3f5]'/>
                    </span>
                  </span>
                ) : (
                  <span aria-hidden className='inline-block h-3.5 w-[1.5px] shrink-0 bg-[#f2f3f5]'/>
                )}
              </>
            ) : (
              <span className='truncate text-[#a1a8b0]'>Message #general</span>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}


function DiscordMessageRow({ item }: {item: RenderedDiscordMessage}) {
  const { template, status, timeLabel } = item;

  return (
    <div className='flex min-w-0 shrink-0 flex-col'>
      {/* Curved Discord interaction spine */}
      <div className='relative mb-1 flex items-center gap-1.5 overflow-hidden pl-[50px] text-xs leading-4 whitespace-nowrap text-[#a1a8b0]'>
        <svg
          width='27'
          height='11'
          viewBox='0 0 27 11'
          fill='none'
          aria-hidden='true'
          className='absolute top-[7px] left-[18px]'
        >
          <path d='M1 11 V7 Q1 1 7 1 H27' stroke='#4e5058' strokeWidth='2'/>
        </svg>
        <span
          aria-hidden
          style={{backgroundColor: template.user.avatarBg}}
          className='inline-flex size-4 shrink-0 items-center justify-center rounded-full text-xs leading-none font-bold text-white'
        >
          {template.user.initial}
        </span>
        <span className='shrink-0 font-semibold text-[#f2f3f5]'>{template.user.name}</span>
        <span>used</span>
        <span className='truncate rounded bg-[#5865f2]/25 px-1.5 py-0.5 font-medium text-[#d7dbff]'>
          {template.slashCommand}
        </span>
      </div>

      {/* Bot avatar + Components v2 message */}
      <div className='flex min-w-0 items-start gap-3'>
        <div className='flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[#1e1f22] p-[5px]'>
          <img src={notSoLogo} alt='' className='size-full object-contain'/>
        </div>

        <div className='min-w-0 flex-1'>
          <div className='mb-1 flex items-center gap-1.5 leading-none'>
            <span className='text-sm font-semibold text-[#f2f3f5]'>NotSoBot</span>
            <span className='inline-flex items-center gap-0.5 rounded bg-[#5865f2] px-1 py-0.5 text-xs leading-none font-bold text-white'>
              <svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='#ffffff' strokeWidth='3.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                <path d='M5 12l5 5L20 7'/>
              </svg>
              APP
            </span>
            <span className='ml-0.5 text-xs text-[#a1a8b0]'>{timeLabel}</span>
          </div>

          {(status === 'thinking') ? (
            <div className='flex items-center gap-2 pt-0.5 text-sm text-[#a1a8b0]'>
              <span aria-hidden className='inline-flex items-center gap-1'>
                <span className='size-1.5 rounded-full bg-[#f2f3f5]'/>
                <span className='size-1.5 rounded-full bg-[#949ba4]'/>
                <span className='size-1.5 rounded-full bg-[#6d6f78]'/>
              </span>
              <span>NotSoBot is thinking...</span>
            </div>
          ) : (
            <div className='flex max-w-full flex-col gap-1.5 rounded-lg border border-[#3f4147] bg-[#2b2d31] px-3 py-2 text-sm text-[#dbdee1]'>
              {template.renderBody()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
