import type { ReactNode } from 'react';

import { selectAllScope } from '@/components/ui/CopyableValue';
import type { CensorSpan } from '@/lib/api';


// Python indexes Unicode code points, whereas string.slice indexes UTF-16 units. Merge overlapping
// highlights so the original stays selectable verbatim, but keep every classification in the list.
function highlight(chars: Array<string>, spans: Array<CensorSpan>) {
  const parts: Array<ReactNode> = [];
  let cursor = 0;
  for (let i = 0; i < spans.length; i++) {
    const { start } = spans[i];
    let { end } = spans[i];
    while (i + 1 < spans.length && spans[i + 1].start < end) {
      end = Math.max(end, spans[++i].end);
    }
    parts.push(chars.slice(cursor, start).join(''));
    parts.push(<mark key={start} className='rounded-sm bg-warning/20 text-warning-text'>{chars.slice(start, end).join('')}</mark>);
    cursor = end;
  }
  parts.push(chars.slice(cursor).join(''));
  return parts;
}

export function FlaggedText({ text, spans, preview }: {
  text: string,
  spans?: Array<CensorSpan> | null,
  preview?: 'pending' | 'error' | 'success',
}) {
  const chars = spans?.length ? Array.from(text) : [];
  const hits = (spans ?? []).filter(({ start, end, kind, score }) =>
    Number.isInteger(start) && Number.isInteger(end) && 0 <= start && start < end && end <= chars.length &&
    kind && Number.isFinite(score) && 0 <= score && score <= 1,
  ).sort((a, b) => a.start - b.start);
  const message = (preview === 'pending') ? 'Checking words with the current scanner…'
    : (preview === 'error') ? 'Original word scores unavailable. The current scan failed.'
    : (preview) ? 'The current scan found no word matches. Original word scores are unavailable.'
    : 'No word scores were recorded for this replacement.';

  return (
    <>
      <p className='rounded-md border border-line bg-deep px-3 py-2 font-mono text-sm whitespace-pre-wrap break-words text-fg focus:border-line-strong focus:outline-none' {...selectAllScope}>
        {hits.length ? highlight(chars, hits) : text}
      </p>
      {hits.length ? (
        <div className='mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5'>
          <h4 className='text-xs font-medium text-muted'>{preview ? 'Word matches' : 'Censored words'}</h4>
          <ul className='flex min-w-0 flex-wrap gap-1.5' aria-label={preview ? 'Current word matches' : 'Censored words'}>
            {hits.map(({ start, end, kind, score }) => (
              <li key={`${start}-${end}-${kind}`} className='flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded border border-line bg-surface-2 px-2 py-1 text-xs'>
                <bdi className='font-mono whitespace-pre-wrap text-warning-text [overflow-wrap:anywhere]'>{chars.slice(start, end).join('')}</bdi>
                <span className='text-muted first-letter:uppercase'>{kind.replaceAll('_', ' ')}</span>
                <span className='font-mono text-fg tabular-nums' title={String(score)}><span className='sr-only'>Score </span>{score.toFixed(3)}</span>
              </li>
            ))}
          </ul>
          {preview ? <span className='text-xs text-subtle'>Current scan only. Original word scores unavailable.</span> : null}
        </div>
      ) : (preview || spans) ? <p className='mt-2 text-xs text-subtle' role='status'>{message}</p> : null}
    </>
  );
}
