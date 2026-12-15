import { CheckCircle2, Clock3, MessageCircle, ShieldBan } from 'lucide-react';
import { useState } from 'react';

import { useI18n } from '@/i18n';
import { useBanAppeals, type Appeal } from '@/lib/api/banAppeals';
import { errorMessage } from '@/lib/api/dashboardQueries';
import { formatDateTime } from '@/lib/utils';
import { Field, InlineError, Panel, PanelSkeleton } from '../ui';


export function BanAppealsTab() {
  const { t } = useI18n();
  const { list, start } = useBanAppeals();
  const [ id, setId ] = useState('');
  const result = start.data;
  const status = (item: Appeal) => item.status === 'waiting'
    ? t('appeals.waiting', {date: formatDateTime(item.opens_at * 1000)}) : t(`appeals.${item.status}`);

  const feedback = (
      <div aria-live='polite' className='w-full empty:hidden'>
        {start.isError && <InlineError>{errorMessage(start.error, t('appeals.failed'))}</InlineError>}
        {result && (result.status === 'unavailable' ? <InlineError>{t('appeals.unavailable')}</InlineError> :
          result.sent ? (
            <p className='flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 p-3 text-sm text-fg'>
              <CheckCircle2 aria-hidden className='mt-0.5 size-4 shrink-0 text-success'/>{t('appeals.sent', {name: result.name})}
            </p>
          ) : <p className='text-sm text-muted'>{status(result)}</p>)}
      </div>
  );
  const inList = list.data?.items.some(item => item.guild_id === start.variables);

  return (
    <div className='space-y-4'>
      {list.isPending && <PanelSkeleton rows={2}/>}
      {list.isError && <InlineError onRetry={() => void list.refetch()}>{errorMessage(list.error)}</InlineError>}
      {!!list.data?.items.length && (
        <ul className='card divide-y divide-line'>
          {list.data.items.map((item) => {
            const available = item.status === 'ready' || item.status === 'open';
            const Icon = item.status === 'waiting' ? Clock3 : available ? MessageCircle : ShieldBan;
            return (
              <li key={item.guild_id} className='flex flex-wrap items-center gap-3 p-4 sm:p-5'>
                <span className='grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-muted'><Icon aria-hidden className='size-5'/></span>
                <div className='min-w-0 flex-1 basis-40'>
                  <h2 className='font-semibold wrap-anywhere text-white'>{item.name}</h2>
                  <p className='mt-0.5 text-sm text-muted'>{t('appeals.count', {used: item.attempts, limit: item.limit})} · {status(item)}</p>
                </div>
                {available && <button type='button' className={`btn min-h-11 w-full sm:min-h-9 sm:w-auto ${item.status === 'open' ? 'btn-secondary' : 'btn-primary'}`}
                  disabled={start.isPending} onClick={() => start.mutate(item.guild_id)}>
                  {t(item.status === 'open' ? 'appeals.resume' : 'appeals.start')}
                </button>}
                {start.variables === item.guild_id && feedback}
              </li>
            );
          })}
        </ul>
      )}
      <Panel title={t('appeals.missing')} description={t('appeals.lookup')}>
        <form className='flex flex-col gap-3 sm:flex-row sm:items-end' onSubmit={event => {
          event.preventDefault();
          if (!start.isPending) start.mutate(id.trim());
        }}>
          <Field label={t('appeals.id')} className='flex-1'>{props =>
            <input {...props} className='input' inputMode='numeric' pattern='[0-9]{16,19}' required maxLength={19}
              value={id} placeholder='123456789012345678' onChange={e => setId(e.target.value)}/>}
          </Field>
          <button type='submit' className='btn btn-secondary' disabled={start.isPending || !/^\d{16,19}$/.test(id.trim())}>{t('appeals.check')}</button>
        </form>
        {!inList && (start.isError || result) && <div className='mt-3'>{feedback}</div>}
      </Panel>
    </div>
  );
}
