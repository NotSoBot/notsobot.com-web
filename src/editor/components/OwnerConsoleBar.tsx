import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';

import {
  collectConsoleSecrets,
  discoverConsoleFrames,
  evaluateOwnerJs,
  formatConsoleValue,
  redactSecrets,
  type ConsoleFrame,
  type ConsoleFrameId,
} from '../ownerConsole';


const PRESETS = ['window.config', 'Object.keys(window)'] as const;

export function OwnerConsoleBar({
  hostRole,
  onBeforeLog,
  log,
}: {
  hostRole: ConsoleFrameId,
  onBeforeLog?: () => void,
  log: (text: string) => void,
}) {
  const [ frames, setFrames ] = useState<Array<ConsoleFrame>>(() => discoverConsoleFrames(hostRole));
  const [ targetId, setTargetId ] = useState<ConsoleFrameId>(hostRole);
  const [ code, setCode ] = useState('');
  const [ running, setRunning ] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const historyRef = useRef<Array<string>>([]);
  const historyIndexRef = useRef(-1);
  const draftRef = useRef('');
  const lastValueRef = useRef<unknown>(undefined);

  useEffect(() => {
    setFrames(discoverConsoleFrames(hostRole));
  }, [hostRole]);

  const activeFrame = frames.find((frame) => frame.id === targetId) ?? frames[0];

  const runCode = async () => {
    const trimmed = code.trim();
    if (!trimmed || running) {
      return;
    }
    const freshFrames = discoverConsoleFrames(hostRole);
    setFrames(freshFrames);
    const targetFrame = freshFrames.find((frame) => frame.id === targetId)
      ?? freshFrames[0]
      ?? {id: hostRole, label: hostRole, win: window};

    const history = historyRef.current;
    if (history[history.length - 1] !== trimmed) {
      history.push(trimmed);
    }
    historyIndexRef.current = -1;
    draftRef.current = '';
    setCode('');

    const prefix = (targetFrame.id !== hostRole) ? `(${targetFrame.id}) ` : '';
    const secrets = collectConsoleSecrets(targetFrame.win);

    onBeforeLog?.();
    log(`${prefix}> ${redactSecrets(trimmed, secrets)}`);
    setRunning(true);
    try {
      const outcome = await evaluateOwnerJs(trimmed, {
        win: targetFrame.win,
        lastValue: lastValueRef.current,
        onConsole: (level, args) => {
          const text = args
            .map((arg) => (typeof arg === 'string') ? redactSecrets(arg, secrets) : formatConsoleValue(arg, secrets))
            .join(' ');
          onBeforeLog?.();
          log(`${prefix}console.${level}: ${text}`);
        },
      });
      onBeforeLog?.();
      if (outcome.ok) {
        lastValueRef.current = outcome.value;
        log(`${prefix}<- ${formatConsoleValue(outcome.value, secrets)}`);
      } else {
        log(`${prefix}Uncaught ${redactSecrets(outcome.error, secrets)}`);
      }
    } finally {
      setRunning(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void runCode();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void runCode();
      return;
    }
    const target = event.currentTarget;
    const history = historyRef.current;
    if (event.key === 'ArrowUp' && history.length > 0) {
      const beforeCursor = code.slice(0, target.selectionStart ?? 0);
      if (!beforeCursor.includes('\n')) {
        event.preventDefault();
        if (historyIndexRef.current === -1) {
          draftRef.current = code;
          historyIndexRef.current = history.length - 1;
        } else if (historyIndexRef.current > 0) {
          historyIndexRef.current -= 1;
        }
        setCode(history[historyIndexRef.current] ?? '');
      }
      return;
    }
    if (event.key === 'ArrowDown' && historyIndexRef.current !== -1) {
      const afterCursor = code.slice(target.selectionEnd ?? code.length);
      if (!afterCursor.includes('\n')) {
        event.preventDefault();
        if (historyIndexRef.current < history.length - 1) {
          historyIndexRef.current += 1;
          setCode(history[historyIndexRef.current] ?? '');
        } else {
          historyIndexRef.current = -1;
          setCode(draftRef.current);
        }
      }
    }
  };

  return (
    <div className='flex flex-col gap-2 border-t border-line pt-3'>
      <div className='flex min-h-7 flex-wrap items-center justify-between gap-2 text-xs'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='text-subtle'>Target:</span>
          {(frames.length > 1) ? (
            <div role='radiogroup' aria-label='Target window' className='inline-flex rounded-md border border-line bg-surface p-0.5'>
              {frames.map((frame) => {
                const selected = activeFrame?.id === frame.id;
                return (
                  <button
                    key={frame.id}
                    type='button'
                    role='radio'
                    aria-checked={selected}
                    onClick={() => setTargetId(frame.id)}
                    className={(selected)
                      ? 'rounded bg-surface-3 px-2 py-0.5 font-mono text-xs text-white'
                      : 'rounded px-2 py-0.5 font-mono text-xs text-muted hover:text-fg'}
                  >
                    {frame.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className='rounded bg-surface-3 px-2 py-0.5 font-mono text-fg'>{hostRole}</span>
          )}
          <span className='text-subtle'>globals: <code className='text-muted'>window, shell, sdk, $_</code></span>
        </div>
        <div className='flex flex-wrap items-center gap-1.5'>
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type='button'
              onClick={() => {
                setCode(preset);
                inputRef.current?.focus({preventScroll: true});
              }}
              className='rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted hover:border-line-strong hover:text-fg'
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
      <form onSubmit={onSubmit} className='flex items-stretch gap-2'>
        <textarea
          ref={inputRef}
          rows={2}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label='Run JavaScript'
          placeholder='e.g. window.config'
          autoCapitalize='off'
          autoCorrect='off'
          autoComplete='off'
          spellCheck={false}
          className='h-14 min-w-0 flex-1 resize-none rounded-lg border border-line bg-surface px-3 py-2 font-mono text-base leading-snug text-fg placeholder:text-subtle focus:border-brand focus:outline-none sm:text-xs'
        />
        <button
          type='submit'
          disabled={running || !code.trim()}
          className='btn btn-primary min-w-[4.75rem] shrink-0 self-stretch'
        >
          {(running) ? 'Running' : 'Run'}
        </button>
      </form>
    </div>
  );
}
