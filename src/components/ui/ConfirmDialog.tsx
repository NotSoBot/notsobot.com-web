import { useId, useState, type ReactNode } from 'react';

import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { DialogError } from './DialogError';
import { Modal } from './Modal';
import { Spinner } from './Spinner';


// Yes/no dialog for destructive actions. With `confirmPhrase`, the confirm button stays disabled
// until that exact text is typed; with `acknowledgement`, until its checkbox is ticked. The form's `data-state` is
// `idle`, `pending` or `error` (docs/ui-state.md's dialog forms).
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  tone = 'danger',
  confirmPhrase,
  acknowledgement,
  pending = false,
  error,
  onConfirm,
  onClose,
}: {
  title: ReactNode,
  description?: ReactNode,
  confirmLabel: string,
  tone?: 'danger' | 'primary',
  confirmPhrase?: string,
  acknowledgement?: ReactNode,
  pending?: boolean,
  error?: ReactNode,
  onConfirm: () => void,
  onClose: () => void,
}) {
  const { t, rich } = useI18n();
  const titleId = useId();
  const inputId = useId();
  const acknowledgementId = useId();
  const [ typed, setTyped ] = useState('');
  const [ acknowledged, setAcknowledged ] = useState(false);
  const ready = (!confirmPhrase || typed.trim() === confirmPhrase) && (!acknowledgement || acknowledged);

  return (
    <Modal labelledBy={titleId} onClose={() => !pending && onClose()} className='max-w-md'>
      <form
        className='p-5 sm:p-6'
        data-state={(pending) ? 'pending' : (error) ? 'error' : 'idle'}
        onSubmit={(event) => {
          event.preventDefault();
          if (ready && !pending) {
            onConfirm();
          }
        }}
      >
        <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>{title}</h2>
        {(description) ? <div className='mt-2 text-sm text-muted'>{description}</div> : null}

        {(confirmPhrase) ? (
          <div className='mt-4'>
            <label htmlFor={inputId} className='mb-1.5 block text-sm text-muted'>
              {rich('ui.confirm_phrase', {phrase: (chunk) => <span className='font-mono text-white select-all'>{chunk}</span>}, {phrase: confirmPhrase})}
            </label>
            <input
              id={inputId}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete='off'
              spellCheck={false}
              data-autofocus
              className='input'
            />
          </div>
        ) : null}

        {(acknowledgement) ? (
          <label htmlFor={acknowledgementId} className='mt-4 flex cursor-pointer items-start gap-2 rounded-md border border-line p-3 text-sm text-muted'>
            <input
              id={acknowledgementId}
              type='checkbox'
              checked={acknowledged}
              onChange={(event) => setAcknowledged(event.target.checked)}
              disabled={pending}
              className='mt-0.5 accent-brand'
            />
            <span>{acknowledgement}</span>
          </label>
        ) : null}

        {(error) ? <DialogError className='mt-4'>{error}</DialogError> : null}

        <div className='mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
          <button type='button' className='btn btn-secondary' onClick={onClose} disabled={pending}>{t('common.cancel')}</button>
          <button
            type='submit'
            disabled={!ready || pending}
            className={cn('btn', (tone === 'danger') ? 'btn-danger' : 'btn-primary')}
          >
            {(pending) ? <Spinner className={cn('size-4', (tone === 'danger') ? 'border-white/40 border-t-white' : 'border-cta-ink/35 border-t-cta-ink')}/> : null}
            {confirmLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
