import { ArrowLeft, BookmarkPlus, Code2, Eye, GitFork, LayoutTemplate, Lock, MoreHorizontal, Plus, Redo2, Undo2 } from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

import { Chip } from '@/components/ui/Chip';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Modal, openModalCount } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useDismiss } from '@/hooks/useDismiss';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

import { EditorErrorCodes, type EditorHost } from '../api';
import { valuesBefore, VALUE_EFFECT_ID, type FormulaContextValue } from '../formulas';
import { addsAudio, newStep, overlaysVideo, stackKind, stepTimeline } from '../stack';
import type { EditorCatalogue, EditorEffect, EditorTemplate } from '../types';
import { useEditorDocument } from '../useEditorDocument';
import { usePublishPipStatus } from '../hosts/pip';
import { EffectPicker } from './EffectPicker';
import { ForkButton, ForkDialog } from './ForkRoom';
import { LobbyPeople } from './LobbyPeople';
import { LeaveRoomDialog } from './RoomModeration';
import { isAudioMimetype, prefersReducedMotion } from './media';
import { MediaScriptDialog } from './MediaScriptCopy';
import { PreviewStage } from './PreviewStage';
import { ChangeGeneratedButton, ReplaceMediaButton } from './ReplaceMedia';
import { RoomInviteButton } from './RoomInvite';
import { RenderPanel } from './RenderPanel';
import { CursorProvider } from './RoomCursors';
import { SaveTemplateDialog } from './SaveTemplate';
import { askedInputs, FillInputsDialog } from './TemplateInputs';
import { StepList } from './StepList';
import type { TimeContext } from './StepSettings';
import { SaveLoadedTemplateButton, TemplatePickerDialog } from './TemplatePicker';
import type { PenSettings } from './SpatialOverlay';


type ToolsDialog = 'templates' | 'save-template' | 'fork' | 'mediascript' | null;


function mediaChip(
  meta: {mimetype: string, width: number, height: number, framecount: number, duration: number},
  frames: (count: number) => string,
): string {
  const type = meta.mimetype.split('/')[1]?.toUpperCase() ?? '';
  const parts = [type];
  if (meta.width && meta.height) {
    parts.push(`${meta.width}×${meta.height}`);
  }
  if (meta.framecount > 1) {
    parts.push(frames(meta.framecount));
  } else if (meta.duration) {
    parts.push(`${meta.duration.toFixed(1)}s`);
  }
  return parts.join(' · ');
}


// The editor itself, the same in both hosts. The host gives it the api and what's different about where it runs
export function EditorApp({ host, documentId, catalogue, addEffectId = null, askInputs = false, onLaunchUsed }: {
  host: EditorHost,
  documentId: string,
  catalogue: EditorCatalogue,
  // just started from a template: its questions are asked once the document's here (`FillInputsDialog`)
  askInputs?: boolean,
  // the commands page's Try it: this effect goes on once the document's here (only on one with no steps yet)
  addEffectId?: string | null,
  // both of those were seen to, once: the web drops them from the url here (one call for the two. Each used to have its
  // own, and with both set the second one's navigation put the first one's `?fill=true` back)
  onLaunchUsed?: () => void,
}) {
  const { t, plural } = useI18n();
  const state = useEditorDocument(host, documentId, catalogue);
  const [ pen, setPen ] = useState<PenSettings>({color: '#ff3b3b', width: 0.01});
  // one of their templates they loaded here, "Save template" writes changes back into it
  const [ loadedTemplate, setLoadedTemplate ] = useState<EditorTemplate | null>(null);
  const { document, loadError, selectedStep, effectsById } = state;

  // the template's questions: after starting from one, or loading one from Templates
  const [ filling, setFilling ] = useState(false);
  // Back out of a group room they made asks first: close and delete it, or leave it open
  const [ leaving, setLeaving ] = useState(false);
  // narrow screens: the effects are a sheet from the Add effect bar at the bottom, the preview stays the page's top
  const [ pickerOpen, setPickerOpen ] = useState(false);
  // Tools & templates popover menu in the top bar, and whichever secondary dialog it opens
  const [ toolsOpen, setToolsOpen ] = useState(false);
  const [ activeDialog, setActiveDialog ] = useState<ToolsDialog>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  useDismiss(toolsRef, toolsOpen, () => setToolsOpen(false));
  const pickerTitleId = useId();
  const previewRef = useRef<HTMLDivElement>(null);
  const launchedRef = useRef(false);
  const { addStep } = state;
  useEffect(() => {
    if (launchedRef.current || !document || (!askInputs && !addEffectId)) {
      return;
    }
    launchedRef.current = true;
    if (askInputs && askedInputs(document.steps, effectsById).length) {
      setFilling(true);
    }
    const effect = (addEffectId) ? effectsById.get(addEffectId) : undefined;
    if (effect && !document.steps.length) {
      addStep(newStep(effect));
    }
    onLaunchUsed?.();
  }, [addEffectId, addStep, askInputs, document, effectsById, onLaunchUsed]);

  // ctrl/cmd+z and shift+ctrl/cmd+z (or ctrl+y), not while typing in a field
  const { undo, redo } = state;
  const onKeyDown = useCallback((event: KeyboardEvent) => {
    // a dialog is open over the editor (Fork, Room settings, Invite): the stack under it stays as it is
    if (openModalCount()) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
      return;
    }
    if (!(event.ctrlKey || event.metaKey)) {
      return;
    }
    const key = event.key.toLowerCase();
    if (key === 'z' && !event.shiftKey) {
      event.preventDefault();
      undo();
    } else if ((key === 'z' && event.shiftKey) || key === 'y') {
      event.preventDefault();
      redo();
    }
  }, [undo, redo]);
  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);
  // the Activity's small window when they tab out (hosts/pip.tsx): this edit's name and latest preview
  const pipPreview = state.preview;
  usePublishPipStatus((state.document && host.fullscreen) ? {
    kind: 'editor',
    title: state.document.lobby_name || state.document.source.filename,
    // (a sound has no picture: the small window keeps its icon, an <img> of an mp3 was a blank)
    previewUrl: (pipPreview && !isAudioMimetype(pipPreview.mimetype)) ? pipPreview.url : null,
    previewIsVideo: Boolean(pipPreview?.mimetype.startsWith('video/')),
    people: (state.room) ? Math.max(1, state.editors.length) : 1,
    // who's editing it with them, for the window's corner
    faces: (state.room) ? state.editors.map((member) => ({user_id: member.user_id, username: member.username, avatar_url: member.avatar_url})) : [],
    watching: state.watching,
    // a solo edit has no room
    room: {name: state.document.lobby_name ?? null, locked: Boolean(state.document.locked), solo: !state.room},
  } : null);
  // the values the selected step's formulas can use, and a Value step's own range for its number
  const formulaContext = useMemo<FormulaContextValue>(() => ({
    values: valuesBefore(state.steps, selectedStep?.id ?? null),
    range: (selectedStep?.effect === VALUE_EFFECT_ID) ? {minimum: Number(selectedStep.params.minimum ?? 0), maximum: Number(selectedStep.params.maximum ?? 100)} : undefined,
  }), [selectedStep, state.steps]);

  if (loadError) {
    // gone (deleted, expired, never there) has nothing to try again. Anything else (the network, a timeout, the api
    // down) used to say "doesn't exist" too
    const missing = loadError.status === 404 || loadError.code === EditorErrorCodes.UNKNOWN_EDITOR_DOCUMENT;
    return (
      <div data-state={(missing) ? 'missing' : 'failed'} className='contents'>
        <FullPageMessage title={(missing) ? t('editor.load_error') : t('editor.session.failed')}>
          <div className='flex flex-wrap items-center justify-center gap-2'>
            {(host.onLeave) ? <button type='button' className='btn btn-secondary' onClick={host.onLeave}>{t(host.leaveLabel ?? 'editor.back')}</button> : null}
            {(missing) ? null : <button type='button' className='btn btn-primary' onClick={() => state.reload()}>{t('common.retry')}</button>}
          </div>
        </FullPageMessage>
      </div>
    );
  }
  if (!document) {
    return (
      <div data-state='loading' className='contents'>
        <FullPageMessage>
          <Spinner/>
          <p role='status' className='text-sm text-muted'>{t('editor.opening')}</p>
        </FullPageMessage>
      </div>
    );
  }

  const meta = document.source_meta;
  // recorded since 2026-11-25, before that: gifs and other animated images have no sound, videos usually do
  const assets = document.assets ?? [];
  // a video overlaid on a picture brings its sound along
  const overlayAudio = meta.kind === 'image' && overlaysVideo(state.steps, assets.filter((asset) => asset.audio));
  const hasAudio = meta.kind === 'audio' || (meta.kind === 'video' && (meta.audio ?? meta.mimetype.startsWith('video/'))) || addsAudio(state.steps) || overlayAudio;
  // after a Still Frame it's an image, only image effects can follow. A video overlaid on a picture makes it a video
  const pickerKind = stackKind(meta.kind, state.steps, assets);
  const proxy = document.proxy;
  // a gif's own probe can lack these, its proxy (a video) has them
  const sourceDuration = meta.duration || proxy?.duration || 0;
  const sourceFps = meta.fps || proxy?.fps || 0;
  const timeline = (selectedStep) ? stepTimeline(state.steps, selectedStep.id, sourceDuration) : null;
  // the scrubbed frame (frame previews only) on the selected step's clip, for "Use current frame"
  const scrubbed = (state.mode === 'frame' && proxy?.fps) ? state.frame / proxy.fps - (timeline?.offset ?? 0) : null;
  const time: TimeContext | null = (timeline) ? {
    duration: timeline.duration,
    fps: sourceFps,
    current: (scrubbed !== null && 0 <= scrubbed && scrubbed < timeline.duration) ? Math.round(scrubbed * 1000) / 1000 : null,
  } : null;
  const addEffect = (effect: EditorEffect) => state.addStep(newStep(effect));
  const editLock = state.editLock;
  const ownsRoom = Boolean(state.room?.you && document.user_id === state.room.you);
  const saveLabel = (state.saveState === 'saving') ? t('editor.save.saving') : (state.saveState === 'error') ? t('editor.save.error') : t('editor.save.saved');
  const hasVisibleSteps = state.steps.some((step) => !step.hidden);
  const stackSaved = Boolean(state.steps.length) && state.saveState === 'saved';

  const openTool = (dialog: Exclude<ToolsDialog, null>) => {
    setToolsOpen(false);
    setActiveDialog(dialog);
  };

  return (
    <CursorProvider room={state.room ?? null} documentId={document.id} editors={state.editors}>
    {/* on wide screens the editor is the window's height (under the site's navbar on the web) and each column scrolls on
        its own, so a long effect list never pushes Render out of reach. narrow screens scroll as one page */}
    <div data-state='ready' data-edit-lock={editLock ?? 'none'} data-save-state={state.saveState} className={cn('flex flex-col bg-bg text-fg', (host.fullscreen) ? 'min-h-[var(--editor-height,100dvh)] lg:h-[var(--editor-height,100dvh)]' : 'min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-4rem-1px)]')}>
      <div className='flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line-strong bg-deep px-3 py-2 sm:px-5 sm:py-2.5'>
        {(host.onLeave) ? (
          <button type='button' onClick={(ownsRoom) ? () => setLeaving(true) : host.onLeave} className='inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-muted hover:bg-surface hover:text-fg'>
            <ArrowLeft aria-hidden className='size-4'/>{t(host.leaveLabel ?? 'editor.back_edits')}
          </button>
        ) : null}
        <div className='flex min-w-0 flex-[1_1_220px] flex-wrap items-center gap-x-2 gap-y-1.5'>
          <h1 className='min-w-0 max-w-full truncate text-sm font-semibold text-white'>{document.lobby_name || document.source.filename}</h1>
          <span className='rounded-full border border-line-strong bg-surface px-2 py-0.5 font-mono text-xs whitespace-nowrap text-muted'>{mediaChip(meta, (count) => plural('editor.chip.frames', count))}</span>
          {(state.room && document.locked) ? (
            <Chip>
              <Lock aria-hidden className='mr-1 size-3 text-brand-text'/>
              {t('editor.session.visibility_password')}
            </Chip>
          ) : null}
          {(state.room && document.watch_only) ? (
            <Chip tone='brand'>
              <Eye aria-hidden className='mr-1 size-3'/>
              {t('editor.room.watch_only')}
            </Chip>
          ) : null}
          {(!state.watching) ? <ChangeGeneratedButton state={state} generators={catalogue.generators ?? []}/> : null}
          {(!state.watching) ? <ReplaceMediaButton state={state} generators={catalogue.generators ?? []}/> : null}
        </div>
        {(state.room) ? <LobbyPeople editors={state.editors} room={state.room} documentId={document.id} ownerId={document.user_id} roomName={document.lobby_name || document.source.filename} lobbyName={document.lobby_name ?? null} locked={Boolean(document.locked)} watchOnly={Boolean(document.watch_only)}/> : null}
        <span role='status' className={cn('min-w-[4.5rem] text-right text-xs tabular-nums', (state.saveState === 'error') ? 'text-danger-text' : 'text-subtle')}>{saveLabel}</span>
        {(state.saveState === 'error') ? (
          <button type='button' onClick={state.retrySave} className='text-xs font-semibold text-brand-text underline hover:text-white'>{t('editor.preview.retry')}</button>
        ) : null}
        <div className='flex items-center gap-1'>
          {(state.room && host.inviter) ? <RoomInviteButton inviter={host.inviter(document.id)}/> : null}
          {(loadedTemplate && !state.watching) ? <SaveLoadedTemplateButton host={host} state={state} documentId={document.id} template={loadedTemplate}/> : null}
          <div ref={toolsRef} className='relative'>
            <button
              type='button'
              aria-expanded={toolsOpen}
              aria-haspopup='menu'
              onClick={() => setToolsOpen((value) => !value)}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold transition-colors hover:bg-surface hover:text-fg',
                (toolsOpen) ? 'bg-surface text-white' : 'text-muted',
              )}
            >
              <MoreHorizontal aria-hidden className='size-4'/>
              <span>{t('editor.tools')}</span>
            </button>
            {(toolsOpen) ? (
              <div role='menu' className='absolute right-0 z-40 mt-1.5 flex w-56 flex-col gap-0.5 rounded-xl border border-line-strong bg-surface-2 p-1.5 shadow-xl shadow-black/50'>
                {(!state.watching) ? (
                  <button
                    type='button'
                    role='menuitem'
                    disabled={state.renderLocked}
                    onClick={() => openTool('templates')}
                    className='flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium text-fg hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-40'
                  >
                    <LayoutTemplate aria-hidden className='size-4 shrink-0 text-muted'/>
                    {t('editor.templates.button')}
                  </button>
                ) : null}
                <button
                  type='button'
                  role='menuitem'
                  disabled={!stackSaved}
                  onClick={() => openTool('save-template')}
                  className='flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium text-fg hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-40'
                >
                  <BookmarkPlus aria-hidden className='size-4 shrink-0 text-muted'/>
                  {t('editor.template.save')}
                </button>
                {(host.fork && !state.watching) ? (
                  <button
                    type='button'
                    role='menuitem'
                    disabled={!state.document}
                    onClick={() => openTool('fork')}
                    className='flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium text-fg hover:bg-surface-3 disabled:cursor-not-allowed disabled:opacity-40'
                  >
                    <GitFork aria-hidden className='size-4 shrink-0 text-muted'/>
                    {t('editor.fork.button')}
                  </button>
                ) : null}
                <div role='separator' className='my-1 h-px bg-line'/>
                <button
                  type='button'
                  role='menuitem'
                  disabled={!stackSaved}
                  onClick={() => openTool('mediascript')}
                  className='flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium text-muted hover:bg-surface-3 hover:text-fg disabled:cursor-not-allowed disabled:opacity-40'
                >
                  <Code2 aria-hidden className='size-4 shrink-0'/>
                  {t('editor.mediascript.title')}
                </button>
              </div>
            ) : null}
          </div>
          <button type='button' aria-label={t('editor.undo')} title={t('editor.undo')} disabled={!state.canUndo} onClick={undo} className='flex size-10 items-center justify-center rounded-lg text-fg hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40'>
            <Undo2 aria-hidden className='size-5'/>
          </button>
          <button type='button' aria-label={t('editor.redo')} title={t('editor.redo')} disabled={!state.canRedo} onClick={redo} className='flex size-10 items-center justify-center rounded-lg text-fg hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40'>
            <Redo2 aria-hidden className='size-5'/>
          </button>
        </div>
      </div>

      {(state.renderLocked) ? (
        <p role='status' className='border-b border-warning/40 bg-warning/10 px-5 py-2 text-sm text-warning-text'>
          {t('editor.room.rendering', {name: state.renderingMember?.username ?? t('editor.room.someone')})}
        </p>
      ) : null}

      {(state.watching) ? (
        <div role='status' className='flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-brand/40 bg-brand/10 px-5 py-2 text-sm text-fg'>
          <Eye aria-hidden className='size-4 shrink-0 text-brand-text'/>
          <span className='min-w-0 flex-1'>{t('editor.room.watching', {name: state.members.find((member) => member.user_id === document.user_id)?.username ?? t('editor.room.creator')})}</span>
          {(host.fork) ? <ForkButton host={host} state={state} prominent/> : null}
        </div>
      ) : null}

      {(state.reloaded) ? (
        <p role='status' className='border-b border-warning/40 bg-warning/10 px-5 py-2 text-sm text-warning-text'>{t('editor.reloaded')}</p>
      ) : null}

      <div className='flex flex-1 flex-col lg:min-h-0 lg:flex-row'>
        <div className='order-3 w-full shrink-0 border-line bg-surface p-4 max-lg:hidden lg:order-1 lg:w-[300px] lg:overflow-y-auto lg:border-r xl:w-[340px]'>
          {(state.watching) ? <p className='mb-3 text-xs text-subtle'>{t('editor.room.watching_picker')}</p> : null}
          <fieldset disabled={editLock !== null} className={cn('contents', state.watching && '[&_button]:opacity-60')}>
          <EffectPicker effects={catalogue.effects} kind={pickerKind} hasAudio={hasAudio && pickerKind !== 'image'} onAdd={addEffect}/>
          </fieldset>
        </div>
        <div ref={previewRef} className='order-1 min-w-0 flex-1 scroll-mt-16 bg-deep lg:order-2 lg:overflow-y-auto'>
          <PreviewStage state={state} pen={pen} maxStrokes={catalogue.limits.max_strokes} maxPoints={catalogue.limits.max_stroke_points} maxTextLength={catalogue.limits.max_text_length}/>
        </div>
        <aside aria-label={t('editor.edits')} className='order-2 flex w-full shrink-0 flex-col gap-3 border-line bg-surface p-4 lg:order-3 lg:min-h-0 lg:w-[320px] lg:border-l xl:w-[360px]'>
          {/* the steps and their inline settings scroll, Render stays docked at the bottom on desktop */}
          <div className='flex flex-col gap-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto'>
          <fieldset disabled={editLock !== null} className='contents'>
          <div className='flex items-baseline justify-between'>
            <h2 className='font-display text-lg font-semibold text-white'>{t('editor.edits')}</h2>
            <span className='font-mono text-xs text-muted tabular-nums'>{state.steps.length}</span>
          </div>
          <StepList
            state={state}
            settings={{
              pen,
              setPen,
              maxStrokes: catalogue.limits.max_strokes,
              duration: (meta.kind === 'video' && meta.mimetype.startsWith('video/')) ? meta.duration : 0,
              time,
              formulaContext,
            }}
          />
          </fieldset>
          </div>
          <RenderPanel
            host={host}
            documentId={document.id}
            documentFilename={document.source.filename}
            formats={document.render_formats ?? []}
            sourceKind={document.source_meta.kind}
            empty={!hasVisibleSteps}
            locked={state.renderLocked}
            waitForSave={state.whenSaved}
            preview={state.preview}
          />
        </aside>
      </div>
      {/* narrow screens: Add effect paired with Render in the thumb dock, flush at bottom */}
      {(!state.watching) ? (
        <div className='sticky bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line-strong bg-deep/95 px-4 pt-3 pb-[max(0.75rem,var(--saib,0px))] backdrop-blur lg:hidden'>
          <button type='button' onClick={() => setPickerOpen(true)} disabled={editLock !== null} className='btn btn-secondary w-full'>
            <Plus aria-hidden className='size-4'/>{t('editor.add_effect')}
          </button>
          <button
            type='button'
            disabled={!hasVisibleSteps}
            onClick={() => window.document.getElementById('editor-render-panel')?.scrollIntoView({block: 'start', behavior: (prefersReducedMotion()) ? 'auto' : 'smooth'})}
            className='btn btn-primary w-full'
          >
            {t('editor.render.short')}
          </button>
        </div>
      ) : null}
      {(pickerOpen) ? (
        <Modal anchor='top' labelledBy={pickerTitleId} onClose={() => setPickerOpen(false)} className='max-w-lg overflow-hidden'>
          <div className='flex max-h-[85dvh] flex-col'>
            <div className='shrink-0 border-b border-line bg-bg px-4 py-3.5'>
              <h2 id={pickerTitleId} className='pr-10 font-display text-lg font-semibold text-white'>{t('editor.add_effect')}</h2>
            </div>
            <div className='min-h-0 flex-1 overflow-y-auto p-4 pb-6'>
              <fieldset disabled={editLock !== null} className='contents'>
              <EffectPicker effects={catalogue.effects} kind={pickerKind} hasAudio={hasAudio && pickerKind !== 'image'} onAdd={(effect) => {
                addEffect(effect);
                setPickerOpen(false);
              }}/>
              </fieldset>
            </div>
          </div>
        </Modal>
      ) : null}
      {(activeDialog === 'templates') ? (
        <TemplatePickerDialog
          host={host}
          state={state}
          onLoad={(template) => {
            setLoadedTemplate(template);
            setActiveDialog(null);
            if (template.steps.some((step) => step.inputs && Object.keys(step.inputs).length)) {
              setFilling(true);
            }
          }}
          onClose={() => setActiveDialog(null)}
        />
      ) : null}
      {(activeDialog === 'save-template') ? (
        <SaveTemplateDialog
          host={host}
          state={state}
          documentId={document.id}
          exampleUrl={(state.preview && !state.preview.unedited) ? state.preview.url : null}
          onClose={() => setActiveDialog(null)}
        />
      ) : null}
      {(activeDialog === 'fork' && host.fork) ? (
        <ForkDialog host={host} state={state} onClose={() => setActiveDialog(null)}/>
      ) : null}
      {(activeDialog === 'mediascript') ? (
        <MediaScriptDialog host={host} documentId={document.id} onClose={() => setActiveDialog(null)}/>
      ) : null}
      {/* its answers are edits: not for someone only watching, and Use waits out someone else's render */}
      {(filling && editLock !== 'watching') ? <FillInputsDialog state={state} locked={editLock !== null} onClose={() => setFilling(false)}/> : null}
      {(leaving && ownsRoom && state.room && host.onLeave) ? (
        <LeaveRoomDialog
          room={state.room}
          documentId={document.id}
          name={document.lobby_name || document.source.filename}
          onLeave={host.onLeave}
          onClose={() => setLeaving(false)}
        />
      ) : null}
    </div>
    </CursorProvider>
  );
}
