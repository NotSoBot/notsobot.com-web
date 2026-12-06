import { Crosshair, Image as ImageIcon, RotateCcw, Scissors, Timer, Trash2, Undo2, Wand2 } from 'lucide-react';
import { useId } from 'react';

import { ColorPicker } from '@/components/ui/ColorPicker';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { defaultParams, formatSeconds, paramLabel, STILL_EFFECT_ID, TRIM_EFFECT_ID } from '../stack';
import type { EditorEffect, EditorParam, EditorStep, EditorStroke } from '../types';
import type { EditorDocumentState } from '../useEditorDocument';
import type { PenSettings } from './SpatialOverlay';
import { OverlayMediaControl } from './OverlayMediaControl';
import { INPUT, SimpleParamControl } from './ParamControls';


const PEN_WIDTHS = [0.005, 0.01, 0.02, 0.04];


function OptionalTimeControl({ param, value, onChange, maximum }: {
  param: EditorParam,
  value: number | null,
  onChange: (value: number | null) => void,
  maximum: number,
}) {
  const { t } = useI18n();
  const id = useId();
  const label = (param.name === 'start') ? t('editor.settings.start') : t('editor.settings.end');
  return (
    <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
      <label htmlFor={id} className='text-sm text-muted'>{label}</label>
      <input
        id={id}
        type='number'
        min={0}
        max={maximum}
        step={0.1}
        placeholder={t('editor.settings.whole_clip')}
        value={value ?? ''}
        onChange={(event) => {
          const text = event.target.value;
          if (!text) {
            onChange(null);
            return;
          }
          const next = Number(text);
          if (Number.isFinite(next)) {
            onChange(Math.min(Math.max(next, 0), maximum));
          }
        }}
        className={INPUT}
      />
    </div>
  );
}


// a Trim/Still Frame time: what it's on, and the scrubber's moment on that clip
export interface TimeContext {
  // seconds, the clip as the Trims before the step left it
  duration: number,
  // the source's frame rate, for frame numbers and one-frame slider steps (0: unknown)
  fps: number,
  // the scrubbed frame's time on this step's clip, null when there's no scrubber or it's outside the clip
  current: number | null,
}


function TimeControl({ param, value, onChange, context }: {
  param: EditorParam,
  value: number | null,
  onChange: (value: number | null) => void,
  context: TimeContext,
}) {
  const { t } = useI18n();
  const id = useId();
  const maximum = (context.duration > 0) ? context.duration : (param.maximum ?? 600);
  const shown = Math.min(value ?? maximum, maximum);
  const step = (context.fps > 0) ? 1 / context.fps : 0.01;
  const set = (next: number) => {
    if (Number.isFinite(next)) {
      onChange(Math.round(Math.min(Math.max(next, 0), maximum) * 1000) / 1000);
    }
  };
  const frame = (context.fps > 0) ? Math.min(Math.round(shown * context.fps), Math.max(Math.round(maximum * context.fps) - 1, 0)) + 1 : null;
  const SMALL = 'inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs font-semibold text-brand-text hover:bg-surface-3 hover:text-white disabled:cursor-not-allowed disabled:opacity-50';
  return (
    <div className='flex flex-col gap-1.5'>
      <div className='flex items-center justify-between gap-2'>
        <label htmlFor={id} className='text-sm text-muted'>{paramLabel(param)}</label>
        <input
          type='number'
          aria-label={`${paramLabel(param)} (${t('editor.settings.seconds')})`}
          value={value ?? ''}
          min={0}
          max={maximum}
          step={0.01}
          // the line under the slider says "To the end", the box is too narrow for it
          placeholder={(param.optional) ? '–' : undefined}
          onChange={(event) => {
            if (!event.target.value) {
              if (param.optional) {
                onChange(null);
              }
              return;
            }
            set(Number(event.target.value));
          }}
          className='h-9 w-24 rounded-md border border-line-strong bg-deep px-2 text-right font-mono text-base text-fg tabular-nums outline-none focus:border-brand sm:h-8 sm:text-xs'
        />
      </div>
      <input
        id={id}
        type='range'
        min={0}
        max={maximum}
        step={step}
        value={shown}
        onChange={(event) => set(Number(event.target.value))}
        className='min-w-0 flex-1 accent-brand'
      />
      <div className='flex flex-wrap items-center gap-x-2 text-xs text-subtle'>
        <span className='font-mono tabular-nums'>
          {(value === null && param.optional) ? t('editor.settings.to_end') : formatSeconds(shown)}
          {(frame !== null && value !== null) ? ` · ${t('editor.settings.frame_number', {frame})}` : null}
        </span>
        <span className='flex-1'/>
        <button type='button' disabled={context.current === null} onClick={() => context.current !== null && set(context.current)} className={SMALL}>
          <Crosshair aria-hidden className='size-3.5'/>{t('editor.settings.use_current')}
        </button>
        {(param.optional && value !== null) ? (
          <button type='button' onClick={() => onChange(null)} className={SMALL}>{t('editor.settings.to_end')}</button>
        ) : null}
      </div>
    </div>
  );
}


function DrawControls({ strokes, onChange, pen, setPen, maxStrokes }: {
  strokes: Array<EditorStroke>,
  onChange: (value: Array<EditorStroke>) => void,
  pen: PenSettings,
  setPen: (pen: PenSettings) => void,
  maxStrokes: number,
}) {
  const { t } = useI18n();
  return (
    <div className='flex flex-col gap-3'>
      <p className='text-sm text-muted'>{t('editor.settings.draw')}</p>
      <div className='flex flex-wrap items-end gap-3'>
        <div className='min-w-0 flex-1 basis-full'>
          <ColorPicker label={t('editor.settings.pen_color')} value={pen.color} onChange={(color) => setPen({...pen, color})} alpha/>
        </div>
        <div role='radiogroup' aria-label={t('editor.settings.pen_width')} className='flex gap-1 rounded-lg border border-line-strong bg-deep p-1'>
          {PEN_WIDTHS.map((width) => (
            <button
              key={width}
              type='button'
              role='radio'
              aria-checked={pen.width === width}
              aria-label={`${t('editor.settings.pen_width')} ${Math.round(width * 1000) / 10}%`}
              onClick={() => setPen({...pen, width})}
              className={cn('flex size-9 items-center justify-center rounded-md transition-colors', (pen.width === width) ? 'bg-surface-3 ring-1 ring-brand/60' : 'hover:bg-surface-3/60')}
            >
              <span aria-hidden className={cn('rounded-full', (pen.width === width) ? 'bg-brand-text' : 'bg-white')} style={{width: 4 + width * 300, height: 4 + width * 300}}/>
            </button>
          ))}
        </div>
      </div>
      {(maxStrokes <= strokes.length) ? <p className='text-xs text-warning-text'>{t('editor.settings.strokes_limit')}</p> : null}
      <div className='flex flex-wrap gap-2'>
        <button
          type='button'
          disabled={!strokes.length}
          onClick={() => onChange(strokes.slice(0, -1))}
          className='inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm font-semibold text-fg hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-50'
        >
          <Undo2 aria-hidden className='size-3.5'/>{t('editor.settings.undo_stroke')}
        </button>
        <button
          type='button'
          disabled={!strokes.length}
          onClick={() => onChange([])}
          className='inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm font-semibold text-danger-text hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-50'
        >
          <Trash2 aria-hidden className='size-3.5'/>{t('editor.settings.clear_drawing')}
        </button>
      </div>
    </div>
  );
}


// default parameter map plus whether the current step differs from those defaults
export function stepResetInfo(effect: EditorEffect, step: EditorStep): {defaults: Record<string, unknown>, modified: boolean} {
  const defaults = defaultParams(effect);
  if (effect.id === 'text') {
    defaults.text = 'Text';
  }
  const modified = effect.params.length > 0 && JSON.stringify(step.params) !== JSON.stringify(defaults);
  return {defaults, modified};
}


export function StepSettings({ state, effect, step, pen, setPen, maxStrokes, duration, time, inline = false }: {
  state: EditorDocumentState,
  effect: EditorEffect,
  step: EditorStep,
  pen: PenSettings,
  setPen: (pen: PenSettings) => void,
  maxStrokes: number,
  // seconds, a video's length for text START/END (0: not a video, those are left out)
  duration: number,
  // Trim and Still Frame's clip, null where the step has none (after a Still Frame)
  time: TimeContext | null,
  inline?: boolean,
}) {
  const { t } = useI18n();
  const set = (name: string) => (value: unknown) => state.setParam(step.id, name, value);
  const timeParams = effect.params.filter((param) => param.optional && param.kind === 'number');
  const lockedBy = state.lockedBy(step.id);
  const shown = effect.params.filter((param) => !timeParams.includes(param));
  // this step's last change was turned down (`stepError` names it by its place), a field being typed in says so
  const refused = state.steps.findIndex((item) => item.id === step.id) === state.stepError?.index;
  // someone else is adjusting it, or the whole stack is off (someone's render)
  const locked = Boolean(lockedBy) || Boolean(state.editLock);
  const { defaults, modified: hasReset } = stepResetInfo(effect, step);

  return (
    <section
      aria-label={t('editor.settings', {name: effect.name})}
      data-locked={locked}
      className={cn('flex flex-col gap-3', (!inline) && 'rounded-[10px] border border-line-strong bg-bg p-3.5')}
    >
      {(!inline) ? (
        <div className='flex items-center justify-between gap-2'>
          <h3 className='text-sm font-semibold text-white'>{effect.name}</h3>
          {(hasReset && !locked) ? (
            <button
              type='button'
              onClick={() => state.setParams(step.id, defaults)}
              className='inline-flex min-h-8 items-center gap-1 rounded-md px-2 text-xs font-semibold text-muted hover:bg-surface hover:text-fg'
            >
              <RotateCcw aria-hidden className='size-3'/>{t('editor.step.reset')}
            </button>
          ) : null}
        </div>
      ) : null}
      {(lockedBy) ? <p role='status' className='text-xs text-warning-text'>{t('editor.room.adjusting', {name: lockedBy.username})}</p> : null}
      {/* someone else is dragging it in the activity: their soft lock, it's theirs until they let go */}
      <fieldset disabled={Boolean(lockedBy)} className='contents'>
      {(effect.temporal) ? (
        <p className='flex gap-1.5 text-xs text-subtle'><Timer aria-hidden className='mt-px size-3.5 shrink-0'/>{t('editor.settings.temporal')}</p>
      ) : null}
      {(effect.ml) ? (
        <p className='flex gap-1.5 text-xs text-subtle'><Wand2 aria-hidden className='mt-px size-3.5 shrink-0 text-brand-text'/>{t('editor.settings.ml')}</p>
      ) : null}
      {/* FFmpeg (2026-11-26): the `.ffmpeg` command's options, on this media only */}
      {(effect.id === 'ffmpeg') ? <p className='text-xs text-subtle'>{t('editor.settings.ffmpeg_note')}</p> : null}
      {(effect.id === STILL_EFFECT_ID) ? (
        <p className='flex gap-1.5 text-xs text-subtle'><ImageIcon aria-hidden className='mt-px size-3.5 shrink-0'/>{t('editor.settings.still_note')}</p>
      ) : null}
      {(effect.id === TRIM_EFFECT_ID && time) ? (() => {
        const start = Math.min(Number(step.params.start ?? 0), time.duration);
        const end = (typeof step.params.end === 'number') ? Math.min(step.params.end, time.duration) : time.duration;
        return (
          <p className='flex gap-1.5 text-xs text-subtle'>
            <Scissors aria-hidden className='mt-px size-3.5 shrink-0'/>
            {t('editor.settings.trim_keeps', {start: formatSeconds(start), end: formatSeconds(end), length: formatSeconds(Math.max(end - start, 0))})}
          </p>
        );
      })() : null}
      {(!effect.params.length) ? <p className='text-sm text-muted'>{t('editor.settings.none')}</p> : null}
      {shown.map((param) => {
        const value = step.params[param.name];
        switch (param.kind) {
          case 'number':
          case 'integer':
          case 'boolean':
          case 'choice':
          case 'color':
          case 'text':
            // (its own per step: what's being typed in one isn't shown in the next step's setting of the same name.
            // And per lock: a field turned off under the cursor may never blur, it starts over once it's on again)
            return <SimpleParamControl key={`${step.id}:${param.name}:${locked}`} param={param} value={value} onChange={set(param.name)} refused={refused}/>;
          case 'time':
            // the part of an uploaded file that's used: the file's control shows it, against the file's length
            if (param.name.startsWith('clip_')) {
              return null;
            }
            return (
              <TimeControl
                key={param.name}
                param={param}
                value={(typeof value === 'number') ? value : null}
                onChange={set(param.name)}
                context={time ?? {duration: 0, fps: 0, current: null}}
              />
            );
          case 'point':
            return <p key={param.name} className='text-sm text-muted'>{t('editor.settings.place_point')}</p>;
          case 'box':
            // an overlay's own control says where to place it
            return (effect.params.some((item) => item.kind === 'media')) ? null : <p key={param.name} className='text-sm text-muted'>{t('editor.settings.place_box')}</p>;
          case 'media':
            // its own per step: an upload still running, its error and the link box aren't the next step's
            return <OverlayMediaControl key={`${step.id}:${param.name}`} state={state} step={step} value={(typeof value === 'string') ? value : null}/>;
          case 'strokes':
            return (
              <DrawControls
                key={param.name}
                strokes={(value as Array<EditorStroke>) ?? []}
                onChange={set(param.name)}
                pen={pen}
                setPen={setPen}
                maxStrokes={maxStrokes}
              />
            );
          case 'steps':
            // a file's own effects: its file's control lists them
            return null;
          default: {
            // a kind this build doesn't know (the catalogue is the api's) shows nothing. One added to `EditorParamKind`
            // doesn't compile until it has a case here
            const unknown: never = param.kind;
            void unknown;
            return null;
          }
        }
      })}
      {(timeParams.length && duration > 0) ? (
        <div className='flex gap-2'>
          {timeParams.map((param) => (
            <OptionalTimeControl
              key={param.name}
              param={param}
              value={(typeof step.params[param.name] === 'number') ? step.params[param.name] as number : null}
              onChange={set(param.name)}
              maximum={Math.min(param.maximum ?? 600, Math.ceil(duration * 10) / 10)}
            />
          ))}
        </div>
      ) : null}
      </fieldset>
    </section>
  );
}
