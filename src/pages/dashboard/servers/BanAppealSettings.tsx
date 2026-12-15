import { useEffect, useRef } from 'react';

import { useI18n } from '@/i18n';
import { useAppealSettings, type AppealSettings } from '@/lib/api/banAppeals';
import { errorMessage } from '@/lib/api/dashboardQueries';
import { useDraft } from '../settings/useDraft';
import { Field, InlineError, Panel, PanelSkeleton, SaveBar, Toggle } from '../ui';


const DEFAULTS: AppealSettings = {channel_id: null, limit: 3, wait_seconds: 0, decay_days: 0};

export function BanAppealSettings({ id, onDirtyChange }: {id: string, onDirtyChange: (dirty: boolean) => void}) {
  const { t } = useI18n();
  const { settings, channels, save } = useAppealSettings(id);
  const saved = settings.data ?? DEFAULTS;
  const draft = useDraft({...saved, enabled: !!saved.channel_id});
  const { values, set, dirty } = draft;
  const handleDirty = useRef(onDirtyChange);
  handleDirty.current = onDirtyChange;
  useEffect(() => { handleDirty.current(dirty); }, [dirty]);
  useEffect(() => () => handleDirty.current(false), []);
  if (settings.isPending) return <PanelSkeleton rows={1}/>;
  if (settings.isError) return <InlineError onRetry={() => void settings.refetch()}>{errorMessage(settings.error)}</InlineError>;

  const available = channels.data?.items ?? [];
  const valid = !values.enabled || available.some(channel => channel.id === values.channel_id);
  const changedChannel = saved.channel_id && (!values.enabled || values.channel_id !== saved.channel_id);
  return (
    <Panel title={t('appeals.title')} description={t('appeals.settings')}>
      <form onSubmit={event => {
        event.preventDefault();
        if (!valid || !dirty || save.isPending) return;
        const { enabled, ...data } = values;
        save.mutate({...data, channel_id: enabled ? data.channel_id : null}, {onSuccess: draft.reset});
      }} onChange={() => { if (!save.isPending) save.reset(); }}>
        <fieldset className='min-w-0 space-y-4' disabled={save.isPending}>
          <Toggle label={t('appeals.enable')} checked={values.enabled} onChange={value => { save.reset(); set('enabled', value); }}/>
          {values.enabled && <>
            <Field label={t('appeals.channel')} hint={t('appeals.private')}>{props =>
              <select {...props} required className='input' value={values.channel_id || ''} disabled={channels.isPending}
                onChange={e => set('channel_id', e.target.value || null)}>
                <option value=''>{t('appeals.pick')}</option>
                {available.map(channel => <option key={channel.id} value={channel.id}>#{channel.name}</option>)}
              </select>}
            </Field>
            {(channels.isError || (channels.isSuccess && !available.length)) &&
              <InlineError onRetry={() => void channels.refetch()}>{channels.isError ? errorMessage(channels.error) : t('appeals.no_channels')}</InlineError>}
            <div className='grid gap-4 sm:grid-cols-3'>
              <Field label={t('appeals.limit')}>{props =>
                <input {...props} className='input' type='number' min={1} max={25} required value={values.limit || ''}
                  onChange={e => set('limit', Number(e.target.value))}/>}
              </Field>
              <Field label={t('appeals.wait')}>{props =>
                <input {...props} className='input' type='number' min={0} max={365} required value={values.wait_seconds / 86400}
                  onChange={e => set('wait_seconds', Number(e.target.value) * 86400)}/>}
              </Field>
              <Field label={t('appeals.decay')}>{props =>
                <input {...props} className='input' type='number' min={0} max={365} required value={values.decay_days}
                  onChange={e => set('decay_days', Number(e.target.value))}/>}
              </Field>
            </div>
            <p className='text-sm text-muted'>{t('appeals.decay_help')}</p>
          </>}
          {changedChannel && <p className='text-sm text-warning-text'>{t('appeals.close_warning')}</p>}
        </fieldset>
        {save.isError && <InlineError>{errorMessage(save.error)}</InlineError>}
        <SaveBar sticky dirty={dirty} pending={save.isPending} disabled={!valid} onDiscard={() => { draft.reset(); save.reset(); }}
          status={save.isSuccess && !dirty ? t('appeals.saved') : undefined}/>
      </form>
    </Panel>
  );
}
