import { ArrowLeft, DoorClosed, Eye, Film, Globe, ImageIcon, Layers, Lock, LogIn, Music, Plus, RotateCw, User } from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';

import { Chip } from '@/components/ui/Chip';
import { FiltersButton } from '@/components/ui/FiltersButton';
import { Modal } from '@/components/ui/Modal';
import { PremiumBadge } from '@/components/ui/PremiumBadge';
import { SearchInput } from '@/components/ui/SearchInput';
import { Segmented } from '@/components/ui/Segmented';
import { Spinner } from '@/components/ui/Spinner';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useI18n } from '@/i18n';
import { useActivityPrefs } from '@/lib/activityPrefs';
import { cn } from '@/lib/utils';

import type { EditorHost } from '../api';
import { ROOM_MAX_EDITORS, type EditingResult, type EditorRoom, type RoomMember } from '../room';
import { formatEffectId } from '../stack';
import type { EditorLobby } from '../types';
import { useCatalogue } from '../useCatalogue';
import { MemberAvatar, MemberFaces } from './LobbyPeople';
import { prefersReducedMotion } from './media';
import { canModerateRoom, CloseRoomDialog } from './RoomModeration';
import { PasswordInput } from './SaveTemplate';


// lobby changes (new ones, steps) come as the room's document events, one refetch per burst of them
const REFRESH_DELAY = 800;
// ...and at the latest this long after the first of them (someone dragging a slider is a change every moment, the
// refetch used to wait for them to stop)
const REFRESH_MAX_WAIT = 3000;
// a card shows up to this many step pills before "+N"
const SHOWN_STEPS = 3;

const ROOM_KINDS = ['all', 'image', 'video', 'audio'] as const;
type RoomKind = typeof ROOM_KINDS[number];
const ROOM_SORTS = ['active', 'newest', 'people'] as const;
type RoomSort = typeof ROOM_SORTS[number];
const ROOM_VISIBILITIES = ['all', 'public', 'password'] as const;
type RoomVisibility = typeof ROOM_VISIBILITIES[number];

// the list against the api: asked and not answered yet (what's shown is the last answer, or the launch's), answered,
// or the last ask failed (the room's events still keep it going)
type ListStatus = 'refreshing' | 'ready' | 'failed';

// One card's inline join state. Password prompts live in `UnlockLobbyDialog` so opening one never shifts the grid.
type CardState =
  | {status: 'idle'}
  | {status: 'joining'}
  | {status: 'refused', error: string};


// The Activity's group edits ("lobbies"), each up to `limit` editors: what's being edited (picture, file, steps, a
// locked one only its name) and who's in it, live from the room. Join one, or start a new one
export function LobbyList({ host, room, instanceId, initial, notice, onJoin, onNew, onSolo, onBack, headerAside }: {
  host: EditorHost,
  room: EditorRoom,
  instanceId: string,
  initial: Array<EditorLobby>,
  // why they're back here (lost their spot)
  notice?: string | null,
  onJoin: (documentId: string, password?: string) => Promise<EditingResult>,
  onNew: () => void,
  // an edit of their own, no room (Start a room always makes one)
  onSolo?: () => void,
  onBack?: {label: string, run: () => void},
  headerAside?: ReactNode,
}) {
  const { t, plural } = useI18n();
  const { catalogue } = useCatalogue(host);
  const effectNames = useMemo(() => new Map((catalogue?.effects ?? []).map((effect) => [effect.id, effect.name])), [catalogue]);
  const [ lobbies, setLobbies ] = useState(initial);
  const [ members, setMembers ] = useState<Array<RoomMember>>(() => room.members);
  const [ query, setQuery ] = useState('');
  const [ kind, setKind ] = useState<RoomKind>('all');
  const [ openOnly, setOpenOnly ] = useState(false);
  const [ mineOnly, setMineOnly ] = useState(false);
  const [ sort, setSort ] = useState<RoomSort>('active');
  const [ visibility, setVisibility ] = useState<RoomVisibility>('all');
  // hidden until asked for, like the site's other lists
  const [ filtersOpen, setFiltersOpen ] = useState(false);
  const filtersId = useId();
  // set by the room's `ready`, re-rendered with it
  const [ , setModerator ] = useState(room.moderator);
  const [ status, setStatus ] = useState<ListStatus>('refreshing');
  const [ refreshNonce, setRefreshNonce ] = useState(0);
  // the one room being joined, every other Join and New room wait for its answer (each card had its own, a second
  // card's Join went out beside the first)
  const [ joining, setJoining ] = useState<string | null>(null);
  const joiningRef = useRef(false);
  // password dialog for a locked room (held outside the card so opening it never moves neighboring cards)
  const [ unlocking, setUnlocking ] = useState<{lobby: EditorLobby, name: string, error: string | null} | null>(null);
  // "Close or delete this room?" for the room as it was when asked. Here and not in its card: the card goes when a
  // filter stops matching it, the dialog went with it
  const [ closing, setClosing ] = useState<{documentId: string, name: string} | null>(null);
  // the cards in use (a password modal open, a join on its way): they stay listed whatever the filters say
  const [ engaged, setEngaged ] = useState<ReadonlySet<string>>(() => new Set());
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const prefs = useActivityPrefs();
  const osReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const reducedMotion = prefs.lessMotion || osReducedMotion || prefersReducedMotion();

  const join = useCallback(async (documentId: string, password?: string): Promise<EditingResult | null> => {
    if (joiningRef.current) {
      return null;
    }
    joiningRef.current = true;
    setJoining(documentId);
    try {
      return await onJoin(documentId, password);
    } finally {
      joiningRef.current = false;
      if (aliveRef.current) {
        setJoining(null);
      }
    }
  }, [onJoin]);

  const setCardEngaged = useCallback((documentId: string, inUse: boolean) => {
    setEngaged((current) => {
      if (current.has(documentId) === inUse) {
        return current;
      }
      const next = new Set(current);
      if (inUse) {
        next.add(documentId);
      } else {
        next.delete(documentId);
      }
      return next;
    });
  }, []);

  // keep an unlocking room in `engaged` while its modal is open
  const unlockingId = unlocking?.lobby.id ?? null;
  useEffect(() => {
    if (!unlockingId) {
      return;
    }
    setCardEngaged(unlockingId, true);
    return () => setCardEngaged(unlockingId, false);
  }, [unlockingId, setCardEngaged]);

  useEffect(() => {
    let alive = true;
    let timer: number | null = null;
    // when the burst the timer is waiting out began
    let waitingSince: number | null = null;
    // the newest ask: an older one's answer that comes after it (or after the room said something newer) is dropped
    let sequence = 0;
    const fetchNow = () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
      waitingSince = null;
      sequence += 1;
      const sent = sequence;
      setStatus('refreshing');
      host.api.activity(instanceId).then((context) => {
        if (alive && sent === sequence) {
          setLobbies(context.lobbies);
          setStatus('ready');
        }
      }).catch(() => {
        if (alive && sent === sequence) {
          setStatus('failed');
        }
      });
    };
    const refresh = () => {
      const now = Date.now();
      waitingSince ??= now;
      if (timer !== null) {
        window.clearTimeout(timer);
      }
      timer = window.setTimeout(() => {
        timer = null;
        fetchNow();
      }, Math.max(0, Math.min(REFRESH_DELAY, waitingSince + REFRESH_MAX_WAIT - now)));
    };
    // the list as of now, asked for right away: `initial` is the launch's, by the time they're back here from an edit
    // it's missing their own room and has ones long closed
    fetchNow();
    setMembers(room.members);
    const unsubscribe = room.subscribe((event) => {
      switch (event.t) {
        case 'ready':
          // the room's own list, newer than an ask still on its way
          sequence += 1;
          setLobbies(event.lobbies);
          setStatus('ready');
          setMembers(event.members);
          setModerator(Boolean(event.moderator));
          break;
        case 'lobby_closed':
        case 'lobby_deleted':
          // an ask sent before it closed would bring it back: dropped, and asked again
          sequence += 1;
          setLobbies((current) => current.filter((lobby) => lobby.id !== event.document_id));
          refresh();
          break;
        case 'lobby_updated':
          // a locked one's file name, steps and picture aren't sent any more (but to its creator and whoever's in it), they
          // go now and the refetch has what's shown now
          setLobbies((current) => current.map((lobby) => {
            if (lobby.id !== event.document_id) {
              return lobby;
            }
            const hide = event.locked && lobby.user_id !== room.you && !lobby.editors.some((editor) => editor.user_id === room.you);
            return {...lobby, name: event.name, locked: event.locked, watch_only: Boolean(event.watch_only), ...((hide) ? {filename: null, steps: [], preview: null} : {})};
          }));
          refresh();
          break;
        case 'members':
          setMembers(event.members);
          break;
        case 'document':
        // (a lobby they aren't in: the api only says it changed)
        case 'lobby_edited':
          refresh();
          break;
        default:
          break;
      }
    });
    return () => {
      alive = false;
      unsubscribe();
      if (timer !== null) {
        window.clearTimeout(timer);
      }
    };
  }, [host, instanceId, room, refreshNonce]);

  // what's left after the search and filters, newest first unless sorted by people
  const editorsOf = (lobby: EditorLobby) => members.filter((member) => member.editing === lobby.id);
  const search = query.trim().toLowerCase();
  const shown = lobbies.filter((lobby) => {
    if (engaged.has(lobby.id)) {
      return true;
    }
    if ((visibility === 'public' && lobby.locked) || (visibility === 'password' && !lobby.locked)) {
      return false;
    }
    if (kind !== 'all' && lobby.kind !== kind) {
      return false;
    }
    if (openOnly && editorsOf(lobby).length >= lobby.limit) {
      return false;
    }
    if (mineOnly && lobby.creator?.user_id !== room.you) {
      return false;
    }
    if (!search) {
      return true;
    }
    // its name, file, creator and whoever's in it (a locked room's steps aren't sent, so they can't match)
    const haystack = [
      lobby.name, lobby.filename, lobby.creator?.username,
      ...editorsOf(lobby).map((member) => member.username),
      ...lobby.steps.map((id) => effectNames.get(id) ?? id),
    ];
    return haystack.some((value) => value && value.toLowerCase().includes(search));
  });
  if (sort === 'active') {
    const rank = (lobby: EditorLobby) => {
      const count = editorsOf(lobby).length;
      if (count > 0 && count < lobby.limit) return 0;
      if (count === 0) return 1;
      return 2;
    };
    shown.sort((a, b) => rank(a) - rank(b) || editorsOf(b).length - editorsOf(a).length || b.created - a.created);
  } else if (sort === 'people') {
    shown.sort((a, b) => editorsOf(b).length - editorsOf(a).length || b.created - a.created);
  }
  const publicRooms = shown.filter((lobby) => !lobby.locked);
  const lockedRooms = shown.filter((lobby) => lobby.locked);
  const showSections = publicRooms.length > 0 && lockedRooms.length > 0;
  const sections: Array<{key: 'public' | 'locked', title: string, hint: string, items: Array<EditorLobby>}> = [
    {key: 'public', title: t('editor.session.public_rooms'), hint: t('editor.session.public_rooms_hint'), items: publicRooms},
    {key: 'locked', title: t('editor.session.password_rooms'), hint: t('editor.session.password_rooms_hint'), items: lockedRooms},
  ];

  // filters off their default, shown on the Filters button while its panel is closed
  const activeFilters = [visibility !== 'all', kind !== 'all', openOnly, mineOnly, sort !== 'active'].filter(Boolean).length;
  const filtering = Boolean(search) || activeFilters > 0;
  const clearFilters = () => {
    setQuery('');
    setVisibility('all');
    setKind('all');
    setOpenOnly(false);
    setMineOnly(false);
    setSort('active');
  };

  // total live editors currently inside the listed lobbies
  const activeEditors = useMemo(() => {
    const lobbyIds = new Set(lobbies.map((lobby) => lobby.id));
    return members.filter((member) => member.editing && lobbyIds.has(member.editing)).length;
  }, [lobbies, members]);

  const activeFilterTags: Array<{key: string, label: string, clear: () => void}> = [];
  if (visibility !== 'all') {
    activeFilterTags.push({key: 'visibility', label: t(`editor.session.visibility_${visibility}`), clear: () => setVisibility('all')});
  }
  if (kind !== 'all') {
    activeFilterTags.push({key: 'kind', label: t(`editor.session.kind_${kind}`), clear: () => setKind('all')});
  }
  if (openOnly) {
    activeFilterTags.push({key: 'open', label: t('editor.session.filter_open'), clear: () => setOpenOnly(false)});
  }
  if (mineOnly) {
    activeFilterTags.push({key: 'mine', label: t('editor.session.filter_mine'), clear: () => setMineOnly(false)});
  }
  if (sort !== 'active') {
    activeFilterTags.push({key: 'sort', label: t(`editor.session.sort_${sort}`), clear: () => setSort('active')});
  }

  return (
    <div
      data-state={status}
      data-joining={joining ?? 'none'}
      className='mx-auto flex min-h-[var(--editor-height,100dvh)] w-full max-w-6xl flex-col gap-4 px-4 pt-3 pb-[calc(1.5rem+var(--saib,0px))] sm:gap-5 sm:px-6 sm:pt-4 sm:pb-8'
    >
      {(onBack || headerAside) ? (
        <div className='flex items-center justify-between gap-2'>
          {(onBack) ? (
            <button type='button' onClick={onBack.run} disabled={joining !== null} className='-ml-2 inline-flex min-h-10 w-fit items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-muted hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-40'>
              <ArrowLeft aria-hidden className='size-4'/>{onBack.label}
            </button>
          ) : <span/>}
          {headerAside}
        </div>
      ) : null}

      <header className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center gap-2.5'>
            <h1 className='font-display text-2xl font-bold tracking-tight text-white sm:text-3xl'>{t('editor.session.lobbies_title')}</h1>
            {(lobbies.length > 0) ? (
              (activeEditors > 0) ? (
                <span className='inline-flex items-center gap-1.5 rounded-full border border-success/35 bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success-text tabular-nums'>
                  <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/>
                  {plural('editor.session.live_count', activeEditors)}
                </span>
              ) : (
                <span className='inline-flex items-center rounded-full border border-line-strong bg-surface px-2.5 py-0.5 text-xs font-medium text-muted tabular-nums'>
                  {plural('editor.session.rooms_count', lobbies.length)}
                </span>
              )
            ) : null}
          </div>
          <p className='mt-1 max-w-prose text-sm text-muted'>{t('editor.session.lobbies_description', {limit: ROOM_MAX_EDITORS})}</p>
        </div>
        <div className='flex shrink-0 items-center gap-2'>
          {(onSolo) ? (
            <button type='button' onClick={onSolo} disabled={joining !== null} className='btn btn-secondary min-h-10 flex-1 whitespace-nowrap sm:flex-initial'>
              <User aria-hidden className='size-4'/>{t('editor.session.edit_solo')}
            </button>
          ) : null}
          <button type='button' onClick={onNew} disabled={joining !== null} className='btn btn-primary min-h-10 flex-1 whitespace-nowrap sm:flex-initial'>
            <Plus aria-hidden className='size-4'/>{t('editor.session.new_lobby')}
          </button>
        </div>
      </header>

      {(notice) ? (
        <p role='status' className='rounded-xl border border-warning/40 bg-warning/10 px-4 py-2.5 text-sm text-warning-text'>
          {notice}
        </p>
      ) : null}

      {(status === 'failed') ? (
        <div role='alert' className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger-text'>
          <span>{t('editor.session.load_error')}</span>
          <button type='button' className='btn btn-secondary btn-sm shrink-0' onClick={() => setRefreshNonce((value) => value + 1)}>
            <RotateCw aria-hidden className='size-3.5'/>{t('common.retry')}
          </button>
        </div>
      ) : null}

      {(status === 'refreshing' && lobbies.length === 0) ? (
        <ul aria-hidden className='grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3'>
          {[0, 1, 2].map((index) => (
            <li key={index} className='flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface'>
              <div className='aspect-[16/10] w-full animate-pulse border-b border-board-edge bg-board-well'/>
              <div className='flex flex-col gap-2.5 p-3.5'>
                <div className='h-4 w-3/5 animate-pulse rounded bg-surface-3'/>
                <div className='h-3 w-2/5 animate-pulse rounded bg-surface-2'/>
                <div className='mt-1 flex gap-1.5'>
                  <span className='h-5 w-14 animate-pulse rounded bg-deep'/>
                  <span className='h-5 w-16 animate-pulse rounded bg-deep'/>
                </div>
              </div>
              <div className='mt-auto flex items-center justify-between border-t border-surface-2 px-3.5 py-2.5'>
                <span className='h-6 w-20 animate-pulse rounded-full bg-surface-2'/>
                <span className='h-8 w-16 animate-pulse rounded-lg bg-surface-3'/>
              </div>
            </li>
          ))}
        </ul>
      ) : (lobbies.length > 0) ? (
        <>
          <div>
            <div className='flex items-center gap-2'>
              <SearchInput className='min-w-0 flex-1' value={query} onValueChange={setQuery} placeholder={t('editor.session.search')} aria-label={t('editor.session.search')}/>
              <FiltersButton open={filtersOpen} onToggle={() => setFiltersOpen((value) => !value)} active={activeFilters} controls={filtersId}/>
            </div>

            {(!filtersOpen && activeFilterTags.length > 0) ? (
              <div className='mt-2 flex flex-wrap items-center gap-1.5'>
                {activeFilterTags.map((tag) => (
                  <Chip key={tag.key} tone='brand'>{tag.label}</Chip>
                ))}
                <button
                  type='button'
                  onClick={clearFilters}
                  className='ml-1 text-xs font-semibold text-brand-text hover:text-white cursor-pointer'
                >
                  {t('editor.session.clear_all')}
                </button>
              </div>
            ) : null}

            <div id={filtersId} hidden={!filtersOpen} className='mt-2.5 rounded-xl border border-line-strong bg-surface p-3.5 sm:p-4'>
              <div className='flex flex-wrap items-end gap-x-4 gap-y-3'>
                <div className='flex flex-col gap-1.5'>
                  <span className='text-xs font-medium text-muted'>{t('editor.session.filter_visibility')}</span>
                  <Segmented
                    label={t('editor.session.filter_visibility')}
                    value={visibility}
                    options={ROOM_VISIBILITIES.map((value) => ({value, label: t(`editor.session.visibility_${value}`)}))}
                    onChange={(value) => setVisibility(value as RoomVisibility)}
                  />
                </div>
                <div className='flex flex-col gap-1.5'>
                  <span className='text-xs font-medium text-muted'>{t('editor.session.filter_kind')}</span>
                  <Segmented
                    label={t('editor.session.filter_kind')}
                    value={kind}
                    options={ROOM_KINDS.map((value) => ({value, label: t(`editor.session.kind_${value}`)}))}
                    onChange={(value) => setKind(value as RoomKind)}
                  />
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  <FilterToggle pressed={openOnly} onChange={setOpenOnly} label={t('editor.session.filter_open')}/>
                  <FilterToggle pressed={mineOnly} onChange={setMineOnly} label={t('editor.session.filter_mine')}/>
                </div>
                <div className='flex flex-col gap-1.5'>
                  <span className='text-xs font-medium text-muted'>{t('editor.session.sort')}</span>
                  <Segmented
                    label={t('editor.session.sort')}
                    value={sort}
                    options={ROOM_SORTS.map((value) => ({value, label: t(`editor.session.sort_${value}`)}))}
                    onChange={(value) => setSort(value as RoomSort)}
                  />
                </div>
                {(activeFilters > 0) ? (
                  <button
                    type='button'
                    onClick={clearFilters}
                    className='btn btn-ghost btn-sm ml-auto'
                  >
                    {t('editor.session.clear_all')}
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {(shown.length > 0) ? (
            <div className='flex flex-col gap-6'>
              {sections.map((section) => (section.items.length) ? (
                <section key={section.key} aria-labelledby={(showSections) ? `rooms-${section.key}` : undefined} className='flex flex-col gap-3'>
                  {(showSections) ? (
                    <div className='flex items-center gap-2'>
                      {(section.key === 'locked') ? <Lock aria-hidden className='size-3.5 text-subtle'/> : <Globe aria-hidden className='size-3.5 text-subtle'/>}
                      <h2 id={`rooms-${section.key}`} className='font-sans text-sm font-semibold text-white'>{section.title}</h2>
                      <span className='rounded-full border border-line-strong bg-surface px-2 py-0.5 font-mono text-xs text-muted tabular-nums'>{section.items.length}</span>
                      <span className='hidden text-xs text-subtle sm:inline'>· {section.hint}</span>
                    </div>
                  ) : null}
                  <ul className='grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3'>
                    {section.items.map((lobby) => (
                      <li key={lobby.id}>
                        <LobbyCard
                          lobby={lobby}
                          // live from the room, the lobby's own list is as of its last fetch
                          editors={editorsOf(lobby)}
                          room={room}
                          effectNames={effectNames}
                          reducedMotion={reducedMotion}
                          joining={joining}
                          onJoin={join}
                          onAskPassword={(name, initialError) => setUnlocking({lobby, name, error: initialError ?? null})}
                          onEngaged={setCardEngaged}
                          onClose={(name) => setClosing({documentId: lobby.id, name})}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null)}
            </div>
          ) : (
            <div className='flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-surface/60 px-6 py-10 text-center'>
              <p className='text-sm text-muted'>{t('editor.session.no_match')}</p>
              {(filtering) ? (
                <button
                  type='button'
                  className='btn btn-secondary btn-sm'
                  onClick={clearFilters}
                >
                  {t('editor.session.clear_filters')}
                </button>
              ) : null}
            </div>
          )}
        </>
      ) : (status === 'ready') ? (
        <div className='flex flex-col items-center gap-3 rounded-2xl border border-line-strong bg-surface px-6 py-12 text-center'>
          <div className='flex size-12 items-center justify-center rounded-2xl border border-board-edge bg-board-well shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)]'>
            <Layers aria-hidden className='size-5 text-brand-text'/>
          </div>
          <div className='flex flex-col gap-1'>
            <h2 className='font-display text-lg font-semibold text-white'>{t('editor.session.no_lobbies_title')}</h2>
            <p className='max-w-md text-sm text-muted'>{t('editor.session.no_lobbies_description', {limit: ROOM_MAX_EDITORS})}</p>
          </div>
          <button type='button' onClick={onNew} disabled={joining !== null} className='btn btn-secondary btn-sm mt-1'>
            <Plus aria-hidden className='size-4'/>{t('editor.session.new_lobby')}
          </button>
        </div>
      ) : null}

      {(unlocking) ? (
        <UnlockLobbyDialog
          lobby={unlocking.lobby}
          name={unlocking.name}
          initialError={unlocking.error}
          busy={joining !== null}
          onSubmit={(password) => join(unlocking.lobby.id, password)}
          onClose={() => {
            if (joining === null) {
              setUnlocking(null);
            }
          }}
        />
      ) : null}
      {(closing) ? <CloseRoomDialog room={room} documentId={closing.documentId} name={closing.name} onClose={() => setClosing(null)}/> : null}
    </div>
  );
}


function FilterToggle({ pressed, onChange, label }: {pressed: boolean, onChange: (value: boolean) => void, label: string}) {
  return (
    <button
      type='button'
      aria-pressed={pressed}
      onClick={() => onChange(!pressed)}
      className={cn(
        'min-h-9 cursor-pointer rounded-lg border px-3 text-xs font-semibold transition-colors',
        (pressed) ? 'border-brand/75 bg-brand/15 text-brand-text' : 'border-line-strong bg-deep text-muted hover:text-fg',
      )}
    >
      {label}
    </button>
  );
}


function UnlockLobbyDialog({ lobby, name, initialError, busy, onSubmit, onClose }: {
  lobby: EditorLobby,
  name: string,
  initialError: string | null,
  busy: boolean,
  onSubmit: (password: string) => Promise<EditingResult | null>,
  onClose: () => void,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const passwordId = useId();
  const [ password, setPassword ] = useState('');
  const [ pending, setPending ] = useState(false);
  const [ error, setError ] = useState<string | null>(initialError);
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const submit = async () => {
    if (!password || pending || busy) {
      return;
    }
    setPending(true);
    setError(null);
    let answer: EditingResult | null;
    try {
      answer = await onSubmit(password);
    } catch {
      answer = {result: 'gone'};
    }
    if (!aliveRef.current) {
      return;
    }
    setPending(false);
    if (!answer) {
      return;
    }
    switch (answer.result) {
      case 'ok':
        onClose();
        break;
      case 'wrong':
      case 'locked':
        setError(answer.message || t('editor.session.wrong_password'));
        break;
      case 'full':
        setError(t('editor.session.full', {limit: lobby.limit}));
        break;
      case 'kicked':
        setError(t('editor.session.kicked_join'));
        break;
      case 'gone':
        setError(answer.message || t('editor.session.failed'));
        break;
      default: {
        const unknown: never = answer.result;
        return unknown;
      }
    }
  };

  return (
    <Modal anchor='top' labelledBy={titleId} onClose={() => !pending && onClose()} className='max-w-md'>
      <form
        data-state={(pending) ? 'pending' : (error) ? 'error' : 'idle'}
        className='flex flex-col gap-4 p-5 sm:p-6'
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <div className='flex items-start gap-3 pr-8'>
          <span className='flex size-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-surface text-brand-text'>
            <Lock aria-hidden className='size-4'/>
          </span>
          <div className='min-w-0'>
            <h2 id={titleId} className='text-base font-semibold break-words text-white'>{t('editor.session.unlock_title', {name})}</h2>
            {(lobby.creator) ? (
              <p className='mt-0.5 truncate text-xs text-muted'>{t('editor.session.by', {name: lobby.creator.username})}</p>
            ) : null}
          </div>
        </div>
        <div>
          <label htmlFor={passwordId} className='mb-1.5 block text-sm font-medium text-fg'>{t('editor.session.lobby_password')}</label>
          <PasswordInput id={passwordId} value={password} onChange={setPassword} autoComplete='current-password' autoFocus/>
          <p role='alert' className='mt-1.5 min-h-5 text-xs text-danger-text'>{error ?? '\u00a0'}</p>
        </div>
        <div className='flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
          <button type='button' className='btn btn-secondary' onClick={onClose} disabled={pending}>{t('common.cancel')}</button>
          <button type='submit' className='btn btn-primary' disabled={!password || pending || busy}>
            {(pending) ? <Spinner className='size-4 border-cta-ink/35 border-t-cta-ink'/> : <LogIn aria-hidden className='size-4'/>}
            {t('editor.session.join_short')}
          </button>
        </div>
      </form>
    </Modal>
  );
}


const AUDIO_BARS = [32, 58, 84, 46, 72, 92, 54, 68, 40] as const;

function LobbyPreview({ lobby, reducedMotion }: {lobby: EditorLobby, reducedMotion: boolean}) {
  const { t } = useI18n();
  const preview = lobby.preview;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (reducedMotion) {
      video.pause();
    } else {
      void video.play().catch(() => undefined);
    }
  }, [reducedMotion, preview?.url]);

  const stageBadges = (!lobby.locked && (lobby.kind === 'video' || lobby.kind === 'audio' || lobby.watch_only)) ? (
    <>
      {(lobby.kind === 'video' || lobby.kind === 'audio') ? (
        <span className='pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 rounded-md border border-line-strong/80 bg-deep/85 px-2 py-0.5 text-xs font-medium text-fg backdrop-blur-xs'>
          {(lobby.kind === 'video') ? <Film aria-hidden className='size-3 text-muted'/> : <Music aria-hidden className='size-3 text-muted'/>}
          {t(lobby.kind === 'video' ? 'editor.session.room_kind_video' : 'editor.session.room_kind_audio')}
        </span>
      ) : null}
      {(lobby.watch_only) ? (
        <span className='pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-md border border-line-strong/80 bg-deep/85 px-2 py-0.5 text-xs font-medium text-fg backdrop-blur-xs'>
          <Eye aria-hidden className='size-3 text-brand-text'/>
          {t('editor.room.watch_only')}
        </span>
      ) : null}
    </>
  ) : null;

  return (
    <div className='relative aspect-[16/10] w-full overflow-hidden border-b border-board-edge bg-board-well shadow-[inset_0_2px_6px_rgb(0_0_0_/_0.6)]'>
      {(lobby.locked && !preview) ? (
        <div className='flex size-full flex-col items-center justify-center gap-2 px-4 text-center'>
          <span className='flex size-12 items-center justify-center rounded-2xl border border-line-strong bg-surface'>
            <Lock aria-hidden className='size-5 text-brand-text'/>
          </span>
          <span className='text-xs font-medium text-subtle'>{t('editor.session.locked')}</span>
        </div>
      ) : (lobby.kind === 'audio' && (!preview || preview.mimetype.startsWith('audio/'))) ? (
        <div className='flex size-full flex-col items-center justify-center gap-2.5 px-4'>
          <div className='flex items-center gap-2.5'>
            <span aria-hidden className='flex h-8 items-end gap-1'>
              {AUDIO_BARS.slice(0, 4).map((height, index) => (
                <span key={index} className='w-1 rounded-full bg-surface-3' style={{height: `${height}%`}}/>
              ))}
            </span>
            <span className='flex size-12 items-center justify-center rounded-2xl border border-line-strong bg-surface'>
              <Music aria-hidden className='size-5 text-brand-text'/>
            </span>
            <span aria-hidden className='flex h-8 items-end gap-1'>
              {AUDIO_BARS.slice(4).map((height, index) => (
                <span key={index} className={cn('w-1 rounded-full', index % 2 === 0 ? 'bg-brand/45' : 'bg-surface-3')} style={{height: `${height}%`}}/>
              ))}
            </span>
          </div>
          {(lobby.filename) ? (
            <span className='max-w-full truncate font-mono text-xs text-subtle'>{lobby.filename}</span>
          ) : null}
        </div>
      ) : (!preview) ? (
        <div className='flex size-full items-center justify-center text-subtle'>
          <ImageIcon aria-hidden className='size-7'/>
        </div>
      ) : (preview.mimetype.startsWith('video/')) ? (
        // up to 25 cards at once: they don't all play for someone who asked for less motion
        <video
          ref={videoRef}
          src={preview.url}
          muted
          autoPlay={!reducedMotion}
          loop
          playsInline
          preload='metadata'
          className='size-full object-contain'
        />
      ) : (
        <img src={preview.url} alt='' loading='lazy' className='size-full object-contain'/>
      )}
      {stageBadges}
    </div>
  );
}


function LobbyCard({ lobby, editors, room, effectNames, reducedMotion, joining, onJoin, onAskPassword, onEngaged, onClose }: {
  lobby: EditorLobby,
  editors: Array<RoomMember>,
  room: EditorRoom,
  effectNames: Map<string, string>,
  reducedMotion: boolean,
  // the room being joined from this list (this one or another), nothing else joins meanwhile
  joining: string | null,
  // null: another join was on its way, this one wasn't sent
  onJoin: (documentId: string, password?: string) => Promise<EditingResult | null>,
  onAskPassword: (name: string, initialError?: string) => void,
  // its join is on its way: the list keeps it whatever the filters say
  onEngaged: (documentId: string, inUse: boolean) => void,
  // "Close or delete this room?", the list's dialog. `name`: what the card calls it now
  onClose: (name: string) => void,
}) {
  const { t } = useI18n();
  const [ state, setState ] = useState<CardState>({status: 'idle'});
  const you = room.you;
  const isOwner = Boolean(you && lobby.user_id === you);
  const moderates = canModerateRoom(room, lobby.user_id);
  const aliveRef = useRef(true);
  useEffect(() => {
    // (set here too: strict mode runs the cleanup once right after the first mount, and it stayed false from then on.
    // In development a refused join span for good)
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const inUse = state.status === 'joining';
  useEffect(() => {
    if (!inUse) {
      return;
    }
    onEngaged(lobby.id, true);
    return () => onEngaged(lobby.id, false);
  }, [inUse, lobby.id, onEngaged]);

  const full = editors.length >= lobby.limit;
  const needsPassword = lobby.locked && !isOwner;
  const watchMode = Boolean(lobby.watch_only && !isOwner);
  const steps = lobby.steps.map((id) => effectNames.get(id) ?? formatEffectId(id));
  const shownSteps = steps.slice(0, SHOWN_STEPS);
  const extraSteps = Math.max(0, steps.length - shownSteps.length);
  const name = lobby.name || lobby.filename || t('editor.session.untitled');
  const pending = state.status === 'joining';
  const busy = joining !== null;
  const error = (state.status === 'refused') ? state.error : null;

  const join = async () => {
    const before = state;
    setState({status: 'joining'});
    let answer: EditingResult | null;
    try {
      answer = await onJoin(lobby.id);
    } catch {
      answer = {result: 'gone'};
    }
    if (!aliveRef.current) {
      return;
    }
    if (!answer) {
      setState(before);
      return;
    }
    const { result, message } = answer;
    switch (result) {
      case 'ok':
        // joined: the host opens it, this card goes with the list
        setState({status: 'idle'});
        break;
      case 'full':
        setState({status: 'refused', error: t('editor.session.full', {limit: lobby.limit})});
        break;
      case 'locked':
        setState({status: 'idle'});
        onAskPassword(name);
        break;
      case 'wrong':
        setState({status: 'idle'});
        onAskPassword(name, message || t('editor.session.wrong_password'));
        break;
      case 'kicked':
        setState({status: 'refused', error: t('editor.session.kicked_join')});
        break;
      case 'gone':
        setState({status: 'refused', error: message || t('editor.session.failed')});
        break;
      default: {
        const unknown: never = result;
        return unknown;
      }
    }
  };

  const buttonLabel = (full) ? t('editor.session.full_short') : (watchMode) ? t('editor.session.watch_short') : t('editor.session.join_short');

  return (
    <div
      data-state={state.status}
      data-lobby-id={lobby.id}
      className='flex h-full flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface transition-colors hover:border-subtle/60'
    >
      <LobbyPreview lobby={lobby} reducedMotion={reducedMotion}/>
      <div className='flex flex-1 flex-col gap-2.5 p-3.5'>
        <div className='flex items-start justify-between gap-2'>
          <div className='min-w-0 flex-1'>
            <h3 className='flex items-center gap-1.5 text-sm font-semibold text-white'>
              {(lobby.locked) ? <Lock aria-label={t('editor.session.locked')} className='size-3.5 shrink-0 text-brand-text'/> : null}
              <span className='truncate'>{name}</span>
            </h3>
            {(lobby.creator) ? (
              <p className='mt-1 flex min-w-0 items-center gap-1.5 text-xs text-muted'>
                <MemberAvatar member={lobby.creator} className='size-4 shrink-0'/>
                <span className='truncate'>
                  {t('editor.session.by', {name: lobby.creator.username})}
                  {(lobby.name && lobby.filename && !needsPassword) ? ` · ${lobby.filename}` : null}
                </span>
                <PremiumBadge tier={lobby.creator.premium_tier} variant='mark'/>
              </p>
            ) : null}
          </div>
          <div className='flex shrink-0 items-center gap-1'>
            {(isOwner) ? <Chip tone='brand' className='shrink-0'>{t('editor.session.yours')}</Chip> : null}
            {(moderates) ? (
              <button
                type='button'
                onClick={() => onClose(name)}
                aria-label={t('editor.room.close_or_delete')}
                title={t('editor.room.close_or_delete')}
                className='flex size-8 cursor-pointer items-center justify-center rounded-lg text-subtle transition-colors hover:bg-danger/15 hover:text-danger-text'
              >
                <DoorClosed aria-hidden className='size-4'/>
              </button>
            ) : null}
          </div>
        </div>

        <div className='flex min-h-[1.625rem] items-center gap-1 overflow-hidden'>
          {(needsPassword) ? (
            <span className='truncate text-xs text-subtle'>{t('editor.session.locked_steps')}</span>
          ) : (shownSteps.length > 0) ? (
            <>
              {shownSteps.map((stepName, index) => (
                <span key={`${stepName}-${index}`} className='max-w-[7.5rem] truncate rounded border border-line-strong/70 bg-deep px-1.5 py-0.5 text-xs text-fg'>
                  {stepName}
                </span>
              ))}
              {(extraSteps > 0) ? (
                <span className='shrink-0 font-mono text-xs text-subtle tabular-nums'>+{extraSteps}</span>
              ) : null}
            </>
          ) : (
            <span className='text-xs text-subtle'>{t('editor.session.no_steps')}</span>
          )}
        </div>
      </div>

      <div className='mt-auto flex items-center justify-between gap-2 border-t border-surface-2 px-3.5 py-2.5'>
        <div className='flex min-w-0 items-center gap-2'>
          {(editors.length > 0) ? (
            <>
              <MemberFaces members={editors} size='size-6' ring='border-surface'/>
              <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap tabular-nums', (full) ? 'text-warning-text' : 'text-success-text')}>
                {(!full) ? <span aria-hidden className='size-1.5 shrink-0 rounded-full bg-success'/> : null}
                <span aria-hidden>{editors.length}/{lobby.limit}</span>
                <span className='sr-only'>{t('editor.session.editing_count', {count: editors.length, limit: lobby.limit})}</span>
              </span>
            </>
          ) : (
            <span className='truncate text-xs text-subtle tabular-nums'>{t('editor.session.editing_count', {count: 0, limit: lobby.limit})}</span>
          )}
        </div>
        <div className='flex shrink-0 items-center gap-1.5'>
          <button
            type='button'
            className='btn btn-secondary btn-sm min-h-9 min-w-[4.75rem] whitespace-nowrap'
            disabled={busy || full}
            onClick={() => (needsPassword) ? onAskPassword(name) : void join()}
          >
            {(pending) ? <Spinner className='size-3.5'/>
              : (needsPassword) ? <Lock aria-hidden className='size-3.5 text-brand-text'/>
              : (watchMode) ? <Eye aria-hidden className='size-3.5'/>
              : <LogIn aria-hidden className='size-3.5'/>}
            {buttonLabel}
          </button>
        </div>
      </div>

      {(error) ? (
        <p role='alert' className='border-t border-danger/30 bg-danger/10 px-3.5 py-2 text-xs text-danger-text'>
          {error}
        </p>
      ) : null}
    </div>
  );
}
