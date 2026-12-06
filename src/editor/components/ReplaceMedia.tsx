import { FileUp, Link2, PencilLine, Replace } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { DialogError } from '@/components/ui/DialogError';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import type { EditorGenerator } from '../types';
import type { EditorDocumentState, ReplaceSourceInput } from '../useEditorDocument';
import { GeneratorForm, GeneratorGrid } from './Generators';
import { pastedMedia } from './StartScreen';


// a new source under the steps, or why it couldn't be, in words: the step it doesn't work for, by number and name
async function replaceOrSay(state: EditorDocumentState, input: ReplaceSourceInput, t: ReturnType<typeof useI18n>['t']): Promise<string | null> {
  try {
    await state.replaceSource(input);
    return null;
  } catch (failure) {
    const apiError = state.errorOf(failure);
    const index = apiError?.body?.index;
    const step = (typeof index === 'number') ? state.steps[index] : undefined;
    const name = (step) ? state.effectsById.get(step.effect)?.name : undefined;
    return (failure instanceof Error && failure.message === 'unsaved')
      ? t('editor.render.unsaved')
      : (name && apiError?.message) ? t('editor.replace.step_error', {index: (index as number) + 1, name, message: apiError.message})
      : apiError?.message || t('editor.replace.failed');
  }
}


// Replace media: a new file (an upload or a link), or one a generator makes (the start screen's "Make one"), under the
// same effects. Positions and sizes are fractions of the media, so they follow the new one's shape. The api refuses a
// file one of the effects can't run on, naming it
function ReplaceMediaDialog({ state, generators, onClose }: {state: EditorDocumentState, generators: Array<EditorGenerator>, onClose: () => void}) {
  const { t, plural } = useI18n();
  const titleId = useId();
  const linkId = useId();
  const makeId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [ link, setLink ] = useState('');
  const [ pending, setPending ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);
  // a generator picked: its fields take the dialog's place (Back returns to the list)
  const [ making, setMaking ] = useState<EditorGenerator | null>(null);
  const [ dragOver, setDragOver ] = useState(false);
  const count = state.steps.length;

  // why it couldn't be replaced, in words (null: it was)
  const attempt = async (input: ReplaceSourceInput): Promise<string | null> => {
    const failure = await replaceOrSay(state, input, t);
    if (failure === null) {
      onClose();
    }
    return failure;
  };

  const replace = async (input: {file?: File, url?: string}) => {
    setPending(true);
    setError(null);
    const failure = await attempt(input);
    if (failure !== null) {
      setError(failure);
      setPending(false);
    }
  };

  // a picture, gif, video or sound pasted while the list is open (not into the link field, not over a generator's form)
  const pasteRef = useRef<(file: File) => void>(() => undefined);
  pasteRef.current = (file) => void replace({file});
  const pasteOff = pending || making !== null;
  useEffect(() => {
    if (pasteOff) {
      return;
    }
    const onPaste = (event: ClipboardEvent) => {
      if ((event.target as HTMLElement | null)?.closest('input, textarea, [contenteditable="true"]')) {
        return;
      }
      const file = pastedMedia(event);
      if (file) {
        event.preventDefault();
        pasteRef.current(file);
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [pasteOff]);

  if (making) {
    return (
      <Modal anchor='top' labelledBy={titleId} onClose={() => !pending && onClose()} className='max-w-md'>
        <div className='p-5 sm:p-6'>
          <GeneratorForm
            generator={making}
            titleId={titleId}
            replacing
            cancelLabel={t('editor.replace.back')}
            onCancel={() => setMaking(null)}
            onMake={async (params) => {
              setPending(true);
              const failure = await attempt({generator: making.id, params});
              setPending(false);
              return failure;
            }}
          />
        </div>
      </Modal>
    );
  }

  return (
    <Modal anchor='top' labelledBy={titleId} onClose={() => !pending && onClose()} className='max-w-lg'>
      <div data-state={(pending) ? 'pending' : (error) ? 'error' : 'idle'} className='flex max-h-[90dvh] flex-col gap-4 overflow-y-auto p-5 sm:p-6'>
        <div>
          <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>{t('editor.replace.title')}</h2>
          <p className='mt-2 text-sm text-muted'>
            {(count) ? plural('editor.replace.description', count) : t('editor.replace.description_none')}
            {(state.room) ? ` ${t('editor.replace.room')}` : ''}
          </p>
        </div>
        <input
          ref={fileRef}
          type='file'
          accept='image/*,video/*,audio/*'
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) {
              void replace({file});
            }
          }}
        />
        {/* a file dropped here, or pasted anywhere while it's open, goes the same way as a chosen one */}
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(!pending);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragOver(false);
            const file = event.dataTransfer.files[0];
            if (file && !pending) {
              void replace({file});
            }
          }}
          className={cn(
            'flex flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors',
            (dragOver) ? 'border-brand bg-brand/10' : 'border-line-strong',
          )}
        >
          <button type='button' className='btn btn-primary' disabled={pending} onClick={() => fileRef.current?.click()} data-autofocus>
            {(pending) ? <Spinner className='size-4 border-cta-ink/35 border-t-cta-ink'/> : <FileUp aria-hidden className='size-4'/>}
            {(pending) ? t('editor.replace.replacing') : t('editor.replace.choose')}
          </button>
          <p className='text-xs text-subtle'>{t('editor.replace.drop')}<span className='pointer-coarse:hidden'> {t('editor.start.paste')}</span></p>
        </div>
        <form
          className='flex flex-col gap-1.5'
          onSubmit={(event) => {
            event.preventDefault();
            if (link.trim() && !pending) {
              void replace({url: link.trim()});
            }
          }}
        >
          <label htmlFor={linkId} className='text-sm font-medium text-fg'>{t('editor.start.url_label')}</label>
          <div className='flex gap-2'>
            <input
              id={linkId}
              type='url'
              inputMode='url'
              value={link}
              disabled={pending}
              placeholder={t('editor.start.url_placeholder')}
              onChange={(event) => setLink(event.target.value)}
              className='h-10 min-w-0 flex-1 rounded-lg border border-line-strong bg-deep px-2.5 text-base text-fg placeholder:text-muted outline-none focus:border-brand sm:text-sm'
            />
            <button type='submit' disabled={!link.trim() || pending} className='btn btn-secondary min-h-10'>
              <Link2 aria-hidden className='size-4'/>{t('editor.replace.use_link')}
            </button>
          </div>
        </form>
        {(error) ? <DialogError>{error}</DialogError> : null}
        {(generators.length) ? (
          <section aria-labelledby={makeId} className='flex flex-col gap-2.5 border-t border-line-strong pt-4'>
            <div>
              <h3 id={makeId} className='text-sm font-semibold text-white'>{t('editor.replace.make_title')}</h3>
              <p className='mt-0.5 text-xs text-muted'>{t('editor.replace.make_description')}</p>
            </div>
            <GeneratorGrid compact generators={generators} disabled={pending} onPick={(generator) => {
              setError(null);
              setMaking(generator);
            }}/>
          </section>
        ) : null}
        <div className='flex justify-end'>
          <button type='button' className='btn btn-secondary' onClick={onClose} disabled={pending}>{t('common.cancel')}</button>
        </div>
      </div>
    </Modal>
  );
}


export function ReplaceMediaButton({ state, generators }: {state: EditorDocumentState, generators: Array<EditorGenerator>}) {
  const { t } = useI18n();
  const [ open, setOpen ] = useState(false);
  return (
    <>
      <button
        type='button'
        disabled={state.renderLocked}
        aria-label={t('editor.replace.button')}
        title={t('editor.replace.button')}
        onClick={() => setOpen(true)}
        className='inline-flex min-h-8 items-center gap-1 rounded-full border border-line-strong px-2.5 text-xs font-semibold whitespace-nowrap text-muted hover:border-muted hover:text-fg disabled:cursor-not-allowed disabled:opacity-40'
      >
        <Replace aria-hidden className='size-3.5'/>{t('editor.replace.button')}
      </button>
      {(open) ? <ReplaceMediaDialog state={state} generators={generators} onClose={() => setOpen(false)}/> : null}
    </>
  );
}


// A generator's media (Alphabet Soup, a QR code...): its form again with what made it, the new one goes under the same
// steps. The text is changed without starting over
export function ChangeGeneratedButton({ state, generators }: {state: EditorDocumentState, generators: Array<EditorGenerator>}) {
  const { t } = useI18n();
  const titleId = useId();
  const [ open, setOpen ] = useState(false);
  const [ pending, setPending ] = useState(false);
  const made = state.document?.source_meta.generator;
  const generator = (made) ? generators.find((item) => item.id === made.id) : undefined;
  if (!made || !generator) {
    return null;
  }
  const label = (generator.params.some((param) => param.kind === 'text')) ? t('editor.replace.change_text') : t('editor.replace.change', {name: generator.name});
  return (
    <>
      <button
        type='button'
        disabled={state.renderLocked}
        onClick={() => setOpen(true)}
        className='inline-flex min-h-8 items-center gap-1 rounded-full border border-line-strong px-2.5 text-xs font-semibold whitespace-nowrap text-muted hover:border-muted hover:text-fg disabled:cursor-not-allowed disabled:opacity-40'
      >
        <PencilLine aria-hidden className='size-3.5'/>{label}
      </button>
      {(open) ? (
        <Modal anchor='top' labelledBy={titleId} onClose={() => !pending && setOpen(false)} className='max-w-md'>
          <div className='p-5 sm:p-6'>
            <GeneratorForm
              generator={generator}
              titleId={titleId}
              replacing
              initialParams={made.params}
              submitLabel={t('editor.replace.remake')}
              onCancel={() => setOpen(false)}
              onMake={async (params) => {
                setPending(true);
                const failure = await replaceOrSay(state, {generator: generator.id, params}, t);
                setPending(false);
                if (failure === null) {
                  setOpen(false);
                }
                return failure;
              }}
            />
          </div>
        </Modal>
      ) : null}
    </>
  );
}
