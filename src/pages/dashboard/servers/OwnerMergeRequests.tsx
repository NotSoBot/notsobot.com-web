import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useId, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useAuth } from '@/auth';
import { CopyButton } from '@/components/ui/CopyButton';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@/components/ui/Modal';
import { useI18n } from '@/i18n';
import { api, type CommunityMergeRequest, type CommunityPlatform, type UserGuildSummary } from '@/lib/api';
import { errorMessage } from '@/lib/api/dashboardQueries';
import { queryKeys } from '@/lib/api/queries';
import { InlineError, Panel } from '../ui';
import { dashboardServerPath } from './guildMeta';

type Decision = 'approve' | 'decline' | 'withdraw';

export function OwnerMergeRequests({communityId, platform, communities}: {
  communityId: string, platform: CommunityPlatform, communities: UserGuildSummary[],
}) {
  const {t} = useI18n();
  const {token} = useAuth();
  const client = useQueryClient();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [target, setTarget] = useState(params.get('discord') ?? '');
  const [review, setReview] = useState<CommunityMergeRequest | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const titleId = useId();
  const outgoing = platform === 'telegram';
  const queryKey = [...queryKeys.meGuild(token, communityId), 'join-requests'];
  const pending = useQuery({
    queryKey, queryFn: ({signal}) => api.fetchMergeRequests(communityId, signal), refetchOnWindowFocus: 'always',
  });
  const send = useMutation({
    mutationFn: () => api.sendMergeRequest(communityId, target.trim()),
    onSuccess: row => client.setQueryData(queryKey, {requests: [row]}),
  });
  const decide = useMutation({
    mutationFn: ({row, decision}: {row: CommunityMergeRequest, decision: Decision}) => api.decideMergeRequest(communityId, row.id, decision),
    onSuccess: async ({survivor_id}) => {
      setReview(null);
      if (survivor_id) {
        navigate(dashboardServerPath(survivor_id, 'platforms'), {replace: true});
        await client.invalidateQueries({queryKey: queryKeys.meGuilds(token)});
      } else {
        await pending.refetch();
      }
    },
  });
  const options = communities.filter(c => c.platforms?.length === 1 && c.platforms[0].platform === 'discord');
  const selected = options.find(c => c.id === target.trim());
  return (
    <Panel title={t('join.request_title')} description={t('join.request_terms')}>
      {pending.isError ? <InlineError>{errorMessage(pending.error)}</InlineError> : null}
      {pending.isPending ? <p className='text-sm text-muted'>{t('common.loading')}</p> : null}
      {pending.data?.requests.map(row => (
        <div key={row.id} className='grid gap-2 border-b border-line py-3 last:border-0'>
          <strong className='break-words'>{row.source_name} (Telegram) → {row.target_name} (Discord)</strong>
          <p className='break-words text-xs text-muted'>{row.source_id} → {row.target_id}</p>
          <p className='text-sm text-muted'>{t('join.request_pending', {date: new Date(row.expires_at * 1000).toLocaleDateString()})}</p>
          {outgoing ? <div className='flex items-center gap-2 text-sm'>
            <a href={dashboardServerPath(row.target_id, 'platforms')} className='underline underline-offset-2'>{t('join.request_review_link')}</a>
            <CopyButton value={new URL(dashboardServerPath(row.target_id, 'platforms'), window.location.origin).href}/>
          </div> : null}
          <div className='flex flex-wrap gap-2'>
            {!outgoing ? <button className='btn btn-primary btn-sm' onClick={() => {decide.reset(); setAcknowledged(false); setReview(row);}}>{t('join.review_button')}</button> : null}
            <button className='btn btn-secondary btn-sm' disabled={decide.isPending}
              onClick={() => decide.mutate({row, decision: outgoing ? 'withdraw' : 'decline'})}>
              {t(outgoing ? 'join.request_withdraw' : 'join.request_decline')}
            </button>
          </div>
        </div>
      ))}
      {pending.data && !pending.data.requests.length && (outgoing ? (
        <form className='grid max-w-lg gap-2' onSubmit={event => {event.preventDefault(); send.mutate();}}>
          <label className='grid gap-1 text-sm font-medium'>{t('join.request_target')}
            <input className='input' list='merge-discord-communities' value={target} onChange={e => setTarget(e.target.value)} inputMode='numeric' required pattern='[1-9][0-9]{0,18}'/>
          </label>
          <datalist id='merge-discord-communities'>{options.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</datalist>
          {selected ? <p className='text-sm text-muted'>{selected.name} · Discord</p> : null}
          <button className='btn btn-primary btn-sm justify-self-start' disabled={!/^[1-9]\d{0,18}$/.test(target) || send.isPending}>{t('join.request_send')}</button>
        </form>
      ) : <p className='text-sm text-muted'>{t('join.request_empty')}</p>)}
      {send.isError || (decide.isError && !review) ? <InlineError>{errorMessage(send.error ?? decide.error)}</InlineError> : null}
      {review ? (
        <Modal contained anchor='top' labelledBy={titleId} className='max-w-lg' onClose={() => !decide.isPending && setReview(null)}>
          <ModalHeader><h2 id={titleId} className='pr-10 font-semibold'>{t('join.request_approve')}</h2></ModalHeader>
          <ModalBody>
            <p className='break-words font-semibold'>{review.source_name} (Telegram) → {review.target_name} (Discord)</p>
            <p className='mt-1 break-words text-xs text-muted'>{review.source_id} → {review.target_id}</p>
            <label className='mt-4 flex items-start gap-3 text-sm'>
              <input type='checkbox' checked={acknowledged} disabled={decide.isPending} onChange={e => setAcknowledged(e.target.checked)} className='mt-1'/>
              {t('join.request_terms')}
            </label>
            {decide.isError ? <InlineError>{errorMessage(decide.error)}</InlineError> : null}
          </ModalBody>
          <ModalFooter className='flex flex-wrap justify-end gap-2'>
            <button className='btn btn-secondary btn-sm' disabled={decide.isPending} onClick={() => setReview(null)}>{t('common.cancel')}</button>
            <button className='btn btn-primary btn-sm' disabled={!acknowledged || decide.isPending}
              onClick={() => decide.mutate({row: review, decision: 'approve'})}>{t('join.confirm_button')}</button>
          </ModalFooter>
        </Modal>
      ) : null}
    </Panel>
  );
}
