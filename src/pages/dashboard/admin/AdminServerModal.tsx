import { AlertTriangle, Ban, ExternalLink, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';

import { isOwner, useAuth } from '@/auth';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { CopyButton } from '@/components/ui/CopyButton';
import { DetailModalHeader } from '@/components/ui/DetailModal';
import { DialogError } from '@/components/ui/DialogError';
import { Modal } from '@/components/ui/Modal';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { LocalSearchParamsContext } from '@/hooks/useSearchParamState';
import { useI18n, type TranslationKey } from '@/i18n';
import { ApiErrorCodes, ApiRequestError, type AdminGuild, type AdminGuildSummary, type GuildFeature } from '@/lib/api';
import { errorMessage, GuildScopeContext, useAdminGuildQuery, usePatchAdminGuildMutation } from '@/lib/api/dashboardQueries';
import { cn, discordGuildUrl, notsoSnowflakeTimestamp } from '@/lib/utils';

import { SavedFontsPanel } from '../fonts/SavedFontsPanel';
import { AIKnowledgeSection } from '../servers/AIKnowledgeSection';
import { GuildCommandsSection } from '../servers/GuildCommandsSection';
import { GuildIcon } from '../servers/GuildIcon';
import { GuildReportsSection } from '../servers/GuildReportsSection';
import { GuildTagsSection } from '../servers/GuildTagsSection';
import { SERVER_TAB_GROUPS, useReadOnlyMessage, type ServerTab as ServerPageTab } from '../servers/guildMeta';
import { MusicSection } from '../servers/MusicSection';
import { MusicStatsSection } from '../servers/MusicStatsSection';
import { ServerLimitsSection } from '../LimitsSummary';
import { ServerCreditsSection } from '../servers/ServerCreditsSection';
import { ServerDataSection } from '../servers/ServerDataSection';
import { ServerHome } from '../servers/ServerHome';
import { LoggersSection, PrefixesSection, RulesSection } from '../servers/ServerSections';
import { ServerSettingsForm, useDirtyGroups, type SettingsGroup } from '../servers/ServerSettingsForm';
import { ServerVoicesSection } from '../servers/ServerVoicesSection';
import { WarningsSection } from '../servers/WarningsSection';
import { PanelSkeleton, Skeleton, UnsavedChangesGuard } from '../ui';
import { BLOCK_REASON_MAX, BlockDurationSelect, BlockedUntilLine, blockedUntilFromSeconds } from './BlockUserDialog';
import { adminUserPath, Chip, ContentFlagTiles, CopyableValue, DateTile, ExactDate, StatTile, UserCell } from './adminUi';
import { AdminModalFooter, AdminTagModal } from './AdminTagModal';
import { EditGuildFeaturesDialog, GUILD_FEATURE_INFO } from './EditGuildFeaturesDialog';
import { dialogFormState } from './moderationState';


const TITLE_ID = 'admin-server-modal-title';

const BLOCK_DESCRIPTION = 'Blocking stops NotSoBot from responding to anyone in this server. Its settings are kept.';
const UNBLOCK_OWNER_ONLY = 'Only bot owners can unblock servers.';


function adminListPath(route: string, params: Record<string, string>): string {
  return `${route}?${new URLSearchParams(params).toString()}`;
}


type Navigation = {previousId: string | null, nextId: string | null, onNavigate: (id: string) => void};

// Any server over the admin server list (`/dashboard/admin/servers/<id>`): what's happened in it, everything the user
// dashboard's server pages show (through `/admin/guilds`: any staff looks, bot owners change), and editing its features
// and blocking it in the footer, between Previous / Next. ← / → (and the footer's arrows) step through the list page's servers.
export function AdminServerModal({ guildId, previousId, nextId, onNavigate, onClose }: {
  guildId: string,
  previousId: string | null,
  nextId: string | null,
  onNavigate: (guildId: string) => void,
  onClose: () => void,
}) {
  const { data: guild, isPending, error, refetch, isRefetching } = useAdminGuildQuery(guildId);
  const [ settingsDirty, setSettingsDirty ] = useState(false);
  // what to do once unsaved settings are discarded: close, or go to another server
  const [ confirming, setConfirming ] = useState<{close: true} | {navigate: string} | null>(null);
  // A discarded leave waits for the render that clears `settingsDirty`: the page guard below only sees the new value once
  // it's committed, and would otherwise ask a second time (cancelling that left the forms dirty with the flag cleared).
  const [ discarded, setDiscarded ] = useState<{close: true} | {navigate: string} | null>(null);

  const leave = (action: {close: true} | {navigate: string}) => {
    if ('close' in action) {
      onClose();
    } else {
      onNavigate(action.navigate);
    }
  };
  // the guard's effect (a child's) has run by now
  useEffect(() => {
    if (discarded) {
      setDiscarded(null);
      leave(discarded);
    }
  }, [discarded]);
  const request = (action: {close: true} | {navigate: string}) => {
    if (settingsDirty) {
      setConfirming(action);
    } else {
      leave(action);
    }
  };
  const navigation: Navigation = {previousId, nextId, onNavigate: (id) => request({navigate: id})};

  return (
    // the loaded server brings its own footer (with the block action in it), loading and errors get the plain one
    <AdminTagModal
      labelledBy={TITLE_ID}
      previousId={previousId}
      nextId={nextId}
      onNavigate={navigation.onNavigate}
      onClose={() => request({close: true})}
      footer={!guild}
      stickyClose
    >
      {(guild) ? (
        <GuildScopeContext.Provider value='admin'>
          <ServerDetails key={guild.id} guild={guild} navigation={navigation} onDirtyChange={setSettingsDirty}/>
        </GuildScopeContext.Provider>
      ) : (isPending) ? (
        <div aria-busy='true'>
          <h2 id={TITLE_ID} className='sr-only'>Loading server</h2>
          <div className='px-4 pt-4 pb-3 sm:px-6 sm:pt-5'>
            <div className='flex h-7 items-center gap-2.5'>
              <Skeleton className='size-7 rounded-lg'/>
              <Skeleton className='h-5 w-48'/>
            </div>
            <Skeleton className='mt-2 h-3 w-32 bg-surface-2'/>
          </div>
          <div className='space-y-4 border-t border-line px-4 pt-4 pb-5 sm:px-6'><PanelSkeleton rows={2}/><PanelSkeleton rows={3}/></div>
        </div>
      ) : (
        <ServerLoadError error={error} onRetry={() => refetch()} retrying={isRefetching}/>
      )}

      {(confirming) ? (
        <ConfirmDialog
          title='Discard unsaved changes?'
          description={('close' in confirming) ?
            'You have edits to this server’s settings that haven’t been saved. If you close it now, they’ll be lost.' :
            'You have edits to this server’s settings that haven’t been saved. If you go to another server now, they’ll be lost.'}
          confirmLabel={('close' in confirming) ? 'Discard and close' : 'Discard and continue'}
          onConfirm={() => {
            setConfirming(null);
            setSettingsDirty(false);
            setDiscarded(confirming);
          }}
          onClose={() => setConfirming(null)}
        />
      ) : null}
      {/* leaving the page altogether (the shortcuts, the sidebar) */}
      <UnsavedChangesGuard when={settingsDirty}/>
    </AdminTagModal>
  );
}


function ServerLoadError({ error, onRetry, retrying }: {error: Error | null, onRetry: () => void, retrying: boolean}) {
  const notFound = error instanceof ApiRequestError && (error.status === 404 || error.code === ApiErrorCodes.UNKNOWN_SERVER);
  return (
    <div className='px-6 py-16 text-center'>
      <AlertTriangle className='mx-auto mb-4 size-14 text-danger-text'/>
      <h2 id={TITLE_ID} className='mb-3 text-2xl font-semibold text-white'>{(notFound) ? 'Server not found' : 'Couldn’t load this server'}</h2>
      <p className='mb-6 text-muted'>{(notFound) ? 'NotSoBot isn’t in this server and has nothing saved for it.' : errorMessage(error)}</p>
      {(notFound) ? null : <button type='button' className='btn btn-secondary' disabled={retrying} onClick={onRetry}>Retry</button>}
    </div>
  );
}


// the user dashboard's server pages (`SERVER_TAB_GROUPS`) as tabs, its Home as Information with what only staff see.
// Reminders are left out, they're people's private notes (Information has how many there are), and so are Campaigns,
// a beta for players' own tables
type ServerTab = Exclude<ServerPageTab, 'reminders' | 'campaigns'>;
const SERVER_TABS = SERVER_TAB_GROUPS.flatMap((group) => group.tabs.map((tab) => tab.id)).filter((id): id is ServerTab => id !== 'reminders' && id !== 'campaigns');

// which tab each settings form is on, for the unsaved changes dot
const SETTINGS_GROUP_TABS: Record<SettingsGroup, ServerTab> = {ai: 'notsoai', general: 'settings', moderation: 'settings', warnings: 'warnings'};

// Laid out like the user modal: the server, its id and when it was made on the left, whether the bot's in it in the
// middle and whether it's blocked in the top right. Then a tab for each of the server's pages, the first with what's
// happened in it (its content flags and activity) over its Home page. Editing its features (owners) and blocking it are
// in the footer.
function ServerDetails({ guild, navigation, onDirtyChange }: {guild: AdminGuild, navigation: Navigation, onDirtyChange: (dirty: boolean) => void}) {
  const { t } = useI18n();
  const { user } = useAuth();
  const viewerIsOwner = isOwner(user);
  // like users, only bot owners can unblock
  const canUnblock = viewerIsOwner;
  const [ blocking, setBlocking ] = useState(false);
  const [ editingFeatures, setEditingFeatures ] = useState(false);
  const tabsId = useId();
  const [ tab, setTabState ] = useState<ServerTab>('home');
  // a tab's sections load once it's first opened, then stay mounted so unsaved settings survive switching tabs
  const [ opened, setOpened ] = useState<ReadonlySet<ServerTab>>(() => new Set(['home']));
  const setTab = (value: ServerTab) => {
    setTabState(value);
    setOpened((previous) => (previous.has(value)) ? previous : new Set([...previous, value]));
  };
  const readOnlyMessage = useReadOnlyMessage();
  // the server settings are split into general, NotSoAI, moderation and warnings forms, each saved on its own
  const { setter, any: settingsDirty, dirty } = useDirtyGroups<SettingsGroup>();
  useEffect(() => {
    onDirtyChange(settingsDirty);
  }, [settingsDirty, onDirtyChange]);
  // and not dirty once this is gone (another server opened by a link, past the page's own guard): the modal kept asking
  // to discard edits nobody could see any more
  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);
  const dirtyTabs = new Set((Object.keys(SETTINGS_GROUP_TABS) as Array<SettingsGroup>).filter((group) => dirty[group]).map((group) => SETTINGS_GROUP_TABS[group]));
  const created = guild.created_at ?? notsoSnowflakeTimestamp(guild.id);
  const name = guild.name || 'Unnamed server';
  const flagsPath = (status: string) => adminListPath(Routes.DASHBOARD_ADMIN_FLAGS, {guild_id: guild.id, status, blocked: '1'});
  // an API from before these were added leaves them out
  const { counts, content_flags: flags } = guild as Partial<AdminGuild>;

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = SERVER_TABS.indexOf(tab);
    const next = (event.key === 'ArrowRight') ? (index + 1) % SERVER_TABS.length :
      (event.key === 'ArrowLeft') ? (index - 1 + SERVER_TABS.length) % SERVER_TABS.length :
      (event.key === 'Home') ? 0 : (event.key === 'End') ? SERVER_TABS.length - 1 : -1;
    if (next !== -1 && next !== index) {
      event.preventDefault();
      setTab(SERVER_TABS[next]);
      document.getElementById(`${tabsId}-${SERVER_TABS[next]}`)?.focus();
    }
    // ← / → would step to another server too
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.stopPropagation();
    }
  };

  return (
    <div>
      <DetailModalHeader
        titleId={TITLE_ID}
        leading={<GuildIcon guild={guild} size={32} className='size-7 rounded-lg text-[10px]'/>}
        // the header's title is always white, a server without a name gets its placeholder dimmed inside it
        title={(guild.name) ? name : <span className='text-subtle italic'>{name}</span>}
        titleTooltip={name}
        meta={(
          // the id, with when it was made always on its own line under it
          <span className='flex flex-col items-start gap-0.5'>
            <span className='flex flex-wrap items-center gap-x-3 gap-y-0.5'>
              <CopyableValue value={guild.id} truncate={0}/>
              {(guild.discord_guild_id && guild.discord_guild_id !== guild.id) ? (
                <span className='inline-flex items-center gap-1 text-subtle'>
                  Discord <CopyableValue value={guild.discord_guild_id} truncate={0}/>
                </span>
              ) : null}
              {(guild.discord_guild_id) ? (
                <a href={discordGuildUrl(guild.discord_guild_id)} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1 text-code hover:underline'>
                  Open in Discord
                  <ExternalLink aria-hidden className='size-3'/>
                </a>
              ) : null}
            </span>
            {(created) ? <span>Created <ExactDate value={created}/></span> : null}
          </span>
        )}
        states={(
          <>
            <PremiumBadge tier={guild.premium_tier} short/>
            <BotChip bot={guild.bot}/>
          </>
        )}
        status={(
          <Chip
            tone={(guild.blocked) ? 'danger' : 'neutral'}
            title={(guild.blocked) ? 'NotSoBot doesn’t respond to anyone in this server' : 'NotSoBot works here as usual'}
            className='w-24 justify-center'
          >
            {(guild.blocked) ? 'Blocked' : 'Not blocked'}
          </Chip>
        )}
        wideStatus
      />

      <div className='border-b border-line px-4 sm:border-t sm:px-6'>
        <div role='tablist' aria-label='Server sections' onKeyDown={onTabKeyDown} className='-mb-px mt-1 flex gap-1 overflow-x-auto'>
          {SERVER_TABS.map((id) => (
            <button
              key={id}
              id={`${tabsId}-${id}`}
              type='button'
              role='tab'
              aria-selected={tab === id}
              aria-controls={`${tabsId}-${id}-panel`}
              tabIndex={(tab === id) ? 0 : -1}
              onClick={() => setTab(id)}
              className={cn(
                'flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-sm whitespace-nowrap transition-colors',
                (tab === id) ? 'border-brand text-white' : 'border-transparent text-muted hover:text-white',
              )}
            >
              {(id === 'home') ? 'Information' : t(`server_tab.${id}` as TranslationKey)}
              {(dirtyTabs.has(id)) ? <span aria-label='(unsaved changes)' className='size-1.5 rounded-full bg-warning'/> : null}
            </button>
          ))}
        </div>
      </div>

      {/* lists in the tabs keep their search, filters and page to themselves, the url's are the server list's */}
      <LocalSearchParamsContext.Provider value={true}>
        <div className='px-4 pt-4 pb-5 sm:px-6'>
          <TabPanel tabsId={tabsId} id='home' tab={tab} opened={opened} className='space-y-5'>
            {(guild.blocked) ? (
              <div>
                <div className='mb-1 flex min-h-8 items-center justify-between gap-2'>
                  <h3 className='section-label'>Block reason</h3>
                  {(guild.blocked_reason) ? <CopyButton value={guild.blocked_reason} label='Copy'/> : null}
                </div>
                {(guild.blocked_reason) ? (
                  <p className='rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm whitespace-pre-wrap break-words text-fg'>{guild.blocked_reason}</p>
                ) : (
                  <p className='rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-subtle italic'>No reason given</p>
                )}
                <BlockedUntilLine until={guild.blocked_until} className='mt-2'/>
                {(!canUnblock) ? <p className='mt-2 text-xs text-subtle'>{UNBLOCK_OWNER_ONLY}</p> : null}
              </div>
            ) : null}

            {/* like the user modal: the flag counts by status on the left, commands and reports on the right, then what's
                in it across the bottom, once there's room. Stacked below that */}
            <div className='grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-4'>
              {(flags) ? <ContentFlagTiles flags={flags} flagsPath={flagsPath}/> : null}
              <section>
                <h3 className='mb-2 text-base font-semibold text-fg'>Activity</h3>
                <div className='grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2'>
                  <StatTile label='Commands run' value={(guild.commands ?? 0).toLocaleString()} hint='Commands run in this server, ever'/>
                  <DateTile label='First seen' value={guild.first_seen ?? null} empty='Never' title='When the first command was run in this server'/>
                  <StatTile
                    label='Staff reports'
                    to={adminListPath(Routes.DASHBOARD_ADMIN_REPORTS, {q: `server:${guild.id}`, status: 'all'})}
                    value={(counts?.reports ?? 0).toLocaleString()}
                    tone='text-warning-text'
                    hint='Reports to NotSoBot’s staff sent from this server, or about it. Its members’ reports to its own moderators are in the Reports tab'
                  />
                  <DateTile
                    label='Last seen'
                    value={guild.bot?.updated ?? null}
                    title={(guild.bot) ? `When the bot last synced it (shard ${guild.bot.shard_id})` : 'The bot isn’t in this server'}
                  />
                  {/* an api from before it was sent has no `added`, the tile is left out then */}
                  {(guild.added !== undefined) ? (
                    <div className='col-span-2 rounded-md border border-line bg-deep px-3 py-2 sm:col-span-4 lg:col-span-2'>
                      <p className='text-xs text-subtle' title='Who last added the bot to this server, from Discord’s install events'>Added by</p>
                      {(guild.added) ? (
                        <div className='mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1'>
                          <UserCell user={guild.added.user} fallbackId={guild.added.user_id} size='sm' to={adminUserPath(guild.added.user_id)}/>
                          <ExactDate value={guild.added.at} className='text-xs text-muted'/>
                        </div>
                      ) : (
                        <p className='mt-0.5 text-sm text-subtle'>Not recorded</p>
                      )}
                    </div>
                  ) : null}
                </div>
              </section>
            </div>

            <section>
              <h3 className='mb-2 text-base font-semibold text-fg'>Has</h3>
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
                <div className='col-span-2 rounded-md border border-line bg-deep px-3 py-2'>
                  <p className='text-xs text-subtle'>Features</p>
                  <div className='mt-1 flex flex-wrap gap-1'>
                    {(guild.features.length) ? guild.features.map((feature) => {
                      const info = GUILD_FEATURE_INFO[feature as GuildFeature];
                      return <Chip key={feature} tone='brand' title={info?.description}>{info?.label ?? feature}</Chip>;
                    }) : <span className='text-sm text-subtle'>None</span>}
                  </div>
                </div>
                {/* a count only: reminders are people's private notes, so staff don't get to read them */}
                <StatTile label='Reminders' value={(counts?.reminders ?? 0).toLocaleString()} hint='Reminders set in this server. Their contents are private.'/>
              </div>
            </section>

            {/* the server page's Home, each tile opens its tab */}
            <ServerHome guild={guild} onOpen={(id) => setTab(id as ServerTab)}/>
          </TabPanel>

          <TabPanel tabsId={tabsId} id='commands' tab={tab} opened={opened}>
            <GuildCommandsSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='music' tab={tab} opened={opened}>
            <MusicSection guild={guild}/>
            <MusicStatsSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='notsoai' tab={tab} opened={opened}>
            <ServerSettingsForm guild={guild} group='ai' onDirtyChange={setter('ai')}/>
            <AIKnowledgeSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='tags' tab={tab} opened={opened}>
            <GuildTagsSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='voices' tab={tab} opened={opened}>
            <ServerVoicesSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='fonts' tab={tab} opened={opened}>
            <SavedFontsPanel guildId={guild.id} editable={guild.editable.settings} readOnly={readOnlyMessage('settings')}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='reports' tab={tab} opened={opened}>
            <GuildReportsSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='rules' tab={tab} opened={opened}>
            <RulesSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='warnings' tab={tab} opened={opened}>
            {/* the list first, then its settings, like the server's own page */}
            <WarningsSection guild={guild}/>
            <ServerSettingsForm guild={guild} group='warnings' onDirtyChange={setter('warnings')}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='credits' tab={tab} opened={opened}>
            <ServerCreditsSection guild={guild}/>
            <ServerLimitsSection guild={guild}/>
          </TabPanel>
          <TabPanel tabsId={tabsId} id='settings' tab={tab} opened={opened}>
            <PrefixesSection guild={guild}/>
            <ServerSettingsForm guild={guild} group='general' onDirtyChange={setter('general')}/>
            <ServerSettingsForm guild={guild} group='moderation' onDirtyChange={setter('moderation')}/>
            <LoggersSection guild={guild}/>
            <ServerDataSection guild={guild}/>
          </TabPanel>
        </div>
      </LocalSearchParamsContext.Provider>

      {/* features (owners) set apart from blocking by a divider. The block slot turns into "Unblock", disabled for
          moderators rather than left out so it never moves around */}
      <AdminModalFooter {...navigation}>
        {(viewerIsOwner) ? (
          <>
            <button type='button' className='btn btn-secondary min-w-0 flex-1 px-2 sm:flex-none sm:px-3' onClick={() => setEditingFeatures(true)}>
              <SlidersHorizontal aria-hidden className='hidden size-4 shrink-0 sm:block'/>
              <span className='truncate sm:hidden'>Features</span>
              <span className='hidden sm:inline'>Edit features</span>
            </button>
            <span aria-hidden className='mx-0.5 h-6 w-px shrink-0 self-center bg-line-strong sm:mx-1'/>
          </>
        ) : null}
        <button
          type='button'
          className={cn('btn min-w-0 flex-1 px-2 sm:flex-none sm:px-3', (guild.blocked) ? 'btn-secondary' : 'btn-danger')}
          disabled={guild.blocked && !canUnblock}
          title={(guild.blocked && !canUnblock) ? UNBLOCK_OWNER_ONLY : (guild.blocked) ? undefined : BLOCK_DESCRIPTION}
          onClick={() => setBlocking(true)}
        >
          {(guild.blocked) ? <ShieldCheck aria-hidden className='hidden size-4 shrink-0 sm:block'/> : <Ban aria-hidden className='hidden size-4 shrink-0 sm:block'/>}
          <span className='truncate sm:hidden'>{(guild.blocked) ? 'Unblock' : 'Block'}</span>
          <span className='hidden sm:inline'>{(guild.blocked) ? 'Unblock server' : 'Block server'}</span>
        </button>
      </AdminModalFooter>

      {(blocking) ? <BlockServerDialog guild={guild} onClose={() => setBlocking(false)}/> : null}
      {(editingFeatures) ? <EditGuildFeaturesDialog guild={guild} onClose={() => setEditingFeatures(false)}/> : null}
    </div>
  );
}


// one tab's sections, mounted once the tab is first opened and only hidden after that
function TabPanel({ tabsId, id, tab, opened, className = 'space-y-4', children }: {
  tabsId: string,
  id: ServerTab,
  tab: ServerTab,
  opened: ReadonlySet<ServerTab>,
  className?: string,
  children: ReactNode,
}) {
  return (
    <div id={`${tabsId}-${id}-panel`} role='tabpanel' aria-labelledby={`${tabsId}-${id}`} hidden={tab !== id} className={className}>
      {(opened.has(id)) ? children : null}
    </div>
  );
}


export function BotChip({ bot }: {bot: AdminGuildSummary['bot']}) {
  if (!bot) {
    return <Chip title='NotSoBot isn’t in this server anymore (or never joined it). Its settings are kept.'>Bot not in server</Chip>;
  }
  return <Chip tone='success' title={`Shard ${bot.shard_id}`}>Bot in server</Chip>;
}


// blocking stops NotSoBot from responding in the server; like users, only bot owners can unblock
function BlockServerDialog({ guild, onClose }: {guild: AdminGuild, onClose: () => void}) {
  const titleId = useId();
  const reasonId = useId();
  const toast = useToast();
  const mutation = usePatchAdminGuildMutation(guild.id);
  const [ reason, setReason ] = useState('');
  const [ duration, setDuration ] = useState(0);
  // kept from when it opened: a save updates the server before the dialog closes, which would flip it to the opposite
  const [ { blocked, blocked_reason: blockedReason, blocked_until: blockedUntil } ] = useState(guild);
  const name = guild.name || guild.id;

  const submit = () => {
    const patch = (blocked) ? {blocked: false} : {
      blocked: true,
      blocked_reason: reason.trim() || null,
      blocked_until: blockedUntilFromSeconds(duration),
    };
    // `mutateAsync` like `BlockUserDialog`, so the toast outlives the server's modal (closed with Back mid-save). The
    // error shows below while it's still here
    mutation.mutateAsync(patch).then(() => {
      toast((blocked) ? `Unblocked ${name}` : `Blocked ${name}`);
      onClose();
    }, () => {});
  };

  return (
    <Modal labelledBy={titleId} onClose={() => !mutation.isPending && onClose()} className='max-w-lg'>
      <form
        className='p-5 sm:p-6'
        data-state={dialogFormState(mutation)}
        onSubmit={(event) => {
          event.preventDefault();
          if (!mutation.isPending) {
            submit();
          }
        }}
      >
        <h2 id={titleId} className='pr-10 text-lg font-semibold break-words text-white'>
          {(blocked) ? `Unblock ${name}?` : `Block ${name} from NotSoBot?`}
        </h2>
        <p className='mt-2 text-sm text-muted'>
          {(blocked) ? 'NotSoBot will respond in this server again.' : 'NotSoBot stops responding to everyone in this server. Its settings are kept, and only bot owners can undo it.'}
        </p>

        <div className='mt-3 rounded-md border border-line bg-deep p-3'>
          <div className='flex min-w-0 items-center gap-2'>
            <GuildIcon guild={guild} size={32} className='size-8 rounded-lg text-[10px]'/>
            <span className='min-w-0'>
              <span className={cn('block truncate text-sm font-medium', (guild.name) ? 'text-white' : 'text-subtle italic')}>{guild.name || 'Unnamed server'}</span>
              <span className='block truncate font-mono text-xs text-subtle'>{guild.id}</span>
            </span>
          </div>
          {(blocked && blockedReason) ? (
            <p className='mt-2 text-sm break-words text-muted'><span className='text-subtle'>Blocked for: </span>{blockedReason}</p>
          ) : null}
          {(blocked) ? <BlockedUntilLine until={blockedUntil} className='mt-1'/> : null}
        </div>

        {(!blocked) ? (
          <div className='mt-3 rounded-md border border-line p-3 text-sm'>
            <label htmlFor={reasonId} className='mb-1.5 block text-muted'>Block reason</label>
            <textarea
              id={reasonId}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={BLOCK_REASON_MAX}
              rows={2}
              disabled={mutation.isPending}
              className='input'
              autoFocus
            />
            <BlockDurationSelect value={duration} onChange={setDuration} disabled={mutation.isPending}/>
          </div>
        ) : null}

        {(mutation.isError) ? (
          <DialogError className='mt-4'>
            {errorMessage(mutation.error, (blocked) ? 'Couldn’t unblock the server.' : 'Couldn’t block the server.')}
          </DialogError>
        ) : null}

        <div className='mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
          <button type='button' className='btn btn-secondary' onClick={onClose} disabled={mutation.isPending}>Cancel</button>
          <button type='submit' className={cn('btn', (blocked) ? 'btn-primary' : 'btn-danger')} disabled={mutation.isPending}>
            {(mutation.isPending) ? <Spinner className={cn('size-4', (blocked) ? 'border-cta-ink/35 border-t-cta-ink' : 'border-white/40 border-t-white')}/> : null}
            {(blocked) ? 'Unblock' : 'Block'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
