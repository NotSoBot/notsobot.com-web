import { ExternalLink, Plus, ScrollText, X } from 'lucide-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate } from 'react-router';

import { useAuth } from '@/auth';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DialogError } from '@/components/ui/DialogError';
import { Modal } from '@/components/ui/Modal';
import { Segmented } from '@/components/ui/Segmented';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { translate, useI18n } from '@/i18n';
import {
  CAMPAIGN_TEMPLATES,
  useGuildCampaignMutation,
  useGuildCampaignQuery,
  useGuildCampaignsQuery,
  type Campaign,
  type CampaignAction,
  type CampaignCharacterSummary,
  type CampaignDetail,
  type CampaignStatus,
  type CampaignTemplateKey,
} from '@/lib/api/campaigns';
import { useMeCharactersQuery, type CharacterRecord } from '@/lib/api/characters';
import { errorMessage } from '@/lib/api/dashboardQueries';
import { cn, formatDate } from '@/lib/utils';
import { siteOrigin, SiteIds } from '@/sites';

import { characterVaultOpenTo } from '../../characters/access';
import { EmptyState, InlineError, Panel, Skeleton } from '../../ui';
import { dashboardServerPath } from '../guildMeta';
import { useServer } from '../ServerPage';


const ACCENT = '#cfb172';
const STATUSES: ReadonlyArray<CampaignStatus> = ['active', 'paused', 'archived'];

// the campaign's table on notsogames.com, which loads it (and its roster's heroes) from the api
function tableUrl(campaignId: string): string {
  return `${siteOrigin(SiteIds.GAMES)}/games/realm-table?campaign=${encodeURIComponent(campaignId)}`;
}

function classLabel(classId: string): string {
  return classId.charAt(0).toUpperCase() + classId.slice(1);
}

function heroLine(character: Pick<CampaignCharacterSummary, 'level' | 'class_id'>): string {
  return translate('camp.hero_line', {level: character.level, class: classLabel(character.class_id)});
}

const STATUS_TONE: Record<CampaignStatus, string> = {
  active: 'bg-success/15 text-success-text',
  paused: 'bg-warning/15 text-warning-text',
  archived: 'bg-surface-3 text-muted',
};

function StatusChip({ status }: {status: CampaignStatus}) {
  const { t } = useI18n();
  return <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', STATUS_TONE[status])}>{t(`camp.status.${status}`)}</span>;
}


// `/dashboard/servers/:guildId/campaigns`: the server's Realm Table campaigns (Character Vault beta)
export function ServerCampaignsPage() {
  const { guild } = useServer();
  const { user, status } = useAuth();
  if (status === 'loading') {
    return null;
  }
  if (!characterVaultOpenTo(user)) {
    return <Navigate to={dashboardServerPath(guild.id)} replace/>;
  }
  return <CampaignsPanel guildId={guild.id}/>;
}


function CampaignsPanel({ guildId }: {guildId: string}) {
  const { t } = useI18n();
  const { user } = useAuth();
  const list = useGuildCampaignsQuery(guildId);
  const [ creating, setCreating ] = useState(false);
  const [ openId, setOpenId ] = useState<string | null>(null);

  const items = list.data?.items ?? [];
  const full = (list.data) ? list.data.active_limit <= list.data.active_count : false;

  return (
    <Panel
      title={t('camp.title')}
      accent={ACCENT}
      description={t('camp.description')}
      actions={(
        <>
          {(list.data) ? (
            <span className='text-xs text-subtle tabular-nums'>
              {t('camp.active_count', {count: list.data.active_count, limit: list.data.active_limit})}
            </span>
          ) : null}
          <button
            type='button'
            className='btn btn-primary btn-sm'
            disabled={!list.data || full}
            title={(full && list.data) ? t('camp.limit_reached', {limit: list.data.active_limit}) : undefined}
            onClick={() => setCreating(true)}
          >
            <Plus aria-hidden className='size-4'/>
            {t('camp.new')}
          </button>
        </>
      )}
    >
      {(list.isPending) ? (
        <div aria-hidden className='space-y-2'>
          <Skeleton className='h-20 w-full bg-surface-2'/>
          <Skeleton className='h-20 w-full bg-surface-2'/>
        </div>
      ) : (list.error) ? (
        <InlineError onRetry={() => list.refetch()} retrying={list.isRefetching}>{errorMessage(list.error, t('camp.load_error'))}</InlineError>
      ) : (!items.length) ? (
        <EmptyState icon={<ScrollText className='size-8'/>} title={t('camp.empty_title')}>{t('camp.empty_body')}</EmptyState>
      ) : (
        <ul className='space-y-2'>
          {items.map((campaign) => (
            <CampaignRow key={campaign.id} campaign={campaign} viewerId={user?.id ?? ''} onOpen={() => setOpenId(campaign.id)}/>
          ))}
        </ul>
      )}

      {(creating) ? (
        <CreateCampaignModal
          guildId={guildId}
          onClose={() => setCreating(false)}
          onCreated={(campaign) => {
            setCreating(false);
            setOpenId(campaign.id);
          }}
        />
      ) : null}
      {(openId) ? (
        <CampaignModal
          guildId={guildId}
          campaignId={openId}
          canManage={list.data?.can_manage ?? false}
          onOpen={setOpenId}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </Panel>
  );
}


function CampaignRow({ campaign, viewerId, onOpen }: {campaign: Campaign, viewerId: string, onOpen: () => void}) {
  const { t } = useI18n();
  const runsTable = campaign.my_role === 'gm' || campaign.my_role === 'co_gm' || campaign.gm_user_id === viewerId;
  return (
    <li className='flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-line bg-deep px-3 py-3'>
      {/* at least 16rem before the buttons share its line, on phones they go under it */}
      <div className='min-w-[min(100%,16rem)] flex-1'>
        <div className='flex min-w-0 items-center gap-2'>
          <span className='truncate font-medium text-white'>{campaign.name}</span>
          <StatusChip status={campaign.status}/>
          {(campaign.my_role) ? <span className='rounded-full border border-line px-2 py-0.5 text-xs text-muted'>{t(`camp.role.${campaign.my_role}`)}</span> : null}
        </div>
        <div className='mt-1 truncate text-xs text-subtle'>
          {t(`camp.template.${campaign.template_key}`)} • {t('camp.roster_count', {count: campaign.member_count})} • {t('camp.sessions_count', {count: campaign.session_count})} • {t('camp.updated', {date: formatDate(campaign.updated_at)})}
        </div>
      </div>
      <div className='ml-auto flex shrink-0 items-center gap-2'>
        {(runsTable) ? (
          <a className='btn btn-secondary btn-sm' href={tableUrl(campaign.id)} target='_blank' rel='noreferrer'>
            <ExternalLink aria-hidden className='size-3.5'/>
            {t('camp.open_table')}
          </a>
        ) : null}
        <button type='button' className='btn btn-secondary btn-sm' onClick={onOpen}>{t('camp.details')}</button>
      </div>
    </li>
  );
}


// the hero picker both dialogs use: your Character Vault heroes, or none
function HeroSelect({ id, value, onChange, heroes, noneLabel, disabled }: {
  id: string,
  value: string,
  onChange: (value: string) => void,
  heroes: ReadonlyArray<CharacterRecord>,
  noneLabel: string,
  disabled?: boolean,
}) {
  return (
    <select id={id} className='input' value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)}>
      <option value=''>{noneLabel}</option>
      {heroes.map((hero) => (
        <option key={hero.id} value={hero.id}>{hero.name} — {heroLine(hero)}</option>
      ))}
    </select>
  );
}

function NoHeroesNote() {
  const { rich } = useI18n();
  return (
    <p className='mt-1.5 text-xs text-subtle'>
      {rich('camp.no_heroes', {link: (chunk: ReactNode) => <Link to={Routes.DASHBOARD_CHARACTERS} className='text-code hover:underline'>{chunk}</Link>})}
    </p>
  );
}


function CreateCampaignModal({ guildId, onClose, onCreated }: {guildId: string, onClose: () => void, onCreated: (campaign: CampaignDetail) => void}) {
  const { t } = useI18n();
  const toast = useToast();
  const titleId = useId();
  const nameId = useId();
  const synopsisId = useId();
  const templateId = useId();
  const heroId = useId();
  const heroes = useMeCharactersQuery();
  const mutation = useGuildCampaignMutation(guildId);
  const [ name, setName ] = useState('');
  const [ synopsis, setSynopsis ] = useState('');
  const [ template, setTemplate ] = useState<CampaignTemplateKey>('sunken_belfry');
  const [ hero, setHero ] = useState('');
  const [ error, setError ] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || mutation.isPending) {
      return;
    }
    setError(null);
    try {
      const created = await mutation.mutateAsync({kind: 'create', name: name.trim(), synopsis: synopsis.trim(), template_key: template, character_id: hero || null});
      toast(t('camp.created'));
      if (created) {
        onCreated(created);
      }
    } catch (err) {
      setError(errorMessage(err, t('camp.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !mutation.isPending && onClose()} className='max-w-lg'>
      <form onSubmit={(event) => void submit(event)} className='flex flex-col'>
        <h2 id={titleId} className='px-5 pt-5 pr-12 text-lg font-semibold text-white'>{t('camp.new')}</h2>
        <div className='space-y-4 px-5 py-4'>
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('camp.name')}</label>
            <input id={nameId} data-autofocus className='input' required maxLength={64} value={name} onChange={(event) => setName(event.target.value)}/>
          </div>
          <div>
            <label htmlFor={templateId} className='mb-1 block text-xs font-medium text-muted'>{t('camp.template')}</label>
            <select id={templateId} className='input' value={template} onChange={(event) => setTemplate(event.target.value as CampaignTemplateKey)}>
              {CAMPAIGN_TEMPLATES.map((key) => <option key={key} value={key}>{t(`camp.template.${key}`)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={synopsisId} className='mb-1 block text-xs font-medium text-muted'>{t('camp.synopsis')}</label>
            <textarea
              id={synopsisId}
              className='input min-h-20 resize-y'
              maxLength={500}
              placeholder={t('camp.synopsis_hint')}
              value={synopsis}
              onChange={(event) => setSynopsis(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor={heroId} className='mb-1 block text-xs font-medium text-muted'>{t('camp.your_hero')}</label>
            <HeroSelect id={heroId} value={hero} onChange={setHero} heroes={heroes.data?.items ?? []} noneLabel={t('camp.gm_no_hero')} disabled={heroes.isPending}/>
            {(heroes.data && !heroes.data.items.length) ? <NoHeroesNote/> : null}
          </div>
          {(error) ? <DialogError>{error}</DialogError> : null}
        </div>
        <div className='flex flex-col-reverse gap-2 border-t border-line px-5 py-3 sm:flex-row sm:justify-end'>
          <button type='button' className='btn btn-secondary' disabled={mutation.isPending} onClick={onClose}>{t('camp.cancel')}</button>
          <button type='submit' className='btn btn-primary' disabled={!name.trim() || mutation.isPending}>
            {(mutation.isPending) ? <Spinner className='size-4'/> : null}
            {t('camp.create')}
          </button>
        </div>
      </form>
    </Modal>
  );
}


// One campaign: its synopsis, the hero you bring and its roster, and for its GM the status, a copy and deleting it. A
// fixed height (the roster scrolls inside it) with the roster last, so nothing moves under the pointer as people join,
// leave or the status changes
function CampaignModal({ guildId, campaignId, canManage, onOpen, onClose }: {
  guildId: string,
  campaignId: string,
  canManage: boolean,
  onOpen: (campaignId: string) => void,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const toast = useToast();
  const { user } = useAuth();
  const titleId = useId();
  const heroId = useId();
  const detail = useGuildCampaignQuery(guildId, campaignId);
  const heroes = useMeCharactersQuery();
  const mutation = useGuildCampaignMutation(guildId);
  const [ heroPick, setHeroPick ] = useState<string | null>(null);
  const [ deleting, setDeleting ] = useState(false);
  const [ deleteError, setDeleteError ] = useState<string | null>(null);

  const campaign = detail.data;
  const viewerId = user?.id ?? '';
  const isGm = !!campaign && campaign.gm_user_id === viewerId;
  const runsTable = !!campaign && (isGm || campaign.co_gm_ids.includes(viewerId));
  const member = campaign?.my_role != null;
  const hero = heroPick ?? campaign?.my_character_id ?? '';
  const heroChanged = hero !== (campaign?.my_character_id ?? '');
  const busy = mutation.isPending;
  const busyKind = (busy && mutation.variables) ? mutation.variables.kind : null;

  const run = async (action: CampaignAction, success: string) => {
    try {
      const result = await mutation.mutateAsync(action);
      toast(success);
      return result;
    } catch (err) {
      toast(errorMessage(err, t('camp.error')), 'error');
      return undefined;
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !busy && onClose()} className='max-w-2xl'>
      <div className='flex h-[min(40rem,calc(100dvh-6rem))] flex-col sm:h-[min(40rem,calc(100dvh-8rem))]'>
        <header className='shrink-0 border-b border-line px-5 pt-5 pb-4 pr-12'>
          <h2 id={titleId} className='truncate text-lg font-semibold text-white'>{campaign?.name ?? ' '}</h2>
          <div className='mt-1 flex min-h-6 flex-wrap items-center gap-2 text-xs text-subtle'>
            {(campaign) ? (
              <>
                <StatusChip status={campaign.status}/>
                <span>{t(`camp.template.${campaign.template_key}`)}</span>
                <span>•</span>
                <span className='tabular-nums'>{t('camp.sessions_count', {count: campaign.session_count})}</span>
              </>
            ) : null}
          </div>
        </header>

        <div className='min-h-0 flex-1 overflow-y-auto px-5 py-4'>
          {(detail.isPending) ? (
            <div aria-hidden className='space-y-3'>
              <Skeleton className='h-10 w-full bg-surface-2'/>
              <Skeleton className='h-32 w-full bg-surface-2'/>
            </div>
          ) : (detail.error || !campaign) ? (
            <InlineError onRetry={() => detail.refetch()} retrying={detail.isRefetching}>{errorMessage(detail.error, t('camp.load_error'))}</InlineError>
          ) : (
            <div className='space-y-5'>
              <p className={cn('text-sm whitespace-pre-line', (campaign.synopsis) ? 'text-fg' : 'text-subtle')}>{campaign.synopsis || t('camp.no_synopsis')}</p>

              {(runsTable) ? (
                <div className='flex flex-wrap items-end gap-3'>
                  <div className='min-w-64 flex-1'>
                    <Segmented
                      label={t('camp.status_label')}
                      value={campaign.status}
                      disabled={busy}
                      options={STATUSES.map((value) => ({value, label: t(`camp.status.${value}`)}))}
                      onChange={(value) => void run({kind: 'status', campaignId: campaign.id, status: value as CampaignStatus}, t('camp.status_saved', {status: t(`camp.status.${value as CampaignStatus}`).toLowerCase()}))}
                    />
                  </div>
                  <a className='btn btn-secondary btn-sm' href={tableUrl(campaign.id)} target='_blank' rel='noreferrer'>
                    <ExternalLink aria-hidden className='size-3.5'/>
                    {t('camp.open_table')}
                  </a>
                </div>
              ) : null}

              <section>
                <label htmlFor={heroId} className='mb-1 block text-sm font-semibold text-white'>{t('camp.your_hero')}</label>
                <div className='flex flex-wrap gap-2'>
                  <div className='min-w-56 flex-1'>
                    <HeroSelect
                      id={heroId}
                      value={hero}
                      onChange={setHeroPick}
                      heroes={heroes.data?.items ?? []}
                      noneLabel={t((isGm) ? 'camp.gm_no_hero' : 'camp.no_hero')}
                      disabled={heroes.isPending || busy || (!member && campaign.status === 'archived')}
                    />
                  </div>
                  {/* one button whose label is as wide as its widest state, so it holds still as it changes */}
                  <button
                    type='button'
                    className='btn btn-primary min-w-36'
                    disabled={busy || (member && !heroChanged) || (!member && campaign.status === 'archived')}
                    onClick={async () => {
                      const result = await run(
                        {kind: 'join', campaignId: campaign.id, character_id: hero || null},
                        (member) ? t('camp.hero_saved') : t('camp.joined', {name: campaign.name}),
                      );
                      if (result) {
                        setHeroPick(null);
                      }
                    }}
                  >
                    {(busyKind === 'join') ? <Spinner className='size-4'/> : null}
                    {t((member) ? 'camp.save_hero' : 'camp.join')}
                  </button>
                </div>
                {(heroes.data && !heroes.data.items.length) ? <NoHeroesNote/> : null}
                {(!member && campaign.status === 'archived') ? <p className='mt-1.5 text-xs text-subtle'>{t('camp.archived_note')}</p> : null}
              </section>
              <section>
                <h3 className='mb-2 text-sm font-semibold text-white'>{t('camp.roster')} <span className='font-normal text-subtle tabular-nums'>{campaign.members.length}</span></h3>
                <ul className='divide-y divide-line rounded-md border border-line bg-deep'>
                  {campaign.members.map((m) => (
                    <li key={m.user_id} className='flex items-center gap-3 px-3 py-2'>
                      <UserAvatar user={{id: m.user_id, avatar: m.avatar, discriminator: '0'}} size={64} className='size-8 shrink-0 rounded-full'/>
                      <div className='min-w-0 flex-1'>
                        <div className='flex min-w-0 items-center gap-2'>
                          <span className='truncate text-sm font-medium text-white'>{m.username}</span>
                          <span className='shrink-0 text-xs text-subtle'>{t(`camp.role.${m.role}`)}</span>
                        </div>
                        <div className='truncate text-xs text-muted'>
                          {(m.character) ? `${m.character.name} — ${heroLine(m.character)}` : t('camp.no_hero')}
                        </div>
                      </div>
                      {(runsTable && m.role !== 'gm' && m.user_id !== viewerId) ? (
                        <button
                          type='button'
                          aria-label={t('camp.remove_member', {name: m.username})}
                          title={t('camp.remove_member', {name: m.username})}
                          disabled={busy}
                          onClick={() => void run({kind: 'remove', campaignId: campaign.id, userId: m.user_id}, t('camp.removed', {name: m.username}))}
                          className='flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-3 hover:text-danger-text disabled:cursor-not-allowed disabled:opacity-50 sm:size-7'
                        >
                          <X aria-hidden className='size-4'/>
                        </button>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>

            </div>
          )}
        </div>

        <footer className='flex shrink-0 flex-wrap items-center gap-2 border-t border-line px-5 py-3'>
          {(campaign && runsTable) ? (
            <button
              type='button'
              className='btn btn-secondary btn-sm'
              disabled={busy}
              onClick={async () => {
                const copy = await run({kind: 'clone', campaignId: campaign.id}, t('camp.copied', {name: `${campaign.name} (copy)`}));
                if (copy) {
                  onOpen(copy.id);
                }
              }}
            >
              {t('camp.copy')}
            </button>
          ) : null}
          {(campaign && (isGm || canManage)) ? (
            <button type='button' className='btn btn-danger btn-sm' disabled={busy} onClick={() => setDeleting(true)}>{t('camp.delete')}</button>
          ) : null}
          <div className='ml-auto flex gap-2'>
            {(campaign && member && !isGm) ? (
              <button
                type='button'
                className='btn btn-secondary btn-sm'
                disabled={busy}
                onClick={async () => {
                  await run({kind: 'leave', campaignId: campaign.id}, t('camp.left', {name: campaign.name}));
                  setHeroPick(null);
                }}
              >
                {t('camp.leave')}
              </button>
            ) : null}
            <button type='button' className='btn btn-secondary btn-sm' disabled={busy} onClick={onClose}>{t('camp.close')}</button>
          </div>
        </footer>
      </div>

      {(deleting && campaign) ? (
        <ConfirmDialog
          title={t('camp.delete_title', {name: campaign.name})}
          description={t('camp.delete_body')}
          confirmLabel={t('camp.delete')}
          pending={busyKind === 'delete'}
          error={deleteError}
          onClose={() => {
            setDeleting(false);
            setDeleteError(null);
          }}
          onConfirm={async () => {
            try {
              await mutation.mutateAsync({kind: 'delete', campaignId: campaign.id});
              toast(t('camp.deleted'));
              onClose();
            } catch (err) {
              setDeleteError(errorMessage(err, t('camp.error')));
            }
          }}
        />
      ) : null}
    </Modal>
  );
}
