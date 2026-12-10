import { useI18n } from '@/i18n';
import { useInfoTelegramQuery } from '@/lib/api/queries';
import { cn, displayLocale, formatNumber, formatUptime } from '@/lib/utils';

import { pollState } from './pollState';
import { StatTile } from './statusUi';


export function TelegramStatusPage() {
  const { t } = useI18n();
  const { data, isPending, isError } = useInfoTelegramQuery();
  const report = data?.report;
  const status = report?.stale ? 'silent' : report?.state;
  const healthy = status === 'polling' || status === 'processing';
  return (
    <section aria-labelledby='telegram-heading' className='card p-4 sm:p-6' data-state={pollState({hasData: !!data, isPending, isError})}>
      <h2 id='telegram-heading' className='text-2xl font-semibold text-white'>{t('telegram_status.bot')}</h2>
      <p role='status' className='mt-1 flex min-h-6 items-center gap-2 text-sm text-muted'>
        {status && !isError && <span aria-hidden className={cn('size-2 shrink-0 rounded-full', healthy ? 'bg-success' : 'bg-warning')}/>}
        {isError ? t(data ? 'status.stale' : 'status.unavailable') : isPending ? t('common.loading')
          : t(`telegram_status.${status ?? 'none'}`)}
      </p>
      {(report || isPending) && (
        <div className='mt-5 grid gap-3 border-t border-line-strong pt-4 max-sm:[&_dl]:flex max-sm:[&_dl]:items-baseline max-sm:[&_dl]:justify-between max-sm:[&_dl]:gap-3 sm:grid-cols-2'>
          <StatTile label={t('telegram_status.uptime')} value={report ? formatUptime(report.uptime_ms) : null}/>
          <StatTile label={t('telegram_status.updates')} value={report ? formatNumber(report.updates) : null}/>
        </div>
      )}
      {report && <p className='mt-4 text-sm text-subtle'>
        {t('telegram_status.last_report', {time: new Date(report.reported_at).toLocaleString(displayLocale(), {dateStyle: 'medium', timeStyle: 'medium'})})}
      </p>}
    </section>
  );
}
