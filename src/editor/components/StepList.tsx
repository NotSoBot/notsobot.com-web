import { ArrowDown, ArrowUp, ChevronDown, Eye, EyeOff, GripVertical, MessageCircleQuestion, RotateCcw, X } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';

import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { FormulaContext, type FormulaContextValue } from '../formulas';
import type { EditorDocumentState } from '../useEditorDocument';
import { StepCursors, useCursorSend } from './RoomCursors';
import type { PenSettings } from './SpatialOverlay';
import { StepSettings, stepResetInfo, type TimeContext } from './StepSettings';
import { useStepSummary } from './useStepSummary';


export interface StepListSettingsProps {
  pen: PenSettings,
  setPen: (pen: PenSettings) => void,
  maxStrokes: number,
  duration: number,
  time: TimeContext | null,
  formulaContext: FormulaContextValue,
}


export function StepList({ state, settings }: {state: EditorDocumentState, settings?: StepListSettingsProps}) {
  const { t } = useI18n();
  const summarize = useStepSummary();
  const { steps, effectsById, selectedId, stepError } = state;
  const [ dragged, setDragged ] = useState<string | null>(null);
  const [ over, setOver ] = useState<number | null>(null);
  const sendCursor = useCursorSend();
  // the row being dragged, while it's still there: one someone else removed mid-drag never hears its drag end
  const dragging = (dragged && steps.some((step) => step.id === dragged)) ? dragged : null;
  // a change that was turned down without naming a step (someone else is adjusting it, too many at once): it was put
  // back, this says why (the api's own words: "This step can't run" isn't what happened). It used to be shown nowhere,
  // the change just undid itself
  const refusal = (stepError && stepError.index === null && stepError.message) ? (
    <p role='alert' className='text-xs text-danger-text'>{stepError.message}</p>
  ) : null;

  if (!steps.length) {
    return (
      <>
        {refusal}
        <p className='rounded-lg border border-dashed border-line-strong p-4 text-sm text-muted'>{t('editor.edits_empty')}</p>
      </>
    );
  }

  const onKeyDown = (stepId: string, index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!event.altKey || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) {
      return;
    }
    event.preventDefault();
    state.moveStep(stepId, index + ((event.key === 'ArrowUp') ? -1 : 1));
  };

  return (
    <>
    {refusal}
    <ol
      className='flex flex-col gap-2'
      onPointerLeave={() => sendCursor?.(null)}
      onDragLeave={(event) => {
        // out of the list altogether: no row is the drop's anymore. WebKit doesn't say where the drag went
        // (`relatedTarget` is null), there it's by where the pointer is: every leave between a row's own parts cleared
        // the ring, which blinked
        const into = event.relatedTarget as Node | null;
        const rect = event.currentTarget.getBoundingClientRect();
        const inside = (into)
          ? event.currentTarget.contains(into)
          : rect.left <= event.clientX && event.clientX < rect.right && rect.top <= event.clientY && event.clientY < rect.bottom;
        if (!inside) {
          setOver(null);
        }
      }}
    >
      {steps.map((step, index) => {
        const effect = effectsById.get(step.effect);
        const name = effect?.name ?? step.effect;
        const selected = step.id === selectedId;
        const failed = stepError?.index === index;
        const summary = summarize(effect, step);
        const lockedBy = state.lockedBy(step.id);
        // someone else is adjusting it, or the whole stack is off (watching, someone's render)
        const locked = Boolean(lockedBy) || Boolean(state.editLock);
        const expanded = Boolean(selected && !state.watching && settings && effect);
        const reset = (expanded && effect && effect.params.length > 0) ? stepResetInfo(effect, step) : null;
        return (
          <li
            key={step.id}
            data-step-id={step.id}
            data-state={(failed) ? 'failed' : (selected) ? 'selected' : 'idle'}
            data-locked={locked}
            // (a `fieldset disabled` around the list turns its buttons off, not a row's dragging)
            draggable={!locked}
            onPointerEnter={() => sendCursor?.({at: 'step', step_id: step.id})}
            onDragStart={(event) => {
              setDragged(step.id);
              event.dataTransfer.effectAllowed = 'move';
            }}
            onDragOver={(event) => {
              if (dragging) {
                event.preventDefault();
                setOver(index);
              }
            }}
            onDrop={(event) => {
              event.preventDefault();
              if (dragging) {
                state.moveStep(dragging, index);
              }
              setDragged(null);
              setOver(null);
            }}
            onDragEnd={() => {
              setDragged(null);
              setOver(null);
            }}
            className={cn(
              'flex flex-col overflow-hidden rounded-xl border transition-colors',
              (selected) ? 'border-brand/70 bg-surface-3' : 'border-line-strong bg-bg',
              (failed) && 'border-danger',
              (over === index && dragging && dragging !== step.id) && 'ring-2 ring-brand',
              (dragging === step.id) && 'opacity-50',
            )}
          >
            <div className='flex items-center gap-1 py-1 pr-1 pl-2'>
              <GripVertical aria-hidden className='size-3.5 shrink-0 cursor-grab text-subtle max-sm:hidden'/>
              <button
                type='button'
                aria-expanded={(settings && !state.watching) ? expanded : undefined}
                aria-pressed={selected}
                aria-description={t('editor.step.move')}
                onClick={() => state.setSelectedId((selected) ? null : step.id)}
                onKeyDown={onKeyDown(step.id, index)}
                className='flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md p-1 text-left'
              >
                <span className='flex min-w-0 flex-1 flex-col justify-center gap-0.5'>
                  <span className={cn('text-sm font-semibold', (step.hidden) ? 'text-subtle line-through' : 'text-white')}>
                    {index + 1}. {name}
                    {(step.hidden) ? <span className='ml-1.5 text-xs font-normal no-underline'>({t('editor.step.hidden')})</span> : null}
                  </span>
                  {(summary) ? <span className='truncate font-mono text-xs text-muted'>{summary}</span> : null}
                  {(failed && stepError) ? <span className='text-xs text-danger-text'>{t('editor.step.error', {message: stepError.message})}</span> : null}
                  {(lockedBy) ? <span className='text-xs text-warning-text'>{t('editor.room.adjusting', {name: lockedBy.username})}</span> : null}
                </span>
                {(!state.watching && effect) ? (
                  <ChevronDown aria-hidden className={cn('size-4 shrink-0 text-subtle transition-transform', expanded && 'rotate-180 text-brand-text')}/>
                ) : null}
              </button>
              <StepCursors stepId={step.id}/>
              {(reset) ? (
                <button
                  type='button'
                  aria-label={t('editor.step.reset_label', {name})}
                  title={t('editor.step.reset')}
                  disabled={!reset.modified || locked}
                  onClick={() => state.setParams(step.id, reset.defaults)}
                  className='flex size-9 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-fg disabled:pointer-events-none disabled:opacity-30'
                >
                  <RotateCcw aria-hidden className='size-4'/>
                </button>
              ) : null}
              <button
                type='button'
                aria-label={(step.hidden) ? t('editor.step.show', {name}) : t('editor.step.hide', {name})}
                disabled={Boolean(lockedBy)}
                onClick={() => state.toggleStep(step.id)}
                className='flex size-9 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-fg'
              >
                {(step.hidden) ? <EyeOff aria-hidden className='size-[18px]'/> : <Eye aria-hidden className='size-[18px]'/>}
              </button>
              <button
                type='button'
                aria-label={t('editor.step.remove', {name})}
                disabled={Boolean(lockedBy)}
                onClick={() => state.removeStep(step.id)}
                className='flex size-9 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-danger-text'
              >
                <X aria-hidden className='size-[18px]'/>
              </button>
            </div>
            {(expanded && settings && effect) ? (
              <div className='flex flex-col gap-3 border-t border-line bg-bg/80 px-3 pt-2.5 pb-3'>
                {(step.inputs && Object.keys(step.inputs).length) ? (
                  <div className='flex flex-col gap-1.5 rounded-lg border border-brand/30 bg-brand/10 p-2.5'>
                    <span className='text-xs text-muted'>{t('editor.inputs.step_asks')}</span>
                    {Object.entries(step.inputs).map(([ inputName, question ]) => (
                      <span key={inputName} className='flex items-center gap-1.5 text-sm text-fg'>
                        <MessageCircleQuestion aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
                        <span className='min-w-0 flex-1 truncate'>{question}</span>
                        <button
                          type='button'
                          aria-label={t('editor.inputs.remove', {question})}
                          title={t('editor.inputs.remove', {question})}
                          onClick={() => {
                            const { [inputName]: _, ...rest } = step.inputs!;
                            state.setStepInputs({[step.id]: (Object.keys(rest).length) ? rest : undefined});
                          }}
                          className='flex size-8 items-center justify-center rounded text-muted hover:text-fg'
                        >
                          <X aria-hidden className='size-3.5'/>
                        </button>
                      </span>
                    ))}
                  </div>
                ) : null}
                <FormulaContext.Provider value={settings.formulaContext}>
                  <StepSettings
                    inline
                    state={state}
                    effect={effect}
                    step={step}
                    pen={settings.pen}
                    setPen={settings.setPen}
                    maxStrokes={settings.maxStrokes}
                    duration={settings.duration}
                    time={settings.time}
                  />
                </FormulaContext.Provider>
                {(steps.length > 1) ? (
                  <div className='flex items-center gap-1.5 border-t border-line pt-2.5 sm:hidden'>
                    <button
                      type='button'
                      aria-label={t('editor.step.move_up', {name})}
                      title={t('editor.step.move_up', {name})}
                      disabled={index === 0 || locked}
                      onClick={() => state.moveStep(step.id, index - 1)}
                      className='inline-flex min-h-9 items-center gap-1 rounded-md border border-line-strong px-2.5 text-xs font-semibold text-muted hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-35'
                    >
                      <ArrowUp aria-hidden className='size-3.5'/>
                    </button>
                    <button
                      type='button'
                      aria-label={t('editor.step.move_down', {name})}
                      title={t('editor.step.move_down', {name})}
                      disabled={index === steps.length - 1 || locked}
                      onClick={() => state.moveStep(step.id, index + 1)}
                      className='inline-flex min-h-9 items-center gap-1 rounded-md border border-line-strong px-2.5 text-xs font-semibold text-muted hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-35'
                    >
                      <ArrowDown aria-hidden className='size-3.5'/>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
    </>
  );
}
