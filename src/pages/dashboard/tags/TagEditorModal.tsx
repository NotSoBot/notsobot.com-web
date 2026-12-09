import { AlertTriangle, ArrowLeft, BookOpen, Play, Trash2, Upload } from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';

import { isStaff, useAuth } from '@/auth';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ModalFooter } from '@/components/ui/DetailModal';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { ExactDate } from '@/components/ui/Tooltip';
import { Routes } from '@/config';
import { languagePath, translate, useI18n } from '@/i18n';
import { ApiErrorCodes, ApiRequestError, type Tag, type TagStorageScope } from '@/lib/api';
import { errorMessage, useMeGuildsQuery, useMeTagDirectoryQuery, useMeTagQuery, usePatchMeTagMutation } from '@/lib/api/dashboardQueries';
import { encodeSandboxShareHash } from '@/lib/tagscript';
import { cn, formatDate, formatDateTime, formatNumber } from '@/lib/utils';
import { SANDBOX_DRAFT_STORAGE_KEY } from '@/pages/tags/sandbox/TagSandboxPage';

import { CharCounter, Field, InlineError, Panel, PanelSkeleton, ReadOnlyNote, SaveBar, Skeleton, Toggle, UnsavedChangesGuard } from '../ui';
import { CodeEditor } from './CodeEditor';
import { DeleteMeTagDialog } from './DeleteMeTagDialog';
import { TagLocationStrip, TagModalHeader } from './TagDetailsModal';
import { TagBlobsEditor } from './TagBlobsEditor';
import { TagDirectoryPanel } from './TagDirectoryPanel';
import { useDraft } from '../settings/useDraft';
import { isTagNotFound } from './tagErrors';
import { dashboardTagEditPath, TAG_CONTENT_MAX, TAG_NAME_MAX } from './tagMeta';
import { StorageScopeForm } from './StorageScopeForm';
import { TagVariablesEditor } from './TagVariablesEditor';


// labels are `dtags.tab.<id>`
const TABS = [
  {id: 'content'},
  {id: 'variables'},
  {id: 'blobs'},
  {id: 'directory'},
] as const;
type TabId = (typeof TABS)[number]['id'];


const TITLE_ID = 'dashboard-tag-editor-title';


// One of your tags' editor over the tag list (`/dashboard/tags/:tagId/edit`). Closing it, or going back to the tag's
// details (`onBack`), with unsaved edits asks first (`UnsavedChangesGuard`, the url leaves the editor's path).
export function TagEditorModal({ tagId, onBack, onClose }: {tagId: string, onBack: (id: string) => void, onClose: () => void}) {
  const { t } = useI18n();
  const { data: tag, isPending, isError, error, refetch, isRefetching } = useMeTagQuery(tagId);
  const notFound = isTagNotFound(error);

  return (
    <Modal labelledBy={TITLE_ID} onClose={onClose} stickyClose={!!tag}>
      {(tag) ? (
        // keyed so switching tags starts with a clean form
        <TagEditor key={tag.id} tag={tag} onBack={onBack}/>
      ) : (isPending) ? (
        <TagEditorSkeleton/>
      ) : (
        <div className='px-6 py-16 text-center'>
          <AlertTriangle className='mx-auto mb-4 size-14 text-danger-text'/>
          <h2 id={TITLE_ID} className='mb-3 text-2xl font-semibold text-white'>{t((notFound) ? 'dtags.modal.not_found' : 'dtags.modal.load_error')}</h2>
          <p className='mb-6 text-muted'>{(notFound) ? t('dtags.editor.not_found') : errorMessage(error)}</p>
          {(isError && !notFound) ? <button type='button' className='btn btn-secondary' disabled={isRefetching} onClick={() => refetch()}>{t('common.retry')}</button> : null}
        </div>
      )}
    </Modal>
  );
}


function TagEditor({ tag, onBack }: {tag: Tag, onBack: (id: string) => void}) {
  const { user } = useAuth();
  const { t, rich, plural } = useI18n();
  const [ searchParams, setSearchParams ] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const tab: TabId = (TABS.some((item) => item.id === tabParam)) ? tabParam as TabId : 'content';
  const tabsId = useId();

  const setTab = (value: TabId) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value === 'content') {
        next.delete('tab');
      } else {
        next.set('tab', value);
      }
      return next;
    }, {replace: true, preventScrollReset: true});
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((item) => item.id === tab);
    let next = -1;
    if (event.key === 'ArrowRight') {
      next = (index + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      next = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = TABS.length - 1;
    }
    if (next !== -1) {
      event.preventDefault();
      setTab(TABS[next].id);
      document.getElementById(`${tabsId}-${TABS[next].id}`)?.focus();
    }
  };

  // staff can still edit their own tags while they're locked (pending/verified in the directory)
  const readOnly = tag.locked && !isStaff(user);

  // which storage ids variables/blobs are read for; global needs none, user defaults to you and server to the tag's own
  const [ scope, setScope ] = useState<TagStorageScope>(() => ({
    user_id: user?.id ?? '',
    community_id: (tag.community_id ?? tag.guild_id) ?? undefined,
  }));

  const [ contentDirty, setContentDirty ] = useState(false);
  const [ variablesDirty, setVariablesDirty ] = useState(false);
  const [ blobsDirty, setBlobsDirty ] = useState(false);
  const [ directoryDirty, setDirectoryDirty ] = useState(false);
  // loading other storage ids remounts the variables/blobs editors, so unsaved edits there would be dropped: ask first
  const [ pendingScope, setPendingScope ] = useState<TagStorageScope | null>(null);
  const changeScope = (next: TagStorageScope) => {
    if (variablesDirty || blobsDirty) {
      setPendingScope(next);
    } else {
      setScope(next);
    }
  };
  const { data: directory } = useMeTagDirectoryQuery(tag.id);
  const { data: guilds } = useMeGuildsQuery();
  const guildNames = useMemo(() => new Map((guilds ?? []).map((guild) => [guild.id, guild.name])), [guilds]);

  return (
    <>
      <TagModalHeader
        tag={tag}
        titleId={TITLE_ID}
        title={<><span className='sr-only'>{t('dtags.editor.editing_sr')}</span>{tag.name}</>}
        meta={(
          <>
            {rich('dtags.editor.meta', {created: () => <ExactDate value={tag.created} format={formatDate}/>})}
            {(tag.edited) ? rich('dtags.editor.meta_edited', {edited: () => <ExactDate value={tag.edited!} format={formatDate}/>}) : null}
          </>
        )}
      />
      <TagLocationStrip tag={tag} guildNames={guildNames}>
        <span className='tabular-nums'>{plural('dtags.uses', tag.uses)}</span>
        {(tag.last_used) ? <span>{rich('dtags.editor.last_used', {date: () => <ExactDate value={tag.last_used!} format={formatDateTime}/>})}</span> : null}
      </TagLocationStrip>

      <div className='border-b border-line px-4 sm:px-6'>
        <div role='tablist' aria-label={t('dtags.editor.sections')} onKeyDown={onTabKeyDown} className='-mb-px mt-1 flex gap-1 overflow-x-auto'>
          {TABS.map((item) => {
            const dirty = {content: contentDirty, variables: variablesDirty, blobs: blobsDirty, directory: directoryDirty}[item.id];
            return (
              <button
                key={item.id}
                id={`${tabsId}-${item.id}`}
                type='button'
                role='tab'
                aria-selected={tab === item.id}
                aria-controls={`${tabsId}-${item.id}-panel`}
                tabIndex={(tab === item.id) ? 0 : -1}
                onClick={() => setTab(item.id)}
                className={cn(
                  'flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-sm whitespace-nowrap transition-colors',
                  (tab === item.id) ? 'border-brand text-white' : 'border-transparent text-muted hover:text-white',
                )}
              >
                {t(`dtags.tab.${item.id}`)}
                {(dirty) ? <span aria-label={t('dtags.editor.unsaved')} className='size-1.5 rounded-full bg-warning'/> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className='px-4 pt-4 pb-5 sm:px-6'>
        {/* panels stay mounted so unsaved edits survive switching tabs */}
        <div id={`${tabsId}-content-panel`} role='tabpanel' aria-labelledby={`${tabsId}-content`} hidden={tab !== 'content'}>
          <TagContentForm tag={tag} readOnly={readOnly} onDirtyChange={setContentDirty}/>
        </div>
        <div id={`${tabsId}-variables-panel`} role='tabpanel' aria-labelledby={`${tabsId}-variables`} hidden={tab !== 'variables'} className='space-y-4'>
          {(tag.reference_tag) ? <AliasStorageNote tag={tag} kind='variables'/> : (
            <>
              <StorageScopeForm scope={scope} onChange={changeScope}/>
              {(tab === 'variables' || variablesDirty) ? (
                <TagVariablesEditor tag={tag} scope={scope} readOnly={readOnly} onDirtyChange={setVariablesDirty}/>
              ) : null}
            </>
          )}
        </div>
        <div id={`${tabsId}-blobs-panel`} role='tabpanel' aria-labelledby={`${tabsId}-blobs`} hidden={tab !== 'blobs'} className='space-y-4'>
          {(tag.reference_tag) ? <AliasStorageNote tag={tag} kind='blobs'/> : (
            <>
              <StorageScopeForm scope={scope} onChange={changeScope}/>
              {(tab === 'blobs' || blobsDirty) ? (
                <TagBlobsEditor tag={tag} scope={scope} readOnly={readOnly} onDirtyChange={setBlobsDirty}/>
              ) : null}
            </>
          )}
        </div>

        <div id={`${tabsId}-directory-panel`} role='tabpanel' aria-labelledby={`${tabsId}-directory`} hidden={tab !== 'directory'}>
          {(tab === 'directory' || directoryDirty) ? <TagDirectoryPanel tag={tag} onDirtyChange={setDirectoryDirty}/> : null}
        </div>
      </div>

      {(pendingScope) ? (
        <ConfirmDialog
          title={t('dash.discard_title')}
          description={t('dtags.scope.discard_description')}
          confirmLabel={t('dtags.scope.discard_load')}
          onConfirm={() => {
            setScope(pendingScope);
            setPendingScope(null);
          }}
          onClose={() => setPendingScope(null)}
        />
      ) : null}

      {/* back to the details where the admin modals' Previous is, and the tag's own actions in the middle: the directory
          listing, and deleting set apart after a divider. Saving stays with each tab's form (their save bars) */}
      <ModalFooter
        start={(
          <button type='button' className='btn btn-ghost shrink-0 px-2' title={t('dtags.editor.back_title')} onClick={() => onBack(tag.id)}>
            <ArrowLeft aria-hidden className='size-4'/>
            <span className='sm:hidden'>{t('dtags.editor.back')}</span>
            <span className='hidden sm:inline'>{t('dtags.editor.back_tag')}</span>
          </button>
        )}
      >
        {(directory !== undefined && !tag.reference_tag) ? (
          <button type='button' className='btn btn-secondary min-w-0 flex-1 px-2 sm:flex-none sm:px-3' onClick={() => setTab('directory')}>
            {(directory) ? <BookOpen aria-hidden className='hidden size-4 shrink-0 sm:block'/> : <Upload aria-hidden className='hidden size-4 shrink-0 sm:block'/>}
            <span className='truncate sm:hidden'>{t((directory) ? 'dtags.editor.listing' : 'dtags.editor.publish')}</span>
            <span className='hidden sm:inline'>{t((directory) ? 'dtags.editor.directory_listing' : 'dtags.editor.publish_directory')}</span>
          </button>
        ) : null}
        {(!readOnly) ? <DeleteTagButton tag={tag} divider={directory !== undefined && !tag.reference_tag}/> : null}
      </ModalFooter>

      <UnsavedChangesGuard when={contentDirty || variablesDirty || blobsDirty || directoryDirty}/>
    </>
  );
}


// deleting the tag, from the footer (`divider` sets it apart from the buttons before it)
function DeleteTagButton({ tag, divider }: {tag: Tag, divider: boolean}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [ confirming, setConfirming ] = useState(false);

  return (
    <>
      {(divider) ? <span aria-hidden className='mx-0.5 h-6 w-px shrink-0 self-center bg-line-strong sm:mx-1'/> : null}
      <button type='button' className='btn btn-ghost min-w-0 flex-1 px-2 text-danger-text hover:text-danger-text sm:flex-none sm:px-3' onClick={() => setConfirming(true)}>
        <Trash2 aria-hidden className='hidden size-4 shrink-0 sm:block'/>
        <span className='truncate sm:hidden'>{t('common.delete')}</span>
        <span className='hidden sm:inline'>{t('dtags.delete.confirm')}</span>
      </button>
      {(confirming) ? (
        <DeleteMeTagDialog
          tag={tag}
          // replace: the tag's page doesn't exist anymore, Back shouldn't return to it
          onDeleted={() => navigate(Routes.DASHBOARD_TAGS, {replace: true, preventScrollReset: true, state: {skipUnsavedGuard: true}})}
          onClose={() => setConfirming(false)}
        />
      ) : null}
    </>
  );
}


// aliases have no storage of their own: the bot reads and writes the parent tag's variables and blobs
function AliasStorageNote({ tag, kind }: {tag: Tag, kind: 'variables' | 'blobs'}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const parent = tag.reference_tag!;
  // the editor only loads tags you own (or any tag, for staff)
  const canOpenParent = parent.user.id === user?.id || isStaff(user);
  return (
    <ReadOnlyNote>
      {t('dtags.editor.alias_note', {name: parent.name, kind: t(`dtags.editor.alias_note_${kind}`)})}
      {(canOpenParent) ? (
        <> <Link to={`${dashboardTagEditPath(parent.id)}?tab=${kind}`} className='font-medium text-brand-text hover:underline'>{t('dtags.editor.alias_edit', {name: parent.name})}</Link></>
      ) : null}
    </ReadOnlyNote>
  );
}


type Draft = {
  name: string,
  content: string,
  nsfw: boolean,
};


function TagContentForm({ tag, readOnly, onDirtyChange }: {tag: Tag, readOnly: boolean, onDirtyChange: (dirty: boolean) => void}) {
  const { t, rich, language } = useI18n();
  const toast = useToast();
  const patch = usePatchMeTagMutation(tag.id);

  // only the fields that were edited, over the saved tag: one that wasn't touched shows (and saves) the tag's own value,
  // even when the editor opened on the list's copy of it and the fresh one came in after the first keystroke
  const base: Draft = useMemo(() => ({name: tag.name, content: tag.content, nsfw: tag.nsfw}), [tag]);
  const draft = useDraft(base);
  const { values, dirty } = draft;

  useEffect(() => {
    onDirtyChange(dirty);
  }, [dirty, onDirtyChange]);

  const update = (changes: Partial<Draft>) => {
    // clears a failed save's error; resetting one that's still sending would drop its result (and allow a second save)
    if (!patch.isPending) {
      patch.reset();
    }
    for (const key of Object.keys(changes) as Array<keyof Draft>) {
      draft.set(key, changes[key]!);
    }
  };

  const trimmedName = values.name.trim();
  const nameError = (!trimmedName) ? t('dtags.editor.name_required')
    : (TAG_NAME_MAX < trimmedName.length) ? t('dtags.editor.name_too_long', {max: TAG_NAME_MAX})
    : (patch.error instanceof ApiRequestError && patch.error.code === ApiErrorCodes.TAG_NAME_TAKEN) ? t('errors.tag_name_taken')
    : null;
  const contentError = (TAG_CONTENT_MAX < values.content.length) ? t('dtags.editor.content_too_long', {max: formatNumber(TAG_CONTENT_MAX)}) : null;
  const invalid = !trimmedName || TAG_NAME_MAX < trimmedName.length || !!contentError;

  const save = () => {
    if (!dirty || invalid || patch.isPending || readOnly) {
      return;
    }
    const body: {name?: string, content?: string, nsfw?: boolean} = {};
    if (trimmedName !== base.name) {
      body.name = trimmedName;
    }
    if (values.content !== base.content) {
      body.content = values.content;
    }
    if (values.nsfw !== base.nsfw) {
      body.nsfw = values.nsfw;
    }
    const sent = draft.changes;
    patch.mutate(body, {
      onSuccess: () => {
        // edits made while it was saving stay
        draft.commit(sent);
        toast(translate('dtags.editor.saved'));
      },
      // no toast for a failure: it shows above the save bar (or under the name, when it's taken) and in the bar itself,
      // which is where a save from further up the form is looked for
    });
  };

  const saveError = (patch.isError) ? errorMessage(patch.error, t('dtags.editor.save_error')) : null;

  const saveRef = useRef(save);
  saveRef.current = save;
  const onEditorSave = useCallback(() => saveRef.current(), []);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <Panel title={t('dtags.editor.panel')} accent='#3ba55c'>
        {(readOnly) ? (
          <ReadOnlyNote>{t('dtags.editor.locked')}</ReadOnlyNote>
        ) : (tag.locked) ? (
          <ReadOnlyNote>{t('dtags.editor.locked_staff')}</ReadOnlyNote>
        ) : null}

        <div className='space-y-5'>
          <Field
            label={t('dtags.editor.name')}
            counter={<CharCounter length={trimmedName.length} max={TAG_NAME_MAX}/>}
            hint={t('dtags.editor.name_hint')}
            error={('name' in draft.changes) ? nameError : null}
          >
            {(props) => (
              <input
                {...props}
                value={values.name}
                onChange={(event) => update({name: event.target.value.replace(/[\r\n]/g, '')})}
                disabled={readOnly}
                autoComplete='off'
                spellCheck={false}
                className='input font-mono'
              />
            )}
          </Field>

          <Field
            label={t('dtags.editor.content')}
            counter={(
              <div className='flex items-center gap-3'>
                <button
                  type='button'
                  onClick={() => {
                    const hash = encodeSandboxShareHash({code: values.content});
                    const sandboxBase = languagePath(language, Routes.TAG_SANDBOX);
                    if (hash.length <= 24_000) {
                      window.open(`${sandboxBase}${hash}`, '_blank', 'noopener,noreferrer');
                    } else {
                      try {
                        window.sessionStorage.setItem(SANDBOX_DRAFT_STORAGE_KEY, JSON.stringify({code: values.content}));
                      } catch {
                        // ignore storage quota errors
                      }
                      window.open(`${sandboxBase}?draft=1`, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className='inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-brand-text hover:underline'
                >
                  <Play aria-hidden className='size-3'/>
                  {t('dtags.editor.test_in_sandbox')}
                </button>
                <CharCounter length={values.content.length} max={TAG_CONTENT_MAX}/>
              </div>
            )}
            error={contentError}
            hint={(tag.reference_tag) ? t('dtags.editor.alias_hint', {name: tag.reference_tag.name}) : rich('dtags.editor.content_hint', {
              docs: (chunk) => <Link to={Routes.TAG_DOCS} className='text-brand-text hover:underline'>{chunk}</Link>,
            })}
          >
            {(props) => (
              <CodeEditor
                {...props}
                value={values.content}
                onChange={(content) => update({content})}
                onSave={onEditorSave}
                readOnly={readOnly}
              />
            )}
          </Field>

          <Toggle
            label={t('dtags.editor.nsfw')}
            description={t('dtags.editor.nsfw_description')}
            checked={values.nsfw}
            onChange={(nsfw) => update({nsfw})}
            disabled={readOnly}
          />
        </div>

        {(saveError && !nameError) ? <InlineError>{saveError}</InlineError> : null}

        {(!readOnly) ? (
          <SaveBar
            dirty={dirty}
            pending={patch.isPending}
            disabled={invalid}
            status={(saveError) ? <span className='text-danger-text'>{saveError}</span> : undefined}
            onDiscard={() => {
              patch.reset();
              draft.reset();
            }}
          />
        ) : null}
      </Panel>
    </form>
  );
}


function TagEditorSkeleton() {
  const { t } = useI18n();
  return (
    <div aria-busy='true'>
      <h2 id={TITLE_ID} className='sr-only'>{t('dtags.modal.loading')}</h2>
      {/* the header's name and date, the location strip and the tabs */}
      <div className='px-4 pt-4 pb-3 sm:px-6 sm:pt-5'>
        <Skeleton className='h-7 w-48'/>
        <Skeleton className='mt-1 h-4 w-40 bg-surface-2'/>
      </div>
      <div className='border-y border-line bg-surface-2 px-4 py-2.5 sm:px-6'><Skeleton className='h-6 w-56 max-w-full bg-surface-3'/></div>
      <div className='border-b border-line px-4 py-2 sm:px-6'><Skeleton className='h-7 w-64 bg-surface-2'/></div>
      <div className='px-4 pt-4 pb-5 sm:px-6'><PanelSkeleton rows={4}/></div>
    </div>
  );
}
