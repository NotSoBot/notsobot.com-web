import { FileUp, ImagePlus, QrCode, Square, X } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

import { ColorPicker } from '@/components/ui/ColorPicker';
import { DialogError } from '@/components/ui/DialogError';
import { CharCounter } from '@/components/ui/form';
import { Modal } from '@/components/ui/Modal';
import { SearchInput } from '@/components/ui/SearchInput';
import { Spinner } from '@/components/ui/Spinner';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { defaultParams, paramLabel } from '../stack';
import type { EditorGenerator, EditorParam } from '../types';
import { prefersReducedMotion } from './media';
import { isSafePreviewUrl } from './StartScreen';


const INPUT = 'w-full rounded-lg border border-line-strong bg-deep px-2.5 text-base text-fg outline-none focus:border-brand sm:text-sm';


// The start screen's "Make one": generators whose media is the new document's start, its commands page preview as the
// tile (the same sample under each, like the effect tiles)
export function GeneratorGrid({ generators, disabled, onPick, compact = false, limit }: {
  generators: Array<EditorGenerator>,
  disabled: boolean,
  onPick: (generator: EditorGenerator) => void,
  // in a dialog (Replace media): smaller tiles, more to a row
  compact?: boolean,
  // capped at this many featured starters until Show all is clicked
  limit?: number,
}) {
  const { t } = useI18n();
  const visible = (limit !== undefined) ? generators.slice(0, limit) : generators;
  return (
    <ul className={cn('grid gap-2.5', (compact) ? 'grid-cols-3 gap-2 min-[420px]:grid-cols-4 sm:grid-cols-5' : 'grid-cols-3 sm:grid-cols-6')}>
      {visible.map((generator) => (
        <li key={generator.id}>
          <button
            type='button'
            disabled={disabled}
            onClick={() => onPick(generator)}
            aria-label={t('editor.generate.pick', {name: generator.name})}
            className='flex w-full flex-col gap-1.5 rounded-lg border border-line-strong bg-surface p-1.5 text-left transition-colors hover:border-subtle/50 hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <span className='flex aspect-square w-full items-center justify-center overflow-hidden rounded-md bg-deep'>
              {(generator.thumbnail && generator.thumbnail.mimetype.startsWith('image/')) ? (
                <img src={generator.thumbnail.url} alt='' loading='lazy' className='size-full object-cover'/>
              ) : (generator.id === 'canvas') ? (
                <Square aria-hidden className='size-7 fill-white/90 text-white/90'/>
              ) : (generator.id === 'qrcode') ? (
                <QrCode aria-hidden className='size-7 text-fg'/>
              ) : (
                <ImagePlus aria-hidden className='size-6 text-muted'/>
              )}
            </span>
            <span className='line-clamp-2 px-0.5 text-xs leading-snug font-semibold text-fg'>{generator.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}


function GeneratorField({ param, multiline, alpha = false, value, onChange }: {
  param: EditorParam,
  multiline: boolean,
  alpha?: boolean,
  value: unknown,
  onChange: (value: unknown) => void,
}) {
  const { t } = useI18n();
  const id = useId();
  switch (param.kind) {
    case 'text': {
      const text = String(value ?? '');
      const max = param.max_length ?? 200;
      return (
        <div className='flex flex-col gap-1.5'>
          <label htmlFor={id} className='flex justify-between gap-2 text-sm text-muted'>
            {(param.name !== 'text') ? paramLabel(param) : (multiline) ? t('editor.generate.lines') : t('editor.generate.text')}
            <CharCounter length={text.length} max={max}/>
          </label>
          {(multiline) ? (
            <textarea id={id} rows={3} maxLength={max} value={text} onChange={(event) => onChange(event.target.value)} data-autofocus className={`${INPUT} min-h-20 resize-y py-2`}/>
          ) : (
            <input id={id} maxLength={max} value={text} onChange={(event) => onChange(event.target.value)} data-autofocus className={`${INPUT} h-10`}/>
          )}
        </div>
      );
    }
    case 'integer':
    case 'number':
      return (
        <div className='flex items-center justify-between gap-2'>
          <label htmlFor={id} className='text-sm text-muted'>{paramLabel(param)}</label>
          <span className='flex items-center gap-1.5'>
          <input
            id={id}
            type='number'
            min={param.minimum}
            max={param.maximum}
            value={Number(value ?? param.default)}
            onChange={(event) => onChange(Number(event.target.value))}
            className={`${INPUT} h-9 w-28 text-right font-mono tabular-nums`}
          />
          <span aria-hidden className='w-5 text-xs text-subtle'>{(param.name === 'width' || param.name === 'height' || param.name === 'size') ? 'px' : ''}</span>
          </span>
        </div>
      );
    case 'color': {
      const current = String(value ?? param.default);
      const baseRgb = /^#[0-9a-f]{6}/i.test(current) ? current.slice(0, 7) : '#ffffff';
      const isTransparent = alpha && /^#[0-9a-f]{6}00$/i.test(current);
      return (
        <ColorPicker label={paramLabel(param)} value={current} onChange={onChange} alpha={alpha}>
          {(alpha) ? (
            <button
              type='button'
              aria-pressed={isTransparent}
              onClick={() => onChange((isTransparent) ? baseRgb : `${baseRgb}00`)}
              className={cn(
                'ml-auto inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors',
                (isTransparent) ? 'border-brand bg-brand/15 text-white' : 'border-line-strong text-muted hover:bg-surface-3 hover:text-fg',
              )}
            >
              <span aria-hidden className='size-3.5 rounded-sm border border-white/25' style={{background: 'repeating-conic-gradient(rgb(255 255 255 / 0.14) 0% 25%, rgb(255 255 255 / 0.34) 0% 50%) 50% / 7px 7px'}}/>
              {t('editor.generate.transparent')}
            </button>
          ) : null}
        </ColorPicker>
      );
    }
    case 'boolean':
    case 'choice':
    case 'point':
    case 'box':
    case 'strokes':
    case 'time':
    case 'media':
    case 'steps':
      // no generator asks for these, one that did is made with its default
      return null;
    default: {
      // a kind this build doesn't know (the catalogue is the api's) shows nothing. One added to `EditorParamKind`
      // doesn't compile until it has a case here
      const unknown: never = param.kind;
      void unknown;
      return null;
    }
  }
}


// One generator's fields, then made into a new document (the dialog stays open, with the api's reason, if it can't be)
export type GeneratorPortrait = {file: File} | {url: string};


// A card's portrait (Lucia's): a picture, gif or video from the device or a link. Optional, the card has its own
function PortraitField({ value, onChange }: {value: GeneratorPortrait | null, onChange: (value: GeneratorPortrait | null) => void}) {
  const { t } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);
  const linkId = useId();
  const [ link, setLink ] = useState('');
  // a picked file's object url, made and let go by the same effect (made while rendering, a render React ran twice
  // left one behind, and the one in use could be let go under the picture)
  const file = (value && 'file' in value) ? value.file : null;
  const [ fileUrl, setFileUrl ] = useState<{file: File, url: string} | null>(null);
  useEffect(() => {
    if (!file) {
      setFileUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setFileUrl({file, url});
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const preview = (value && 'url' in value) ? value.url : (fileUrl && fileUrl.file === file) ? fileUrl.url : null;
  const safePreview = (preview && isSafePreviewUrl(preview)) ? preview : null;
  const isVideo = Boolean(value && 'file' in value && value.file.type.startsWith('video/'));
  return (
    <div className='flex flex-col gap-2 rounded-lg border border-line-strong p-2.5'>
      <span className='text-sm text-muted'>{t('editor.generate.portrait')}</span>
      {(value) ? (
        <div className='flex items-center gap-2.5'>
          {(!safePreview) ? (
            // (a picked file's url is there a moment after the file is)
            <span aria-hidden className='size-14 shrink-0 rounded-md bg-deep'/>
          ) : (isVideo) ? (
            <video src={safePreview} muted autoPlay={!prefersReducedMotion()} loop={!prefersReducedMotion()} controls={prefersReducedMotion()} playsInline className='size-14 shrink-0 rounded-md bg-deep object-cover'/>
          ) : (
            <img src={safePreview} alt='' className='size-14 shrink-0 rounded-md bg-deep object-cover'/>
          )}
          <span className='min-w-0 flex-1 truncate text-sm text-fg'>{('file' in value) ? value.file.name : value.url}</span>
          <button type='button' aria-label={t('editor.generate.portrait_remove')} title={t('editor.generate.portrait_remove')} onClick={() => onChange(null)} className='flex size-9 items-center justify-center rounded-md text-muted hover:text-fg'>
            <X aria-hidden className='size-4'/>
          </button>
        </div>
      ) : (
        <p className='text-xs text-subtle'>{t('editor.generate.portrait_hint')}</p>
      )}
      <input
        ref={fileRef}
        type='file'
        accept='image/*,video/*'
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) {
            onChange({file});
          }
        }}
      />
      <div className='flex gap-1.5'>
        <button type='button' className='btn btn-secondary min-h-9 shrink-0 px-3 text-sm' onClick={() => fileRef.current?.click()}>
          <FileUp aria-hidden className='size-4'/>{t('editor.generate.portrait_upload')}
        </button>
        <label htmlFor={linkId} className='sr-only'>{t('editor.overlay.link')}</label>
        <input
          id={linkId}
          type='url'
          value={link}
          placeholder={t('editor.overlay.link')}
          onChange={(event) => setLink(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && link.trim()) {
              event.preventDefault();
              onChange({url: link.trim()});
              setLink('');
            }
          }}
          onBlur={() => {
            if (link.trim()) {
              onChange({url: link.trim()});
              setLink('');
            }
          }}
          className='h-9 min-w-0 flex-1 rounded-md border border-line-strong bg-deep px-2.5 text-base text-fg outline-none focus:border-brand sm:text-sm'
        />
      </div>
    </div>
  );
}


// One generator's fields and its Make button: in its own dialog on the start screen, inside Replace media's dialog there
// (`replacing`: no portrait, the card keeps its own, and the button says what happens)
// Blank Canvas's shapes, one press for both numbers (within the api's 16-2048)
const CANVAS_SIZES = [
  {key: 'square', width: 1024, height: 1024},
  {key: 'wide', width: 1920, height: 1080},
  {key: 'tall', width: 1080, height: 1920},
  {key: 'banner', width: 1500, height: 500},
] as const;


export function GeneratorForm({ generator, onCancel, onMake, titleId, replacing = false, cancelLabel, initialParams, submitLabel }: {
  generator: EditorGenerator,
  onCancel: () => void,
  // `portrait`: the card's picture (generators with a `portrait_effect`), it becomes the source with that effect on it
  onMake: (params: Record<string, unknown>, portrait: GeneratorPortrait | null) => Promise<string | null>,
  titleId?: string,
  replacing?: boolean,
  cancelLabel?: string,
  // Change text: what made the media now (the api's checked params), over the generator's defaults
  initialParams?: Record<string, unknown>,
  submitLabel?: string,
}) {
  const { t } = useI18n();
  const [ portrait, setPortrait ] = useState<GeneratorPortrait | null>(null);
  const [ params, setParams ] = useState<Record<string, unknown>>(() => ({...defaultParams(generator), ...initialParams}));
  const [ pending, setPending ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);
  const portraitShown = Boolean(generator.portrait_effect && !replacing);

  const text = generator.params.find((param) => param.kind === 'text');
  const missingText = Boolean(text && !String(params[text.name] ?? '').trim());

  return (
    <form
      className='flex flex-col gap-4'
      data-state={(pending) ? 'pending' : (error) ? 'error' : 'idle'}
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending || missingText) {
          return;
        }
        setPending(true);
        setError(null);
        const failure = await onMake(params, (portraitShown) ? portrait : null);
        if (failure !== null) {
          setError(failure);
          setPending(false);
        }
      }}
    >
      <div className='flex items-center gap-3 pr-10'>
        {(generator.thumbnail && generator.thumbnail.mimetype.startsWith('image/')) ? (
          <img src={generator.thumbnail.url} alt='' className='size-12 shrink-0 rounded-md object-cover'/>
        ) : null}
        <h2 id={titleId} className='text-lg font-semibold text-white'>{generator.name}</h2>
      </div>
      {(generator.multiline) ? <p className='-mt-2 text-xs text-subtle'>{t('editor.generate.lines_hint')}</p> : null}
      {(generator.id === 'canvas') ? (
        <div role='group' aria-label={t('editor.generate.sizes')} className='flex flex-wrap gap-1.5'>
          {CANVAS_SIZES.map((size) => {
            const on = Number(params.width) === size.width && Number(params.height) === size.height;
            return (
              <button
                key={size.key}
                type='button'
                aria-pressed={on}
                onClick={() => setParams((current) => ({...current, width: size.width, height: size.height}))}
                className={cn('flex min-h-9 flex-col items-start rounded-lg border px-2.5 py-1 text-left text-xs transition-colors', (on) ? 'border-brand bg-brand/15 text-white' : 'border-line-strong text-muted hover:text-fg')}
              >
                <span className='font-semibold'>{t(`editor.generate.size_${size.key}`)}</span>
                <span className='font-mono tabular-nums text-subtle'>{size.width}×{size.height}</span>
              </button>
            );
          })}
        </div>
      ) : null}
      {generator.params.map((param) => (
        <GeneratorField
          key={param.name}
          param={param}
          multiline={generator.multiline}
          alpha={generator.id === 'canvas'}
          value={params[param.name]}
          onChange={(value) => setParams((current) => ({...current, [param.name]: value}))}
        />
      ))}
      {(portraitShown) ? <PortraitField value={portrait} onChange={setPortrait}/> : null}
      {(error) ? <DialogError>{error}</DialogError> : null}
      <div className='flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
        <button type='button' className='btn btn-secondary' onClick={onCancel} disabled={pending}>{cancelLabel ?? t('common.cancel')}</button>
        <button type='submit' className='btn btn-primary' disabled={pending || missingText}>
          {(pending) ? <Spinner className='size-4 border-cta-ink/35 border-t-cta-ink'/> : null}
          {(pending) ? t('editor.generate.making', {name: generator.name}) : submitLabel ?? ((replacing) ? t('editor.replace.make') : t('editor.generate.make'))}
        </button>
      </div>
    </form>
  );
}


export function GeneratorPickerModal({ generators, onPick, onClose }: {
  generators: Array<EditorGenerator>,
  onPick: (generator: EditorGenerator) => void,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const [ query, setQuery ] = useState('');
  const normalized = query.trim().toLowerCase();
  const filtered = useMemo(() => (
    (!normalized)
      ? generators
      : generators.filter((generator) => (
        generator.name.toLowerCase().includes(normalized) || generator.id.toLowerCase().includes(normalized)
      ))
  ), [generators, normalized]);

  return (
    <Modal anchor='top' labelledBy={titleId} onClose={onClose} className='max-w-xl'>
      <div className='flex flex-col'>
        <div className='flex flex-col gap-3 border-b border-line p-4 sm:px-5 sm:pt-5 sm:pb-4'>
          <div>
            <h2 id={titleId} className='pr-10 text-lg font-semibold text-white'>{t('editor.generate.modal_title')}</h2>
            <p className='mt-0.5 text-sm text-muted'>{t('editor.generate.description')}</p>
          </div>
          {(generators.length > 6) ? (
            <SearchInput
              size='sm'
              value={query}
              onValueChange={setQuery}
              placeholder={t('editor.generate.search')}
            />
          ) : null}
        </div>
        <div className='max-h-[min(62dvh,480px)] overflow-y-auto p-4 sm:p-5'>
          {(filtered.length) ? (
            <GeneratorGrid compact generators={filtered} disabled={false} onPick={onPick}/>
          ) : (
            <p className='py-6 text-center text-sm text-muted'>{t('editor.generate.no_match', {query: query.trim()})}</p>
          )}
        </div>
      </div>
    </Modal>
  );
}


export function GeneratorDialog({ generator, onClose, onBack, onMake }: {
  generator: EditorGenerator,
  onClose: () => void,
  onBack?: () => void,
  onMake: (params: Record<string, unknown>, portrait: GeneratorPortrait | null) => Promise<string | null>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const [ busy, setBusy ] = useState(false);
  return (
    <Modal anchor='top' labelledBy={titleId} onClose={() => !busy && onClose()} className='max-w-md'>
      <div className='p-5 sm:p-6'>
        <GeneratorForm
          generator={generator}
          titleId={titleId}
          cancelLabel={(onBack) ? t('editor.replace.back') : undefined}
          onCancel={onBack ?? onClose}
          onMake={async (params, portrait) => {
            setBusy(true);
            const failure = await onMake(params, portrait);
            setBusy(false);
            return failure;
          }}
        />
      </div>
    </Modal>
  );
}
