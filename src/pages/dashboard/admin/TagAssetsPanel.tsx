import { Check, Copy, Link2, Pencil, Trash2, Upload } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { Spinner } from '@/components/ui/Spinner';
import { useCopied } from '@/hooks/useCopied';
import type { TagAsset } from '@/lib/api';
import { errorMessage, useDeleteAdminTagAssetMutation, useUploadAdminTagAssetMutation } from '@/lib/api/dashboardQueries';
import { cn, formatMemory, NO_AUTOFILL } from '@/lib/utils';
import { InlineError } from '@/pages/dashboard/ui';

import { useHoldModalNavigation } from './AdminTagModal';
import { AssetProvenanceLine } from './AssetProvenance';
import { RemovalConfirm } from './removalReason';


/**
 * Archives files for a tag onto `cdn.nsb.gg/assets/tags/...` (an upload, or whatever a url points at) so staff can
 * swap the tag's expiring links for permanent ones. Nothing here edits the content, `onArchived` gets both urls so
 * the card can offer the replacement in its editor. Text assets can be edited, saving archives the edit as a new
 * asset (urls are cached forever, so they never change bytes) and hands it to `onArchived` like any other. Errors show inline, not as toasts: the public directory's listing
 * editor uses this too and isn't inside the dashboard's `ToastProvider`. No `<form>` either, since that editor is one.
 */
export function TagAssetsPanel({ tagId, assets, ownerId = null, onArchived, className = 'mt-4' }: {
  tagId: string,
  assets: Array<TagAsset>,
  // the tag's owner, for where each file came from
  ownerId?: string | null,
  onArchived?: (asset: TagAsset, sourceUrl: string | null) => void,
  className?: string,
}) {
  const upload = useUploadAdminTagAssetMutation();
  const fileInput = useRef<HTMLInputElement>(null);
  const requestedId = useId();
  const [ url, setUrl ] = useState('');
  // recorded on the file (`requested_by`), so it's clear the owner wanted it rehosted
  const [ ownerRequested, setOwnerRequested ] = useState(false);
  // inside an admin tag modal, stepping to another tag mid-upload unmounted this: the url swap into the editor and any
  // error were lost (a no-op elsewhere, like the public listing editor)
  useHoldModalNavigation(upload.isPending);

  const archive = (source: {file: File} | {url: string}) => {
    upload.mutate({tagId, source, ownerRequested}, {
      onSuccess: (asset) => {
        if ('url' in source) {
          setUrl('');
        }
        // each file is its own ask
        setOwnerRequested(false);
        onArchived?.(asset, ('url' in source) ? source.url : null);
      },
    });
  };

  const archiveUrl = () => {
    const value = url.trim();
    if (value) {
      archive({url: value});
    }
  };

  const uploadingUrl = upload.isPending && upload.variables && 'url' in upload.variables.source;
  const uploadingFile = upload.isPending && !uploadingUrl;

  return (
    <div className={className}>
      <div className='mb-1 flex min-h-8 items-center'>
        <h3 className='section-label'>
          Tag assets <span className='normal-case tracking-normal text-subtle'>(permanent copies on cdn.nsb.gg)</span>
        </h3>
      </div>

      {(assets.length) ? (
        <ul className='mb-2 space-y-1.5'>
          {assets.map((asset) => <TagAssetRow key={asset.id} tagId={tagId} asset={asset} ownerId={ownerId} onArchived={onArchived}/>)}
        </ul>
      ) : (
        <p className='mb-2 text-sm text-subtle'>No archived files yet.</p>
      )}

      <div className='flex flex-wrap gap-2'>
        <input
          type='url'
          className='input min-w-56 flex-1 font-mono'
          placeholder='https://cdn.discordapp.com/attachments/...'
          aria-label='URL to archive'
          autoComplete='off'
          {...NO_AUTOFILL}
          value={url}
          disabled={upload.isPending}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            // Enter archives instead of submitting a form this sits inside
            if (event.key === 'Enter') {
              event.preventDefault();
              archiveUrl();
            }
          }}
        />
        <button type='button' className='btn btn-sm btn-secondary' disabled={upload.isPending || !url.trim()} onClick={archiveUrl}>
          {(uploadingUrl) ? <Spinner className='size-4 border-white/40 border-t-white'/> : <Link2 className='size-4'/>}
          Archive URL
        </button>
        <button type='button' className='btn btn-sm btn-secondary' disabled={upload.isPending} onClick={() => fileInput.current?.click()}>
          {(uploadingFile) ? <Spinner className='size-4 border-white/40 border-t-white'/> : <Upload className='size-4'/>}
          Upload file
        </button>
        <input
          ref={fileInput}
          type='file'
          className='hidden'
          onChange={(event) => {
            const file = event.target.files?.[0];
            // cleared so picking the same file again still fires
            event.target.value = '';
            if (file) {
              archive({file});
            }
          }}
        />
      </div>
      <label htmlFor={requestedId} className='mt-2 flex w-fit cursor-pointer items-center gap-2 text-xs text-muted'>
        <input
          id={requestedId}
          type='checkbox'
          checked={ownerRequested}
          disabled={upload.isPending}
          onChange={(event) => setOwnerRequested(event.target.checked)}
          className='accent-brand'
        />
        The owner asked for this to be archived
      </label>
      {(upload.isError) ? <InlineError>{errorMessage(upload.error, 'Couldn’t archive the file.')}</InlineError> : null}
    </div>
  );
}


function TagAssetRow({ tagId, asset, ownerId, onArchived }: {
  tagId: string,
  asset: TagAsset,
  ownerId: string | null,
  onArchived?: (asset: TagAsset, sourceUrl: string | null) => void,
}) {
  const remove = useDeleteAdminTagAssetMutation();
  // the text editor's save, kept here: Edit closing the editor mid-save unmounted it, losing the swap of the new url
  // into the content (and any error), so Edit waits for it
  const saveText = useUploadAdminTagAssetMutation();
  const { copied, copy } = useCopied();
  const [ confirming, setConfirming ] = useState(false);
  const [ editing, setEditing ] = useState(false);
  const [ previewFailed, setPreviewFailed ] = useState(false);
  useHoldModalNavigation(remove.isPending);

  const meta = asset.metadata;
  const isImage = meta?.mimetype?.startsWith('image/') && !previewFailed;
  const details = [
    meta?.mimetype,
    (meta?.width && meta?.height) ? `${meta.width}×${meta.height}` : null,
    (meta?.size) ? formatMemory(meta.size, 1) : null,
  ].filter(Boolean).join(' • ');

  return (
    <li className='rounded-md border border-line bg-deep p-2'>
      <div className='flex items-center gap-3'>
        <a href={asset.urls.cdn} target='_blank' rel='noreferrer noopener' className='shrink-0'>
          {(isImage) ? (
            <img src={asset.urls.cdn} alt='' loading='lazy' className='size-10 rounded object-cover' onError={() => setPreviewFailed(true)}/>
          ) : (
            <span className='flex size-10 items-center justify-center rounded bg-surface-3 font-mono text-[10px] text-muted uppercase'>
              {meta?.extension}
            </span>
          )}
        </a>
        <div className='min-w-0 flex-1'>
          <a href={asset.urls.cdn} target='_blank' rel='noreferrer noopener' className='block truncate font-mono text-sm text-brand-text hover:underline' title={asset.urls.cdn}>
            {asset.urls.cdn}
          </a>
          {(details) ? <span className='block truncate text-xs text-subtle'>{details}</span> : null}
        </div>
        {(asset.is_text) ? (
          <button
            type='button'
            className={cn('btn btn-sm', (editing) ? 'btn-secondary' : 'btn-ghost')}
            title='Edit the text (saving archives it as a new file)'
            aria-expanded={editing}
            disabled={saveText.isPending}
            onClick={() => {
              // a failed save was about that edit
              saveText.reset();
              setEditing(!editing);
            }}
          >
            <Pencil className='size-4'/>
            <span className='sr-only sm:not-sr-only'>Edit</span>
          </button>
        ) : null}
        <button
          type='button'
          className='btn btn-sm btn-ghost'
          title='Copy URL'
          onClick={() => void copy(asset.urls.cdn)}
        >
          {(copied) ? <Check className='size-4 text-success-text'/> : <Copy className='size-4'/>}
          <span className='sr-only sm:not-sr-only'>Copy</span>
        </button>
        <button
          type='button'
          className={cn('btn btn-sm', (confirming) ? 'btn-secondary' : 'btn-ghost')}
          title='Delete the file (swap its url out of the content first)'
          aria-expanded={confirming}
          disabled={remove.isPending}
          onClick={() => {
            remove.reset();
            setConfirming(!confirming);
          }}
        >
          <Trash2 className='size-4'/>
          <span className='sr-only'>Delete</span>
        </button>
      </div>
      <AssetProvenanceLine provenance={asset.provenance} ownerId={ownerId} className='mt-1.5'/>
      {(confirming) ? (
        <RemovalConfirm
          label='Delete file'
          pending={remove.isPending}
          onConfirm={(removal) => remove.mutate({tagId, assetId: asset.id, removal})}
          onCancel={() => setConfirming(false)}
        />
      ) : null}
      {(remove.isError) ? <InlineError>{errorMessage(remove.error, 'Couldn’t delete the file.')}</InlineError> : null}
      {(editing) ? (
        <TagAssetTextEditor
          tagId={tagId}
          asset={asset}
          upload={saveText}
          onClose={() => setEditing(false)}
          onSaved={(saved) => {
            setEditing(false);
            onArchived?.(saved, asset.urls.cdn);
          }}
        />
      ) : null}
    </li>
  );
}


/**
 * Loads the asset's text from the cdn (it allows any origin) and archives the edited copy as a new asset with the same
 * filename and mimetype, the old one stays until staff delete it, so it's also the undo.
 */
function TagAssetTextEditor({ tagId, asset, upload, onClose, onSaved }: {
  tagId: string,
  asset: TagAsset,
  upload: ReturnType<typeof useUploadAdminTagAssetMutation>,
  onClose: () => void,
  onSaved: (asset: TagAsset) => void,
}) {
  const [ original, setOriginal ] = useState<string | null>(null);
  const [ draft, setDraft ] = useState('');
  const [ loadError, setLoadError ] = useState<string | null>(null);
  const changed = original !== null && draft !== original;
  // a save in flight or unsaved edits keep the modal on this tag, like the content editor
  useHoldModalNavigation(upload.isPending || changed);

  useEffect(() => {
    const controller = new AbortController();
    fetch(asset.urls.cdn, {signal: controller.signal})
      .then((response) => {
        if (!response.ok) {
          throw new Error(`The cdn returned ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        setOriginal(text);
        setDraft(text);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setLoadError((error instanceof Error) ? error.message : String(error));
        }
      });
    return () => controller.abort();
  }, [asset.urls.cdn]);

  const save = () => {
    const file = new File([draft], asset.filename, {type: asset.metadata.mimetype});
    upload.mutate({tagId, source: {file}, replacesId: asset.id}, {onSuccess: onSaved});
  };

  if (loadError) {
    return <InlineError>{`Couldn’t load the file: ${loadError}`}</InlineError>;
  }
  if (original === null) {
    return (
      <div className='mt-2 flex items-center gap-2 text-sm text-subtle'>
        <Spinner className='size-4'/> Loading…
      </div>
    );
  }

  return (
    <div className='mt-2'>
      <textarea
        className='input resize-y font-mono text-sm leading-relaxed'
        rows={Math.min(24, Math.max(6, draft.split('\n').length + 1))}
        aria-label={`Contents of ${asset.filename}`}
        spellCheck={false}
        value={draft}
        disabled={upload.isPending}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          // ctrl/cmd+s saves instead of saving the page
          if (event.key === 's' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            if (changed && !upload.isPending) {
              save();
            }
          }
        }}
      />
      <div className='mt-2 flex flex-wrap items-center gap-2'>
        <button type='button' className='btn btn-sm btn-primary' disabled={!changed || upload.isPending} onClick={save}>
          {(upload.isPending) ? <Spinner className='size-4 border-cta-ink/35 border-t-cta-ink'/> : <Check className='size-4'/>}
          Save as new file
        </button>
        <button
          type='button'
          className='btn btn-sm btn-ghost'
          disabled={upload.isPending}
          onClick={() => {
            upload.reset();
            onClose();
          }}
        >
          Cancel
        </button>
        <span className='text-xs text-subtle'>
          Gets its own url, swapped into the content. Delete this one once nothing uses it.
        </span>
      </div>
      {(upload.isError) ? <InlineError>{errorMessage(upload.error, 'Couldn’t save the file.')}</InlineError> : null}
    </div>
  );
}
