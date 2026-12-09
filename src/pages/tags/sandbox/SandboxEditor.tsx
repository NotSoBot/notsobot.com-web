import { useQuery } from '@tanstack/react-query';
import { AlertCircle, BookOpen, CheckCircle2, Plus, Search, Trash2, X } from 'lucide-react';
import { useDeferredValue, useMemo, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react';

import { Spinner } from '@/components/ui/Spinner';
import { TagScriptHighlight } from '@/components/ui/TagScriptHighlight';
import { tagDocsQuery } from '@/content/tagDocs/load';
import { tagFunctionSearchText } from '@/content/tagDocs/lookup';
import { useI18n } from '@/i18n';
import { checkBracketBalance } from '@/lib/tagscript';
import { cn, formatNumber } from '@/lib/utils';

export function SandboxEditor({
  value,
  onChange,
  onRun,
  onClear,
  canClear = Boolean(value),
}: {
  value: string,
  onChange: (next: string) => void,
  onRun: () => void,
  onClear?: () => void,
  canClear?: boolean,
}) {
  const { t, plural, language } = useI18n();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const [ cursor, setCursor ] = useState({line: 1, column: 1, offset: 0});
  const [ inserterOpen, setInserterOpen ] = useState(false);
  const [ fnQuery, setFnQuery ] = useState('');
  const deferredFnQuery = useDeferredValue(fnQuery).trim().toLowerCase();

  const docsQuery = useQuery({
    ...tagDocsQuery(language),
    enabled: inserterOpen,
  });

  const lineCount = useMemo(() => Math.max(1, value.split('\n').length), [value]);
  const rows = Math.min(Math.max(12, lineCount + 1), 24);
  const brackets = useMemo(() => checkBracketBalance(value), [value]);

  const matchedFunctions = useMemo(() => {
    const fns = docsQuery.data?.functions ?? [];
    if (!deferredFnQuery) {
      return fns.slice(0, 36);
    }
    return fns
      .filter((fn) => tagFunctionSearchText(fn).includes(deferredFnQuery))
      .sort((a, b) => Number(!a.names.includes(deferredFnQuery)) - Number(!b.names.includes(deferredFnQuery)))
      .slice(0, 48);
  }, [docsQuery.data, deferredFnQuery]);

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

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChange(value ? `${value}${snippet}` : snippet);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + snippet + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.selectionStart = pos;
      el.selectionEnd = pos;
      setCursor((prev) => ({...prev, offset: pos}));
      syncScroll(el);
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      onRun();
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && !event.currentTarget.dataset.escaped) {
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
      event.preventDefault();
      event.currentTarget.dataset.escaped = '1';
    } else {
      delete event.currentTarget.dataset.escaped;
    }
  };

  const editorHeight = `calc(${rows} * 1.5rem + 1.25rem)`;

  return (
    <div className='overflow-hidden rounded-xl border border-line-strong bg-surface transition-colors focus-within:border-brand [font-variant-ligatures:none]'>
      {/* Integrated studio editor bar */}
      <div className='flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2'>
        <div className='flex flex-wrap items-center gap-3'>
          <label htmlFor='sandbox-code-editor' className='text-sm font-medium text-fg'>
            {t('sandbox.editor_label')}
          </label>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 text-xs tabular-nums',
              brackets.balanced ? 'text-success-text' : 'rounded bg-warning/15 px-2 py-0.5 text-warning-text',
            )}
          >
            {brackets.balanced ? (
              <>
                <CheckCircle2 aria-hidden className='size-3.5'/>
                {t('sandbox.brackets_ok')}
              </>
            ) : (
              <>
                <AlertCircle aria-hidden className='size-3.5'/>
                {t('sandbox.brackets_unclosed', {
                  count: brackets.unclosedCount,
                  line: brackets.firstIssueLine ?? 1,
                  column: brackets.firstIssueColumn ?? 1,
                })}
              </>
            )}
          </span>
        </div>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={() => setInserterOpen((open) => !open)}
            aria-expanded={inserterOpen}
            className={cn(
              'inline-flex h-8 min-w-[8.75rem] cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors',
              inserterOpen
                ? 'border-brand/60 bg-surface-3 text-white'
                : 'border-line-strong bg-surface-2 text-fg hover:bg-surface-3',
            )}
          >
            {(inserterOpen) ? <X aria-hidden className='size-3.5'/> : <BookOpen aria-hidden className='size-3.5'/>}
            <span>{t(inserterOpen ? 'sandbox.close_inserter' : 'sandbox.insert_fn')}</span>
          </button>

          {(onClear) ? (
            <button
              type='button'
              disabled={!canClear}
              onClick={onClear}
              className='inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 text-xs font-medium text-muted transition-colors hover:border-danger/50 hover:bg-danger/10 hover:text-danger-text disabled:cursor-not-allowed disabled:opacity-40'
            >
              <Trash2 aria-hidden className='size-3.5'/>
              <span>{t('sandbox.clear')}</span>
            </button>
          ) : null}
        </div>
      </div>

      {(inserterOpen) ? (
        <div className='border-b border-line bg-surface-2/40 p-3'>
          <div className='relative mb-2.5'>
            <Search aria-hidden className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle'/>
            <input
              type='search'
              value={fnQuery}
              onChange={(e) => setFnQuery(e.target.value)}
              placeholder={t('sandbox.fn_search_placeholder')}
              className='input pl-9'
            />
          </div>
          {(docsQuery.isPending) ? (
            <div className='flex items-center justify-center gap-2 py-6 text-sm text-muted'>
              <Spinner className='size-4'/>
              <span>{t('sandbox.fn_loading')}</span>
            </div>
          ) : (matchedFunctions.length === 0) ? (
            <p className='py-4 text-center text-sm text-muted'>
              {t('sandbox.fn_empty', {query: deferredFnQuery})}
            </p>
          ) : (
            <div className='grid max-h-56 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2'>
              {matchedFunctions.map((fn) => (
                <button
                  key={fn.id}
                  type='button'
                  onClick={() => insertSnippet(fn.syntax)}
                  className='flex cursor-pointer items-start justify-between gap-2 rounded-md border border-line bg-deep p-2 text-left transition-colors hover:border-brand'
                >
                  <div className='min-w-0'>
                    <div className='truncate font-mono text-xs font-semibold text-code'>{fn.syntax}</div>
                    <div className='mt-0.5 line-clamp-1 text-xs text-muted'>{fn.summary}</div>
                  </div>
                  <span className='inline-flex shrink-0 items-center gap-1 rounded bg-surface-2 px-1.5 py-0.5 text-xs font-medium text-fg'>
                    <Plus aria-hidden className='size-3'/>
                    {t('sandbox.fn_insert')}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* Highlighted code viewport + transparent textarea overlay */}
      <div className='flex bg-deep'>
        <div
          ref={gutterRef}
          aria-hidden
          className='shrink-0 overflow-hidden border-r border-line bg-[#18191c] py-2.5 text-right font-mono text-sm leading-6 text-subtle select-none'
          style={{height: editorHeight}}
        >
          {Array.from({length: lineCount}, (_, i) => (
            <div
              key={i}
              className={cn(
                'pr-2.5 pl-3',
                (i + 1 === cursor.line) && 'bg-white/[0.04] text-fg',
              )}
            >
              {i + 1}
            </div>
          ))}
        </div>

        <div className='relative min-w-0 flex-1 overflow-hidden' style={{height: editorHeight}}>
          <pre
            ref={highlightRef}
            aria-hidden
            className='pointer-events-none absolute inset-0 m-0 overflow-hidden px-3 py-2.5 font-mono text-sm leading-6 whitespace-pre [tab-size:2]'
          >
            <TagScriptHighlight code={value} cursorOffset={cursor.offset} trailingNewlineSpacer/>
          </pre>
          <textarea
            id='sandbox-code-editor'
            ref={textareaRef}
            value={value}
            rows={rows}
            wrap='off'
            spellCheck={false}
            autoCapitalize='off'
            autoComplete='off'
            autoCorrect='off'
            placeholder={t('sandbox.editor_placeholder')}
            onChange={(event) => {
              onChange(event.target.value);
              updateCursor(event);
              syncScroll(event.currentTarget);
            }}
            onSelect={updateCursor}
            onKeyDown={onKeyDown}
            onScroll={(event) => syncScroll(event.currentTarget)}
            className='relative z-10 block h-full w-full resize-none bg-transparent px-3 py-2.5 font-mono text-sm leading-6 text-transparent caret-white outline-none [tab-size:2] selection:bg-[#a38546]/35 placeholder:text-subtle'
          />
        </div>
      </div>

      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line bg-surface px-3.5 py-1.5 text-xs text-subtle tabular-nums'>
        <span>{t('sandbox.cursor', {line: cursor.line, column: cursor.column})}</span>
        <div className='flex items-center gap-3'>
          <span>{plural('sandbox.lines', lineCount)}</span>
          <span>{t('sandbox.chars', {count: formatNumber(value.length)})}</span>
        </div>
      </div>
    </div>
  );
}
