import { useMemo, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react';

import { TagScriptHighlight } from '@/components/ui/TagScriptHighlight';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';


// Plain <textarea> with a line-number gutter, TagScript syntax highlighting backdrop, and cursor/line status row.
// No wrapping, so gutter rows and backdrop always line up with text rows; long lines scroll sideways inside the editor.
export function CodeEditor({ value, onChange, onSave, readOnly = false, minRows = 12, className, ...props }: {
  value: string,
  onChange: (value: string) => void,
  onSave?: () => void,
  readOnly?: boolean,
  minRows?: number,
  className?: string,
  id?: string,
  'aria-describedby'?: string,
  'aria-invalid'?: boolean,
}) {
  const { t, plural } = useI18n();
  const gutterRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const [ cursor, setCursor ] = useState({line: 1, column: 1, offset: 0});
  const lineCount = useMemo(() => value.split('\n').length, [value]);
  const rows = Math.min(Math.max(minRows, lineCount + 1), 30);

  const syncScroll = (target: HTMLTextAreaElement) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = target.scrollTop;
    }
    if (highlightRef.current) {
      highlightRef.current.scrollTop = target.scrollTop;
      highlightRef.current.scrollLeft = target.scrollLeft;
    }
  };

  const updateCursor = (event: SyntheticEvent<HTMLTextAreaElement>) => {
    const { selectionStart, value: text } = event.currentTarget;
    const before = text.slice(0, selectionStart);
    const line = before.split('\n').length;
    setCursor({line, column: selectionStart - before.lastIndexOf('\n'), offset: selectionStart});
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      onSave?.();
      return;
    }
    // Tab inserts two spaces; Escape first so keyboard users can still tab out (Esc, then Tab)
    if (event.key === 'Tab' && !event.shiftKey && !readOnly && !event.currentTarget.dataset.escaped) {
      event.preventDefault();
      const target = event.currentTarget;
      const { selectionStart, selectionEnd } = target;
      const next = value.slice(0, selectionStart) + '  ' + value.slice(selectionEnd);
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = selectionStart + 2;
        setCursor((prev) => ({...prev, offset: selectionStart + 2}));
        syncScroll(target);
      });
      return;
    }
    if (event.key === 'Escape') {
      // it only lets Tab out of the field, it doesn't close the dialog around it (and the unsaved code with it) too.
      // read only, Tab was never held, so there it's the dialog's
      if (!readOnly) {
        event.preventDefault();
      }
      event.currentTarget.dataset.escaped = '1';
    } else {
      delete event.currentTarget.dataset.escaped;
    }
  };

  const editorHeight = `calc(${rows} * 1.5rem + 1rem)`;

  return (
    <div className={cn('overflow-hidden rounded-md border border-line bg-deep transition-colors focus-within:border-brand [font-variant-ligatures:none]', className)}>
      <div className='flex'>
        <div
          ref={gutterRef}
          aria-hidden
          className='shrink-0 overflow-hidden border-r border-line bg-[#1b1c1f] py-2 pr-2 pl-3 text-right font-mono text-sm leading-6 text-subtle select-none'
          style={{height: editorHeight}}
        >
          {Array.from({length: lineCount}, (_, i) => (
            <div key={i} className={cn((i + 1 === cursor.line) && 'text-muted')}>{i + 1}</div>
          ))}
        </div>
        <div className='relative min-w-0 flex-1 overflow-hidden' style={{height: editorHeight}}>
          <pre
            ref={highlightRef}
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-0 m-0 overflow-hidden px-3 py-2 font-mono text-sm leading-6 whitespace-pre [tab-size:2]',
              readOnly && 'opacity-75',
            )}
          >
            <TagScriptHighlight code={value} cursorOffset={readOnly ? undefined : cursor.offset} trailingNewlineSpacer/>
          </pre>
          <textarea
            {...props}
            value={value}
            rows={rows}
            wrap='off'
            readOnly={readOnly}
            spellCheck={false}
            autoCapitalize='off'
            autoComplete='off'
            autoCorrect='off'
            onChange={(event) => {
              onChange(event.target.value);
              updateCursor(event);
              syncScroll(event.currentTarget);
            }}
            onSelect={updateCursor}
            onKeyDown={onKeyDown}
            onScroll={(event) => syncScroll(event.currentTarget)}
            className={cn(
              'relative z-10 block h-full w-full resize-none bg-transparent px-3 py-2 font-mono text-sm leading-6 text-transparent caret-white outline-none [tab-size:2]',
              'selection:bg-[#a38546]/35 placeholder:text-subtle',
              readOnly && 'cursor-default',
            )}
          />
        </div>
      </div>
      <div className='flex flex-wrap items-center justify-between gap-x-3 border-t border-line bg-[#1b1c1f] px-3 py-1 text-xs text-subtle tabular-nums'>
        <span>{t('dtags.code.cursor', {line: cursor.line, column: cursor.column})}</span>
        <span>{plural('dtags.code.lines', lineCount)}</span>
      </div>
    </div>
  );
}
