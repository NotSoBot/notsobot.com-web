import {
  Dices,
  Flame,
  Layers,
  ListMusic,
  Lock,
  Music,
  Pause,
  Pencil,
  Play,
  Plus,
  Repeat,
  Search,
  Square,
  Trash2,
  Unlock,
  Upload,
  Volume2,
  Wand2,
  Waves,
  Zap,
} from 'lucide-react';
import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';

import { subscribeActivityMusicEvent } from '@/activity-games/voiceMusic';
import { Modal, openModalCount } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useI18n } from '@/i18n';
import { useActivityPrefs } from '@/lib/activityPrefs';
import type {
  AudioAsset,
  AudioAssetKind,
  AudioAssetOverlap,
  AudioAssetRef,
  AudioAssetSource,
  AudioScene,
  DiscordSoundboardSound,
  GenerateAudioAssetBody,
  GuildTabletop,
  PatchAudioAssetBody,
  UserGuild,
} from '@/lib/api/types';
import {
  errorMessage,
  useActivateTabletopSceneMutation,
  useControlTabletopAmbienceMutation,
  useControlTabletopMusicMutation,
  useCreateAudioAssetMutation,
  useCreateAudioSceneMutation,
  useDeleteAudioAssetMutation,
  useDeleteAudioSceneMutation,
  useGenerateAudioAssetMutation,
  useGuildTabletopQuery,
  useJoinGuildMusicMutation,
  usePatchAudioAssetMutation,
  useSetGuildMusicModeMutation,
  useTriggerTabletopSfxMutation,
  useUploadAudioAssetMutation,
} from '@/lib/api/dashboardQueries';
import { cn } from '@/lib/utils';

import { Panel, Skeleton } from '../ui';


export type TabletopSfxFilter = 'all' | 'pinned' | 'discord_soundboard' | 'starter' | 'guild' | 'user';

export interface TabletopSfxPadItem {
  key: string,
  id: string,
  source: AudioAssetSource,
  name: string,
  emoji: string | null,
  url: string,
  defaultVolume: number,
  discordGroup?: 'guild' | 'default',
  overlap?: AudioAssetOverlap,
  duck?: boolean,
}

export function soundboardToSfxPad(sound: DiscordSoundboardSound): TabletopSfxPadItem {
  return {
    key: `discord_soundboard:${sound.sound_id}`,
    id: sound.sound_id,
    source: 'discord_soundboard',
    name: sound.name,
    emoji: sound.emoji_name,
    url: sound.url,
    defaultVolume: Math.round((sound.volume ?? 1) * 100),
    discordGroup: (sound.default_sound) ? 'default' : 'guild',
  };
}

export function assetToSfxPad(asset: AudioAsset): TabletopSfxPadItem {
  return {
    key: `${asset.source}:${asset.id}`,
    id: asset.id,
    source: asset.source,
    name: asset.name,
    emoji: asset.emoji ?? null,
    url: asset.url,
    defaultVolume: asset.default_volume,
    overlap: asset.overlap,
    duck: asset.duck,
  };
}

export function collectTabletopSfx(data: Pick<GuildTabletop, 'discord_soundboard' | 'guild_assets' | 'starter_pack' | 'user_assets'>): Array<TabletopSfxPadItem> {
  const userSfx = data.user_assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const guildSfx = data.guild_assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const starterSfx = data.starter_pack.assets.filter((a) => a.kind === 'sfx').map(assetToSfxPad);
  const sbGuild = data.discord_soundboard.guild_sounds.map(soundboardToSfxPad);
  const sbDefault = data.discord_soundboard.default_sounds.map(soundboardToSfxPad);
  return [...sbGuild, ...userSfx, ...guildSfx, ...starterSfx, ...sbDefault];
}

export function resolvePinnedSfxPads(
  pads: ReadonlyArray<TabletopSfxPadItem>,
  activeScene: AudioScene | null | undefined,
): Array<TabletopSfxPadItem> {
  if (!activeScene?.pinned_sfx?.length) {
    return [];
  }
  const byKey = new Map(pads.map((p) => [p.key, p] as const));
  const result: Array<TabletopSfxPadItem> = [];
  for (const ref of activeScene.pinned_sfx) {
    const found = byKey.get(`${ref.source}:${ref.id}`);
    if (found) {
      result.push(found);
    }
  }
  return result;
}

export function filterTabletopSfx(
  pads: ReadonlyArray<TabletopSfxPadItem>,
  filter: TabletopSfxFilter,
  query: string,
  pinnedPads: ReadonlyArray<TabletopSfxPadItem> = [],
): Array<TabletopSfxPadItem> {
  const pool = (filter === 'pinned') ? pinnedPads : pads;
  const q = query.trim().toLowerCase();
  return pool.filter((pad) => {
    if (filter !== 'all' && filter !== 'pinned' && pad.source !== filter) {
      return false;
    }
    if (q && !pad.name.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
}

function collectByKind(data: GuildTabletop, kind: AudioAssetKind): Array<AudioAsset> {
  return [
    ...data.starter_pack.assets.filter((a) => a.kind === kind),
    ...data.guild_assets.filter((a) => a.kind === kind),
    ...data.user_assets.filter((a) => a.kind === kind),
  ];
}

export function TabletopMixerSection({ guild, view = 'tabletop' }: {guild: UserGuild, view?: 'tabletop' | 'library'}) {
  const { t } = useI18n();
  const toast = useToast();
  const prefs = useActivityPrefs();
  const osReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const reducedMotion = prefs.lessMotion || osReducedMotion;
  const { data, isPending, error, refetch } = useGuildTabletopQuery(guild.id);
  const joinMutation = useJoinGuildMusicMutation(guild.id);
  const modeMutation = useSetGuildMusicModeMutation(guild.id);
  const musicMutation = useControlTabletopMusicMutation(guild.id);
  const ambienceMutation = useControlTabletopAmbienceMutation(guild.id);
  const sfxMutation = useTriggerTabletopSfxMutation(guild.id);
  const sceneMutation = useActivateTabletopSceneMutation(guild.id);
  const createAssetMutation = useCreateAudioAssetMutation(guild.id);
  const uploadAssetMutation = useUploadAudioAssetMutation(guild.id);
  const generateAssetMutation = useGenerateAudioAssetMutation(guild.id);
  const patchAssetMutation = usePatchAudioAssetMutation(guild.id);
  const deleteAssetMutation = useDeleteAudioAssetMutation(guild.id);
  const createSceneMutation = useCreateAudioSceneMutation(guild.id);
  const deleteSceneMutation = useDeleteAudioSceneMutation(guild.id);

  const [ sfxFilter, setSfxFilter ] = useState<TabletopSfxFilter>('all');
  const [ sfxSearch, setSfxSearch ] = useState('');
  const [ activeTriggers, setActiveTriggers ] = useState<Record<string, {by: string, until: number}>>({});
  const [ lastTriggeredNotice, setLastTriggeredNotice ] = useState<string | null>(null);
  const [ addAssetOpen, setAddAssetOpen ] = useState(false);
  const [ editingAsset, setEditingAsset ] = useState<{target: 'guild' | 'user', asset: AudioAsset} | null>(null);
  const [ saveSceneOpen, setSaveSceneOpen ] = useState(false);

  // Listen for live SFX triggers over Activity WebSocket
  useEffect(() => {
    return subscribeActivityMusicEvent((event) => {
      if (event.guild_id && event.guild_id !== guild.id) {
        return;
      }
      if (event.t === 'music_sfx') {
        if (event.stopped) {
          setActiveTriggers({});
          setLastTriggeredNotice(null);
          return;
        }
        if (event.source && event.asset_id) {
          const key = `${event.source}:${event.asset_id}`;
          const by = event.username || t('tabletop.someone');
          setActiveTriggers((prev) => ({...prev, [key]: {by, until: Date.now() + 1800}}));
          setLastTriggeredNotice(t('tabletop.triggered_by', {name: event.name || event.asset_id, user: by}));
        }
      } else {
        void refetch();
      }
    });
  }, [guild.id, refetch, t]);

  // Clear expired trigger pulse badges
  useEffect(() => {
    const keys = Object.keys(activeTriggers);
    if (!keys.length) {
      return;
    }
    const timer = window.setInterval(() => {
      const now = Date.now();
      setActiveTriggers((prev) => {
        let changed = false;
        const next: Record<string, {by: string, until: number}> = {};
        for (const [key, val] of Object.entries(prev)) {
          if (val.until > now) {
            next[key] = val;
          } else {
            changed = true;
          }
        }
        return (changed) ? next : prev;
      });
    }, 300);
    return () => window.clearInterval(timer);
  }, [activeTriggers]);

  const allScenes = useMemo<Array<AudioScene>>(() => {
    if (!data) {
      return [];
    }
    return [
      ...data.starter_pack.scenes,
      ...data.guild_scenes,
      ...data.user_scenes,
    ];
  }, [data]);
  const activeScene = useMemo(
    () => allScenes.find((s) => s.id === data?.state.active_scene_id) ?? null,
    [allScenes, data?.state.active_scene_id],
  );
  const allSfx = useMemo(() => (data) ? collectTabletopSfx(data) : [], [data]);
  const pinnedSfx = useMemo(() => resolvePinnedSfxPads(allSfx, activeScene), [allSfx, activeScene]);
  const visibleSfx = useMemo(
    () => filterTabletopSfx(allSfx, sfxFilter, sfxSearch, pinnedSfx),
    [allSfx, sfxFilter, sfxSearch, pinnedSfx],
  );
  const musicAssets = useMemo(() => (data) ? collectByKind(data, 'music') : [], [data]);
  const ambienceAssets = useMemo(() => (data) ? collectByKind(data, 'ambience') : [], [data]);

  const fireSfx = async (pad: TabletopSfxPadItem) => {
    if (!data?.in_bot_voice) {
      toast(t('tabletop.join_bot_vc_first'), 'error');
      return;
    }
    setActiveTriggers((prev) => ({...prev, [pad.key]: {by: t('tabletop.you'), until: Date.now() + 1500}}));
    try {
      await sfxMutation.mutateAsync({
        action: 'trigger',
        asset: {source: pad.source, id: pad.id},
        volume: pad.defaultVolume,
      });
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  // Hotkeys 1-9 trigger first 9 visible SFX pads on tabletop tab
  useEffect(() => {
    if (view !== 'tabletop' || !data?.in_bot_voice) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (openModalCount() > 0 || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      const digit = Number(event.key);
      if (digit >= 1 && digit <= 9) {
        const pad = visibleSfx[digit - 1];
        if (pad) {
          event.preventDefault();
          void fireSfx(pad);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (isPending && !data) {
    return (
      <div className='space-y-4'>
        <Skeleton className='h-24 w-full bg-surface'/>
        <Skeleton className='h-56 w-full bg-surface'/>
      </div>
    );
  }

  if (error && !data) {
    return (
      <Panel title={t('tabletop.title')}>
        <p role='alert' className='text-sm text-danger-text'>{errorMessage(error, t('tabletop.load_error'))}</p>
      </Panel>
    );
  }

  if (!data) {
    return null;
  }

  const isTabletop = data.mode === 'tabletop';
  const canEdit = data.can_edit;
  const activeAmbience = data.state.ambience;
  const activeMusic = data.state.music;
  const discordGuildPads = visibleSfx.filter((p) => p.source === 'discord_soundboard' && p.discordGroup === 'guild');
  const discordDefaultPads = visibleSfx.filter((p) => p.source === 'discord_soundboard' && p.discordGroup === 'default');

  const handleToggleMode = async (nextMode: 'music' | 'tabletop') => {
    try {
      await modeMutation.mutateAsync({mode: nextMode});
      toast(t((nextMode === 'tabletop') ? 'tabletop.mode_enabled' : 'tabletop.mode_disabled'));
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  const handleToggleLock = async () => {
    try {
      const nextLocked = !data.locked;
      await modeMutation.mutateAsync({mode: data.mode, locked: nextLocked});
      toast(t((nextLocked) ? 'tabletop.locked_on' : 'tabletop.locked_off'));
    } catch (err) {
      toast(errorMessage(err, t('tabletop.error')), 'error');
    }
  };

  if (view === 'library') {
    const guildAssetsMax = data.limits.guild_assets_max;
    const userAssetsMax = data.limits.user_assets_max;

    return (
      <div className='space-y-4'>
        <Panel
          title={t('tabletop.library_title')}
          description={t('tabletop.library_description')}
          actions={(
            <button type='button' onClick={() => setAddAssetOpen(true)} className='btn btn-sm btn-primary whitespace-nowrap'>
              <Plus aria-hidden className='size-4'/>
              <span>{t('tabletop.add_sound')}</span>
            </button>
          )}
        >
          <div className='grid gap-4 lg:grid-cols-2'>
            <LibraryAssetGroup
              title={t('tabletop.my_sounds')}
              count={`${data.user_assets.length} / ${userAssetsMax}`}
              assets={data.user_assets}
              emptyText={t('tabletop.my_sounds_empty')}
              onEdit={(asset) => setEditingAsset({target: 'user', asset})}
              onDelete={(asset) => void deleteAssetMutation.mutateAsync({target: 'user', assetId: asset.id})
                .then(() => toast(t('tabletop.deleted_sound')))
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              canManage={() => true}
              onUse={(asset) => {
                if (!data.in_bot_voice) {
                  toast(t('tabletop.join_bot_vc_first'), 'error');
                  return;
                }
                if (asset.kind === 'sfx') {
                  void sfxMutation.mutateAsync({action: 'trigger', asset: {source: 'user', id: asset.id}, volume: asset.default_volume})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else if (asset.kind === 'music') {
                  void musicMutation.mutateAsync({action: 'set', asset: {source: 'user', id: asset.id}})
                    .then(() => toast(t('tabletop.loaded_music', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else {
                  void ambienceMutation.mutateAsync({action: 'set', asset: {source: 'user', id: asset.id}})
                    .then(() => toast(t('tabletop.added_ambience', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                }
              }}
            />

            <LibraryAssetGroup
              title={t('tabletop.server_sounds')}
              count={`${data.guild_assets.length} / ${guildAssetsMax}`}
              assets={data.guild_assets}
              emptyText={t('tabletop.server_sounds_empty')}
              onEdit={(asset) => setEditingAsset({target: 'guild', asset})}
              onDelete={(asset) => void deleteAssetMutation.mutateAsync({target: 'guild', assetId: asset.id})
                .then(() => toast(t('tabletop.deleted_sound')))
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              canManage={() => guild.editable.music}
              onUse={(asset) => {
                if (!data.in_bot_voice) {
                  toast(t('tabletop.join_bot_vc_first'), 'error');
                  return;
                }
                if (asset.kind === 'sfx') {
                  void sfxMutation.mutateAsync({action: 'trigger', asset: {source: 'guild', id: asset.id}, volume: asset.default_volume})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else if (asset.kind === 'music') {
                  void musicMutation.mutateAsync({action: 'set', asset: {source: 'guild', id: asset.id}})
                    .then(() => toast(t('tabletop.loaded_music', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                } else {
                  void ambienceMutation.mutateAsync({action: 'set', asset: {source: 'guild', id: asset.id}})
                    .then(() => toast(t('tabletop.added_ambience', {name: asset.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                }
              }}
            />
          </div>

          {(data.user_scenes.length > 0 || data.guild_scenes.length > 0) ? (
            <div className='mt-5 border-t border-line pt-4'>
              <h3 className='mb-2.5 text-sm font-semibold text-white'>{t('tabletop.saved_scenes')}</h3>
              <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
                {[...data.user_scenes.map((s) => ({scene: s, scope: 'user' as const})), ...data.guild_scenes.map((s) => ({scene: s, scope: 'guild' as const}))].map(({ scene, scope }) => (
                  <div key={`${scope}-${scene.id}`} className='flex items-center justify-between gap-2 rounded-lg border border-line bg-deep px-3 py-2'>
                    <div className='min-w-0'>
                      <p className='truncate text-sm font-medium text-fg'>
                        {(scene.icon) ? `${scene.icon} ` : ''}
                        {scene.name}
                      </p>
                      <p className='text-xs text-subtle'>
                        {t((scope === 'user') ? 'tabletop.scope_user' : 'tabletop.scope_guild')}
                      </p>
                    </div>
                    <button
                      type='button'
                      aria-label={t('common.delete')}
                      disabled={deleteSceneMutation.isPending}
                      onClick={() => void deleteSceneMutation.mutateAsync({target: scope, sceneId: scene.id})
                        .then(() => toast(t('tabletop.deleted_scene')))
                        .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                      className='btn btn-sm btn-ghost text-muted hover:text-danger-text'
                    >
                      <Trash2 aria-hidden className='size-4'/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </Panel>

        {(addAssetOpen) ? (
          <AddAudioAssetModal
            pending={createAssetMutation.isPending || uploadAssetMutation.isPending || generateAssetMutation.isPending}
            sfxGeneratorAvailable={(data.limits.audio_generator ?? data.limits.sfx_generator) !== false}
            onClose={() => setAddAssetOpen(false)}
            onSubmitUrl={async (target, body) => {
              await createAssetMutation.mutateAsync({target, body});
              toast(t('tabletop.saved_sound', {name: body.name}));
              setAddAssetOpen(false);
            }}
            onSubmitFile={async (target, form, name) => {
              await uploadAssetMutation.mutateAsync({target, form});
              toast(t('tabletop.saved_sound', {name}));
              setAddAssetOpen(false);
            }}
            onSubmitGenerate={async (target, body) => {
              const created = await generateAssetMutation.mutateAsync({target, body});
              toast(t('tabletop.generated_sound', {name: created.name}));
              setAddAssetOpen(false);
            }}
          />
        ) : null}
        {(editingAsset) ? (
          <EditAudioAssetModal
            asset={editingAsset.asset}
            pending={patchAssetMutation.isPending}
            onClose={() => setEditingAsset(null)}
            onSubmit={async (body) => {
              await patchAssetMutation.mutateAsync({target: editingAsset.target, assetId: editingAsset.asset.id, body});
              toast(t('tabletop.updated_sound'));
              setEditingAsset(null);
            }}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      {/* Command Deck: Mode + Collaboration + Lock + Integrated Scenes */}
      <section className='card p-4 sm:p-5'>
        <div className='flex flex-col gap-3 md:flex-row md:items-start md:justify-between'>
          <div className='min-w-0'>
            <h2 className='text-lg font-semibold text-white'>{t('tabletop.title')}</h2>
            <p className='mt-0.5 text-sm text-muted'>{t('tabletop.description')}</p>
          </div>
          <div className='flex shrink-0 flex-wrap items-center gap-2'>
            <button
              type='button'
              disabled={!data.in_bot_voice || modeMutation.isPending}
              onClick={() => void handleToggleMode((isTabletop) ? 'music' : 'tabletop')}
              className={cn(
                'btn btn-sm min-w-[11.5rem] whitespace-nowrap',
                (isTabletop)
                  ? 'border border-brand/45 bg-brand/18 text-brand-text hover:bg-brand/25'
                  : 'btn-primary',
              )}
            >
              {(modeMutation.isPending) ? <Spinner className='size-3.5'/> : <Dices aria-hidden className='size-4'/>}
              <span>{t((isTabletop) ? 'tabletop.mode_on' : 'tabletop.mode_off')}</span>
            </button>
            {(data.can_lock) ? (
              <button
                type='button'
                disabled={!data.in_bot_voice || modeMutation.isPending}
                onClick={() => void handleToggleLock()}
                className={cn(
                  'btn btn-sm min-w-[10.5rem] whitespace-nowrap',
                  (data.locked) ? 'border border-danger/40 bg-danger/15 text-danger-text hover:bg-danger/25' : 'btn-secondary',
                )}
              >
                {(data.locked) ? <Lock aria-hidden className='size-3.5'/> : <Unlock aria-hidden className='size-3.5'/>}
                <span>{t((data.locked) ? 'tabletop.lock_locked' : 'tabletop.lock_open')}</span>
              </button>
            ) : (data.locked) ? (
              <span className='inline-flex min-w-[10.5rem] items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 text-xs font-medium text-muted'>
                <Lock aria-hidden className='size-3.5 text-brand-text'/>
                <span>{t('tabletop.lock_locked_readonly')}</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex flex-wrap items-center gap-2 text-xs text-muted'>
            <span className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium',
              (data.in_bot_voice)
                ? 'border-success/35 bg-success/10 text-success-text'
                : 'border-line-strong bg-surface-2 text-muted',
            )}>
              <Volume2 aria-hidden className='size-3.5'/>
              <span>{t((data.in_bot_voice) ? 'tabletop.in_vc' : 'tabletop.not_in_vc')}</span>
            </span>
            {(isTabletop) ? (
              <span className='text-fg'>{t('tabletop.tts_paused_note')}</span>
            ) : (
              <span>{t('tabletop.start_hint')}</span>
            )}
          </div>
          {(!data.in_bot_voice) ? (
            <button
              type='button'
              disabled={joinMutation.isPending}
              onClick={() => void joinMutation.mutateAsync()
                .then(() => toast(t('music.joined_vc')))
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              className='btn btn-sm btn-primary shrink-0 whitespace-nowrap'
            >
              {(joinMutation.isPending) ? <Spinner className='size-3.5'/> : <Volume2 aria-hidden className='size-3.5'/>}
              <span>{t('music.join_vc')}</span>
            </button>
          ) : (
            <label className='flex shrink-0 items-center gap-2.5 text-xs text-muted'>
              <span className='whitespace-nowrap'>{t('tabletop.master_volume')}</span>
              <TabletopRangeSlider
                value={data.state.master_volume}
                ariaLabel={t('tabletop.master_volume')}
                disabled={!canEdit}
                tone='brand'
                onCommit={(next) => void modeMutation.mutateAsync({mode: data.mode, master_volume: next})}
                className='w-28 sm:w-32'
              />
              <span className='w-10 text-right font-mono text-fg tabular-nums'>{data.state.master_volume}%</span>
            </label>
          )}
        </div>

        {/* Integrated Scenes Strip */}
        <div className='mt-4 border-t border-line pt-4'>
          <div className='mb-2.5 flex items-center justify-between gap-2'>
            <h3 className='text-sm font-semibold text-white'>{t('tabletop.scenes_title')}</h3>
            <button
              type='button'
              disabled={!canEdit}
              onClick={() => setSaveSceneOpen(true)}
              className='btn btn-sm btn-secondary whitespace-nowrap'
            >
              <Plus aria-hidden className='size-3.5'/>
              <span>{t('tabletop.save_scene')}</span>
            </button>
          </div>
          <div className='flex flex-wrap gap-2'>
            {allScenes.map((scene) => {
              const sceneSource = (scene.source === 'guild' || scene.source === 'user') ? scene.source : 'starter';
              const active = data.state.active_scene_id === scene.id;
              return (
                <button
                  key={`${sceneSource}-${scene.id}`}
                  type='button'
                  disabled={!canEdit || sceneMutation.isPending}
                  onClick={() => void sceneMutation.mutateAsync({sceneId: scene.id, source: sceneSource})
                    .then(() => toast(t('tabletop.scene_activated', {name: scene.name})))
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                    (active)
                      ? 'border-brand/55 bg-brand/18 text-brand-text'
                      : 'border-line-strong bg-surface-2 text-fg hover:bg-surface-3',
                  )}
                >
                  {(scene.icon) ? <span aria-hidden>{scene.icon}</span> : <Layers aria-hidden className='size-3.5'/>}
                  <span>{scene.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Background Music + Ambience 2-Column Mixer */}
      <div className='grid gap-4 lg:grid-cols-2'>
        {/* Background Music Well */}
        <Panel
          title={t('tabletop.music_title')}
          actions={(
            <div className='flex items-center gap-1.5'>
              {(data.locked && !canEdit) ? (
                <span className='inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 text-xs text-muted'>
                  <Lock aria-hidden className='size-3 text-brand-text'/>
                  <span>{t('tabletop.lock_locked_readonly')}</span>
                </span>
              ) : null}
              {(activeMusic) ? (
                <>
                  <button
                    type='button'
                    aria-label={t('music.loop')}
                    title={t('music.loop')}
                    disabled={!canEdit || musicMutation.isPending}
                    onClick={() => void musicMutation.mutateAsync({
                      action: 'set',
                      asset: {source: activeMusic.source, id: activeMusic.id},
                      volume: activeMusic.volume,
                      loop: !activeMusic.loop,
                    }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                    className={cn(
                      'btn btn-sm size-8 p-0',
                      (activeMusic.loop) ? 'border border-brand/45 bg-brand/15 text-brand-text' : 'btn-secondary text-muted',
                    )}
                  >
                    <Repeat aria-hidden className='size-3.5'/>
                  </button>
                  <button
                    type='button'
                    aria-label={t((activeMusic.paused) ? 'games.choice.music_resume' : 'games.choice.music_pause')}
                    disabled={!canEdit || musicMutation.isPending}
                    onClick={() => void musicMutation.mutateAsync({action: (activeMusic.paused) ? 'resume' : 'pause'})
                      .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                    className='btn btn-sm btn-secondary size-8 p-0'
                  >
                    {(activeMusic.paused) ? <Play aria-hidden className='size-3.5'/> : <Pause aria-hidden className='size-3.5'/>}
                  </button>
                  <button
                    type='button'
                    aria-label={t('common.clear')}
                    disabled={!canEdit || musicMutation.isPending}
                    onClick={() => void musicMutation.mutateAsync({action: 'stop'})
                      .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                    className='btn btn-sm btn-ghost size-8 p-0 text-muted hover:text-danger-text'
                  >
                    <Square aria-hidden className='size-3.5'/>
                  </button>
                </>
              ) : null}
            </div>
          )}
        >
          <div className='space-y-3'>
            {(activeMusic) ? (
              <div className='rounded-xl border border-line bg-deep p-3'>
                <div className='flex items-center justify-between gap-2'>
                  <div className='flex min-w-0 items-center gap-2'>
                    <Music aria-hidden className='size-4 shrink-0 text-brand-text'/>
                    <span className='truncate text-sm font-semibold text-white'>{activeMusic.title}</span>
                  </div>
                  <span className='font-mono text-xs text-muted tabular-nums'>{activeMusic.volume}%</span>
                </div>
                <TabletopRangeSlider
                  value={activeMusic.volume}
                  ariaLabel={t('tabletop.music_volume')}
                  disabled={!canEdit}
                  tone='brand'
                  onCommit={(next) => void musicMutation.mutateAsync({action: 'volume', volume: next})}
                  className='mt-2.5 w-full'
                />
              </div>
            ) : (
              <p className='rounded-xl border border-line bg-deep px-3 py-4 text-center text-xs text-muted'>
                {t('tabletop.music_empty')}
              </p>
            )}

            <div className='flex flex-wrap gap-1.5'>
              {musicAssets.map((asset) => {
                const selected = activeMusic?.id === asset.id && activeMusic?.source === asset.source;
                return (
                  <button
                    key={`${asset.source}-${asset.id}`}
                    type='button'
                    disabled={!canEdit || musicMutation.isPending}
                    onClick={() => void musicMutation.mutateAsync({
                      action: 'set',
                      asset: {source: asset.source, id: asset.id},
                      volume: asset.default_volume,
                      loop: true,
                    }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50',
                      (selected)
                        ? 'border-brand/50 bg-brand/15 text-brand-text'
                        : 'border-line bg-surface-2 text-fg hover:bg-surface-3',
                    )}
                  >
                    {(asset.emoji) ? <span aria-hidden>{asset.emoji}</span> : null}
                    <span>{asset.name}</span>
                  </button>
                );
              })}
            </div>

            {((data.queue_tracks?.length ?? 0) > 0) ? (
              <div className='border-t border-line pt-2.5'>
                <p className='mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted'>
                  <ListMusic aria-hidden className='size-3.5'/>
                  <span>{t('tabletop.from_queue')}</span>
                </p>
                <div className='flex flex-wrap gap-1.5'>
                  {data.queue_tracks!.map((track) => {
                    const selected = activeMusic?.source === 'queue' && activeMusic?.id === track.id;
                    const label = (track.artist) ? `${track.artist} - ${track.title}` : track.title;
                    return (
                      <button
                        key={`queue-${track.id}`}
                        type='button'
                        disabled={!canEdit || musicMutation.isPending}
                        onClick={() => void musicMutation.mutateAsync({
                          action: 'set',
                          asset: {source: 'queue', id: track.id},
                          volume: 75,
                          loop: true,
                        }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                        className={cn(
                          'inline-flex max-w-full items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50',
                          (selected)
                            ? 'border-brand/50 bg-brand/15 text-brand-text'
                            : 'border-line bg-deep text-fg hover:bg-surface-2',
                        )}
                      >
                        <Repeat aria-hidden className='size-3 shrink-0'/>
                        <span className='max-w-52 truncate'>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </Panel>

        {/* Ambience Multi-Layer Blender */}
        <Panel
          title={t('tabletop.ambience_title')}
          actions={(
            <div className='flex items-center gap-2'>
              {(data.locked && !canEdit) ? (
                <span className='inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 text-xs text-muted'>
                  <Lock aria-hidden className='size-3 text-brand-text'/>
                  <span>{t('tabletop.lock_locked_readonly')}</span>
                </span>
              ) : null}
              <span className='rounded-full bg-deep px-2 py-0.5 font-mono text-xs text-muted tabular-nums'>
                {activeAmbience.length} / {data.limits.ambience_max}
              </span>
              {(activeAmbience.length > 0) ? (
                <button
                  type='button'
                  disabled={!canEdit || ambienceMutation.isPending}
                  onClick={() => void ambienceMutation.mutateAsync({action: 'clear'})
                    .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
                  className='btn btn-sm btn-ghost'
                >
                  {t('common.clear')}
                </button>
              ) : null}
            </div>
          )}
        >
          <div className='space-y-3'>
            {(activeAmbience.length > 0) ? (
              <div className='space-y-2'>
                {activeAmbience.map((layer) => (
                  <div key={layer.id} className='rounded-xl border border-line bg-deep p-2.5'>
                    <div className='flex items-center justify-between gap-2'>
                      <div className='flex min-w-0 items-center gap-2'>
                        <span aria-hidden>{layer.emoji || '🌿'}</span>
                        <span className='truncate text-sm font-medium text-fg'>{layer.title}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <span className='font-mono text-xs text-muted tabular-nums'>{layer.volume}%</span>
                        <button
                          type='button'
                          aria-label={t('common.remove')}
                          disabled={!canEdit || ambienceMutation.isPending}
                          onClick={() => void ambienceMutation.mutateAsync({action: 'remove', layer_id: layer.id})}
                          className='text-subtle hover:text-danger-text'
                        >
                          <Trash2 aria-hidden className='size-3.5'/>
                        </button>
                      </div>
                    </div>
                    <TabletopRangeSlider
                      value={layer.volume}
                      ariaLabel={layer.title}
                      disabled={!canEdit}
                      tone='success'
                      onCommit={(next) => void ambienceMutation.mutateAsync({action: 'volume', layer_id: layer.id, volume: next})}
                      className='mt-2 w-full'
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className='rounded-xl border border-line bg-deep px-3 py-4 text-center text-xs text-muted'>
                {t('tabletop.ambience_empty')}
              </p>
            )}

            <div className='flex flex-wrap gap-1.5'>
              {ambienceAssets.map((asset) => {
                const layerKey = `${asset.source}:${asset.id}`;
                const active = activeAmbience.some((l) => l.id === layerKey);
                return (
                  <button
                    key={layerKey}
                    type='button'
                    disabled={!canEdit || ambienceMutation.isPending}
                    onClick={() => {
                      if (active) {
                        void ambienceMutation.mutateAsync({action: 'remove', layer_id: layerKey})
                          .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                      } else {
                        void ambienceMutation.mutateAsync({
                          action: 'set',
                          asset: {source: asset.source, id: asset.id},
                          volume: asset.default_volume,
                        }).catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'));
                      }
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50',
                      (active)
                        ? 'border-success/45 bg-success/15 text-success-text'
                        : 'border-line bg-surface-2 text-fg hover:bg-surface-3',
                    )}
                  >
                    {(asset.emoji) ? <span aria-hidden>{asset.emoji}</span> : <Waves aria-hidden className='size-3.5'/>}
                    <span>{asset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Panel>
      </div>

      {/* Collaborative SFX & Discord Soundboard Pad Grid */}
      <Panel
        title={t('tabletop.sfx_title')}
        description={lastTriggeredNotice || t('tabletop.sfx_description')}
        actions={(
          <div className='flex w-full flex-wrap items-center gap-2 sm:w-auto'>
            <div className='relative min-w-0 flex-1 sm:w-48 sm:flex-none'>
              <Search aria-hidden className='pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-subtle'/>
              <input
                type='text'
                value={sfxSearch}
                onChange={(event) => setSfxSearch(event.target.value)}
                placeholder={t('tabletop.sfx_search')}
                className='w-full rounded-lg border border-line bg-deep py-1 pr-2.5 pl-8 text-xs text-fg placeholder:text-subtle focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <button
              type='button'
              disabled={!data.in_bot_voice || sfxMutation.isPending}
              onClick={() => void sfxMutation.mutateAsync({action: 'stop_all'})
                .catch((err) => toast(errorMessage(err, t('tabletop.error')), 'error'))}
              className='btn btn-sm btn-secondary shrink-0 whitespace-nowrap'
            >
              <Square aria-hidden className='size-3.5'/>
              <span>{t('tabletop.stop_sfx')}</span>
            </button>
          </div>
        )}
      >
        {/* Stationary 6-source filter bar */}
        <div className='mb-3 flex flex-wrap gap-1.5'>
          {(['all', 'pinned', 'discord_soundboard', 'starter', 'guild', 'user'] as const).map((tab) => (
            <button
              key={tab}
              type='button'
              onClick={() => setSfxFilter(tab)}
              className={cn(
                'inline-flex min-h-8 items-center rounded-lg border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors',
                (sfxFilter === tab)
                  ? 'border-line-strong bg-surface-3 text-white'
                  : 'border-line bg-deep text-muted hover:text-fg',
              )}
            >
              <span>{t(`tabletop.source_${tab}`)}</span>
              {(tab === 'pinned' && pinnedSfx.length > 0) ? (
                <span className='ml-1.5 font-mono text-xs opacity-75 tabular-nums'>{pinnedSfx.length}</span>
              ) : null}
            </button>
          ))}
        </div>

        {(visibleSfx.length === 0) ? (
          <p className='rounded-xl border border-line bg-deep px-4 py-6 text-center text-sm text-muted'>
            {t((sfxFilter === 'pinned') ? 'tabletop.sfx_pinned_empty' : 'tabletop.sfx_empty')}
          </p>
        ) : (sfxFilter === 'discord_soundboard') ? (
          <div className='space-y-4'>
            {(discordGuildPads.length > 0) ? (
              <div>
                <h3 className='mb-2 text-xs font-semibold text-muted'>{t('tabletop.soundboard_guild')}</h3>
                <SfxPadGrid pads={discordGuildPads} hotkeyStart={1} activeTriggers={activeTriggers} reducedMotion={reducedMotion} disabled={!data.in_bot_voice} onTrigger={(p) => void fireSfx(p)}/>
              </div>
            ) : null}
            {(discordDefaultPads.length > 0) ? (
              <div>
                <h3 className='mb-2 text-xs font-semibold text-muted'>{t('tabletop.soundboard_default')}</h3>
                <SfxPadGrid pads={discordDefaultPads} hotkeyStart={discordGuildPads.length + 1} activeTriggers={activeTriggers} reducedMotion={reducedMotion} disabled={!data.in_bot_voice} onTrigger={(p) => void fireSfx(p)}/>
              </div>
            ) : null}
          </div>
        ) : (
          <SfxPadGrid pads={visibleSfx} hotkeyStart={1} activeTriggers={activeTriggers} reducedMotion={reducedMotion} disabled={!data.in_bot_voice} onTrigger={(p) => void fireSfx(p)}/>
        )}
      </Panel>

      {(saveSceneOpen) ? (
        <SaveSceneModal
          pending={createSceneMutation.isPending}
          availableSfx={allSfx}
          onClose={() => setSaveSceneOpen(false)}
          onSubmit={async (target, name, icon, pinnedRefs) => {
            await createSceneMutation.mutateAsync({
              target,
              body: {
                name,
                icon: icon || '🎭',
                crossfade_ms: (data.limits.scene_crossfade) ? 2000 : 0,
                music: (activeMusic) ? {source: activeMusic.source, id: activeMusic.id, volume: activeMusic.volume} : null,
                ambience: activeAmbience.map((l) => ({source: l.source, id: l.asset_id, volume: l.volume})),
                pinned_sfx: pinnedRefs,
              },
            });
            toast(t('tabletop.saved_scene', {name}));
            setSaveSceneOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function SfxPadGrid({
  pads,
  hotkeyStart,
  activeTriggers,
  reducedMotion,
  disabled,
  onTrigger,
}: {
  pads: ReadonlyArray<TabletopSfxPadItem>,
  hotkeyStart: number,
  activeTriggers: Record<string, {by: string, until: number}>,
  reducedMotion: boolean,
  disabled: boolean,
  onTrigger: (pad: TabletopSfxPadItem) => void,
}) {
  const { t } = useI18n();
  return (
    <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4'>
      {pads.map((pad, idx) => {
        const hotkey = hotkeyStart + idx;
        const active = activeTriggers[pad.key];
        const sourceLabel = (pad.source === 'discord_soundboard')
          ? t((pad.discordGroup === 'guild') ? 'tabletop.badge_sb_guild' : 'tabletop.badge_sb_default')
          : (pad.source === 'queue')
            ? t('tabletop.from_queue')
            : t(`tabletop.source_${pad.source}`);
        return (
          <button
            key={pad.key}
            type='button'
            disabled={disabled}
            onClick={() => onTrigger(pad)}
            className={cn(
              'group relative flex min-h-[4.5rem] flex-col justify-between rounded-xl border p-3 text-left disabled:cursor-not-allowed disabled:opacity-50',
              (!reducedMotion) && 'transition-colors active:scale-[0.99]',
              (active)
                ? 'border-brand bg-brand/18 text-white'
                : 'border-board-edge bg-board-well text-fg hover:border-brand/50 hover:bg-surface-2',
            )}
          >
            <div className='flex items-start justify-between gap-2'>
              <span aria-hidden className='text-lg leading-none'>{pad.emoji || '🔊'}</span>
              {(active) ? (
                <Volume2 aria-hidden className='size-3.5 shrink-0 text-brand-text'/>
              ) : (hotkey >= 1 && hotkey <= 9) ? (
                <span className='hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-subtle tabular-nums sm:inline-block'>
                  {hotkey}
                </span>
              ) : (
                <Zap aria-hidden className='size-3.5 text-subtle transition-colors group-hover:text-brand-text'/>
              )}
            </div>
            <div className='mt-2 min-w-0'>
              <p className='truncate text-sm font-semibold text-white'>{pad.name}</p>
              <p className='truncate text-xs text-subtle'>{(active) ? active.by : sourceLabel}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function TabletopRangeSlider({
  value,
  ariaLabel,
  disabled,
  tone,
  onCommit,
  className,
}: {
  value: number,
  ariaLabel: string,
  disabled?: boolean,
  tone: 'brand' | 'success',
  onCommit: (next: number) => void,
  className?: string,
}) {
  const [ draft, setDraft ] = useState(value);
  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = (next: number) => {
    if (next !== value) {
      onCommit(next);
    }
  };

  return (
    <input
      type='range'
      min={0}
      max={150}
      value={draft}
      aria-label={ariaLabel}
      disabled={disabled}
      onChange={(event) => setDraft(Number(event.target.value))}
      onPointerUp={(event) => commit(Number(event.currentTarget.value))}
      onKeyUp={(event) => commit(Number(event.currentTarget.value))}
      onBlur={(event) => commit(Number(event.currentTarget.value))}
      className={cn(
        'h-1.5 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-50',
        (tone === 'brand') ? 'accent-brand-text' : 'accent-success-text',
        className,
      )}
    />
  );
}

function LibraryAssetGroup({
  title,
  count,
  assets,
  emptyText,
  canManage,
  onUse,
  onEdit,
  onDelete,
}: {
  title: string,
  count: string,
  assets: ReadonlyArray<AudioAsset>,
  emptyText: string,
  canManage: (asset: AudioAsset) => boolean,
  onUse: (asset: AudioAsset) => void,
  onEdit: (asset: AudioAsset) => void,
  onDelete: (asset: AudioAsset) => void,
}) {
  const { t } = useI18n();
  return (
    <div className='space-y-2.5'>
      <div className='flex items-center justify-between'>
        <h3 className='text-sm font-semibold text-white'>{title}</h3>
        <span className='rounded-full bg-deep px-2 py-0.5 font-mono text-xs text-muted tabular-nums'>{count}</span>
      </div>
      {(assets.length === 0) ? (
        <p className='rounded-xl border border-line bg-deep px-3 py-5 text-center text-xs text-muted'>{emptyText}</p>
      ) : (
        <div className='space-y-1.5'>
          {assets.map((asset) => (
            <div key={`${asset.source}-${asset.id}`} className='flex items-center justify-between gap-2 rounded-xl border border-line bg-deep px-3 py-2'>
              <div className='flex min-w-0 items-center gap-2.5'>
                <span aria-hidden className='text-base'>
                  {asset.emoji || ((asset.kind === 'music') ? '🎵' : (asset.kind === 'ambience') ? '🌿' : '🔊')}
                </span>
                <div className='min-w-0'>
                  <p className='truncate text-sm font-medium text-fg'>{asset.name}</p>
                  <p className='text-xs text-subtle'>
                    {t(`tabletop.kind_${asset.kind}`)} • {asset.default_volume}%
                  </p>
                </div>
              </div>
              <div className='flex shrink-0 items-center gap-1'>
                <button type='button' onClick={() => onUse(asset)} className='btn btn-sm btn-secondary'>
                  {(asset.kind === 'sfx') ? <Flame aria-hidden className='size-3.5'/> : <Play aria-hidden className='size-3.5'/>}
                  <span>{t((asset.kind === 'sfx') ? 'tabletop.trigger' : 'tabletop.load')}</span>
                </button>
                {(canManage(asset)) ? (
                  <>
                    <button
                      type='button'
                      aria-label={t('tabletop.edit_sound')}
                      onClick={() => onEdit(asset)}
                      className='btn btn-sm btn-ghost text-muted hover:text-white'
                    >
                      <Pencil aria-hidden className='size-3.5'/>
                    </button>
                    <button
                      type='button'
                      aria-label={t('common.delete')}
                      onClick={() => onDelete(asset)}
                      className='btn btn-sm btn-ghost text-muted hover:text-danger-text'
                    >
                      <Trash2 aria-hidden className='size-3.5'/>
                    </button>
                  </>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SaveSceneModal({
  pending,
  availableSfx,
  onClose,
  onSubmit,
}: {
  pending: boolean,
  availableSfx: ReadonlyArray<TabletopSfxPadItem>,
  onClose: () => void,
  onSubmit: (target: 'guild' | 'user', name: string, icon: string, pinnedRefs: Array<AudioAssetRef>) => Promise<void>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const nameId = useId();
  const iconId = useId();
  const targetId = useId();
  const [ name, setName ] = useState('');
  const [ icon, setIcon ] = useState('🎭');
  const [ target, setTarget ] = useState<'guild' | 'user'>('guild');
  const [ pinnedKeys, setPinnedKeys ] = useState<Array<string>>([]);
  const [ error, setError ] = useState<string | null>(null);

  const togglePin = (key: string) => {
    setPinnedKeys((prev) => {
      if (prev.includes(key)) {
        return prev.filter((k) => k !== key);
      }
      if (prev.length >= 12) {
        return prev;
      }
      return [...prev, key];
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || pending) {
      return;
    }
    setError(null);
    const byKey = new Map(availableSfx.map((p) => [p.key, p] as const));
    const pinnedRefs: Array<AudioAssetRef> = [];
    for (const key of pinnedKeys) {
      const pad = byKey.get(key);
      if (pad) {
        pinnedRefs.push({source: pad.source, id: pad.id});
      }
    }
    try {
      await onSubmit(target, name.trim(), icon.trim(), pinnedRefs);
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-4 p-5'>
        <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.save_scene')}</h2>
        <div className='space-y-3'>
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.scene_name')}</label>
            <input
              id={nameId}
              data-autofocus
              type='text'
              required
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Tavern Brawl'
              className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
            />
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div>
              <label htmlFor={iconId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={iconId}
                type='text'
                maxLength={16}
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2'>
              <label htmlFor={targetId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.save_to')}</label>
              <select
                id={targetId}
                value={target}
                onChange={(e) => setTarget(e.target.value as 'guild' | 'user')}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              >
                <option value='guild'>{t('tabletop.scope_guild')}</option>
                <option value='user'>{t('tabletop.scope_user')}</option>
              </select>
            </div>
          </div>
          {(availableSfx.length > 0) ? (
            <div>
              <p className='mb-1.5 text-xs font-medium text-muted'>{t('tabletop.pin_sfx_label')}</p>
              <div className='flex max-h-32 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-line bg-deep p-2'>
                {availableSfx.map((pad) => {
                  const selected = pinnedKeys.includes(pad.key);
                  return (
                    <button
                      key={pad.key}
                      type='button'
                      onClick={() => togglePin(pad.key)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors',
                        (selected)
                          ? 'border-brand/55 bg-brand/18 text-brand-text'
                          : 'border-line bg-surface-2 text-muted hover:text-fg',
                      )}
                    >
                      <span aria-hidden>{pad.emoji || '🔊'}</span>
                      <span className='max-w-32 truncate'>{pad.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !name.trim()} className='btn btn-sm btn-primary'>
            {(pending) ? <Spinner className='size-3.5'/> : null}
            <span>{t('common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}

function AddAudioAssetModal({
  pending,
  sfxGeneratorAvailable,
  onClose,
  onSubmitUrl,
  onSubmitFile,
  onSubmitGenerate,
}: {
  pending: boolean,
  sfxGeneratorAvailable: boolean,
  onClose: () => void,
  onSubmitUrl: (target: 'guild' | 'user', body: {
    name: string,
    kind: AudioAssetKind,
    url: string,
    emoji?: string | null,
    default_volume?: number,
    loop?: boolean,
    overlap?: AudioAssetOverlap,
    duck?: boolean,
  }) => Promise<void>,
  onSubmitFile: (target: 'guild' | 'user', form: FormData, name: string) => Promise<void>,
  onSubmitGenerate: (target: 'guild' | 'user', body: GenerateAudioAssetBody) => Promise<void>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const nameId = useId();
  const fileId = useId();
  const urlId = useId();
  const promptId = useId();
  const durationId = useId();
  const kindId = useId();
  const targetId = useId();
  const emojiId = useId();
  const volumeId = useId();
  const overlapId = useId();
  const [ sourceMode, setSourceMode ] = useState<'file' | 'url' | 'generate'>('file');
  const [ file, setFile ] = useState<File | null>(null);
  const [ name, setName ] = useState('');
  const [ url, setUrl ] = useState('');
  const [ prompt, setPrompt ] = useState('');
  const [ duration, setDuration ] = useState(5);
  const [ kind, setKind ] = useState<AudioAssetKind>('sfx');
  const [ target, setTarget ] = useState<'guild' | 'user'>('user');
  const [ emoji, setEmoji ] = useState('🎲');
  const [ volume, setVolume ] = useState(90);
  const [ overlap, setOverlap ] = useState<AudioAssetOverlap>('polyphonic');
  const [ duck, setDuck ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  const minDuration = (kind === 'sfx') ? 1 : 5;
  const maxDuration = (kind === 'music') ? 45 : ((kind === 'ambience') ? 30 : 15);
  const clampedDuration = Math.max(minDuration, Math.min(maxDuration, duration));
  const isGenerating = sourceMode === 'generate';
  const canSubmit = (isGenerating)
    ? prompt.trim().length >= 2
    : Boolean(name.trim() && ((sourceMode === 'file') ? file : url.trim()));

  const handleKindChange = (nextKind: AudioAssetKind) => {
    setKind(nextKind);
    if (nextKind === 'music' && duration < 15) {
      setDuration(15);
    } else if (nextKind === 'ambience' && duration < 5) {
      setDuration(10);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || pending) {
      return;
    }
    setError(null);
    try {
      if (isGenerating) {
        await onSubmitGenerate(target, {
          prompt: prompt.trim(),
          name: name.trim() || null,
          kind,
          duration: clampedDuration,
          emoji: emoji.trim() || null,
          default_volume: volume,
          overlap,
          duck,
        });
      } else if (sourceMode === 'file' && file) {
        const form = new FormData();
        form.append('file', file);
        form.append('name', name.trim());
        form.append('kind', kind);
        if (emoji.trim()) {
          form.append('emoji', emoji.trim());
        }
        form.append('default_volume', String(volume));
        form.append('overlap', overlap);
        form.append('duck', String(duck));
        await onSubmitFile(target, form, name.trim());
      } else {
        await onSubmitUrl(target, {
          name: name.trim(),
          kind,
          url: url.trim(),
          emoji: emoji.trim() || null,
          default_volume: volume,
          loop: kind !== 'sfx',
          overlap,
          duck,
        });
      }
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-4 p-5'>
        <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.add_sound')}</h2>
        <div className={cn('grid gap-1.5 rounded-lg border border-line bg-deep p-1', (sfxGeneratorAvailable) ? 'grid-cols-3' : 'grid-cols-2')}>
          <button
            type='button'
            onClick={() => setSourceMode('file')}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
              (sourceMode === 'file') ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
            )}
          >
            <Upload aria-hidden className='size-3.5'/>
            <span>{t('tabletop.upload_file')}</span>
          </button>
          <button
            type='button'
            onClick={() => setSourceMode('url')}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
              (sourceMode === 'url') ? 'bg-surface-3 text-white' : 'text-muted hover:text-fg',
            )}
          >
            <span>{t('tabletop.sound_url')}</span>
          </button>
          {(sfxGeneratorAvailable) ? (
            <button
              type='button'
              onClick={() => setSourceMode('generate')}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors',
                (sourceMode === 'generate') ? 'bg-surface-3 text-brand-text' : 'text-muted hover:text-fg',
              )}
            >
              <Wand2 aria-hidden className='size-3.5'/>
              <span>{t('tabletop.generate_ai')}</span>
            </button>
          ) : null}
        </div>
        <div className='space-y-3'>
          {(isGenerating) ? (
            <>
              <div>
                <label htmlFor={promptId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.prompt')}</label>
                <textarea
                  id={promptId}
                  data-autofocus
                  required
                  rows={2}
                  maxLength={300}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={(kind === 'music') ? t('tabletop.prompt_placeholder_music') : t('tabletop.prompt_placeholder')}
                  className='w-full resize-none rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                />
                <p className='mt-1 text-xs text-subtle'>{t('tabletop.generate_hint')}</p>
              </div>
              <div>
                <label htmlFor={durationId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
                  <span>{t('tabletop.duration_seconds')}</span>
                  <span className='font-mono tabular-nums'>{clampedDuration}s</span>
                </label>
                <input
                  id={durationId}
                  type='range'
                  min={minDuration}
                  max={maxDuration}
                  step={1}
                  value={clampedDuration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className='w-full accent-brand-text'
                />
              </div>
            </>
          ) : null}
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.sound_name')}</label>
            <input
              id={nameId}
              data-autofocus={!isGenerating}
              type='text'
              required={!isGenerating}
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Natural 20 Fanfare'
              className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
            />
          </div>
          {(sourceMode === 'file') ? (
            <div>
              <label htmlFor={fileId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.audio_file')}</label>
              <label
                htmlFor={fileId}
                className='flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-line-strong bg-board-well px-3 py-3 text-xs transition-colors hover:border-brand/55'
              >
                <span className='flex min-w-0 items-center gap-2 text-fg'>
                  <Upload aria-hidden className='size-4 shrink-0 text-brand-text'/>
                  <span className='truncate'>{(file) ? file.name : t('tabletop.audio_file')}</span>
                </span>
                {(file) ? (
                  <span className='shrink-0 font-mono text-xs text-muted tabular-nums'>
                    {Math.max(1, Math.round(file.size / 1024))} KB
                  </span>
                ) : null}
              </label>
              <input
                id={fileId}
                type='file'
                accept='audio/*,.ogg,.opus,.mp3,.wav,.flac,.m4a,.webm'
                onChange={(e) => {
                  const chosen = e.target.files?.[0] ?? null;
                  setFile(chosen);
                  if (chosen && !name.trim()) {
                    setName(chosen.name.replace(/\.[^/.]+$/, '').slice(0, 64));
                  }
                }}
                className='sr-only'
              />
              <p className='mt-1.5 text-xs text-subtle'>{t('tabletop.upload_hint')}</p>
            </div>
          ) : (sourceMode === 'url') ? (
            <div>
              <label htmlFor={urlId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.sound_url')}</label>
              <input
                id={urlId}
                type='url'
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder='https://cdn.nsb.gg/...'
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
              <p className='mt-1.5 text-xs text-subtle'>{t('tabletop.sound_url_hint')}</p>
            </div>
          ) : null}
          <div className='grid grid-cols-2 gap-2'>
            <div>
              <label htmlFor={kindId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.kind')}</label>
              <select
                id={kindId}
                value={kind}
                onChange={(e) => handleKindChange(e.target.value as AudioAssetKind)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              >
                <option value='sfx'>{t('tabletop.kind_sfx')}</option>
                <option value='music'>{t('tabletop.kind_music')}</option>
                <option value='ambience'>{t('tabletop.kind_ambience')}</option>
              </select>
            </div>
            <div>
              <label htmlFor={targetId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.save_to')}</label>
              <select
                id={targetId}
                value={target}
                onChange={(e) => setTarget(e.target.value as 'guild' | 'user')}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              >
                <option value='user'>{t('tabletop.scope_user')}</option>
                <option value='guild'>{t('tabletop.scope_guild')}</option>
              </select>
            </div>
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div>
              <label htmlFor={emojiId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={emojiId}
                type='text'
                maxLength={16}
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2'>
              <label htmlFor={volumeId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
                <span>{t('tabletop.default_volume')}</span>
                <span className='font-mono tabular-nums'>{volume}%</span>
              </label>
              <input
                id={volumeId}
                type='range'
                min={0}
                max={150}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className='mt-2 w-full accent-brand-text'
              />
            </div>
          </div>
          {(kind === 'sfx') ? (
            <div className='grid grid-cols-2 gap-2'>
              <div>
                <label htmlFor={overlapId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.overlap')}</label>
                <select
                  id={overlapId}
                  value={overlap}
                  onChange={(e) => setOverlap(e.target.value as AudioAssetOverlap)}
                  className='w-full rounded-lg border border-line bg-deep px-3 py-1.5 text-xs text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                >
                  <option value='polyphonic'>{t('tabletop.overlap_polyphonic')}</option>
                  <option value='retrigger'>{t('tabletop.overlap_retrigger')}</option>
                  <option value='exclusive'>{t('tabletop.overlap_exclusive')}</option>
                </select>
              </div>
              <label className='flex items-end gap-2 pb-1.5 text-xs text-fg'>
                <input
                  type='checkbox'
                  checked={duck}
                  onChange={(e) => setDuck(e.target.checked)}
                  className='rounded border-line-strong bg-deep accent-brand-text'
                />
                <span>{t('tabletop.duck_music')}</span>
              </label>
            </div>
          ) : null}
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !canSubmit} className='btn btn-sm btn-primary'>
            {(pending) ? <Spinner className='size-3.5'/> : null}
            <span>{(pending && isGenerating) ? t('tabletop.generating_sound') : t('common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}

function EditAudioAssetModal({
  asset,
  pending,
  onClose,
  onSubmit,
}: {
  asset: AudioAsset,
  pending: boolean,
  onClose: () => void,
  onSubmit: (body: PatchAudioAssetBody) => Promise<void>,
}) {
  const { t } = useI18n();
  const titleId = useId();
  const nameId = useId();
  const emojiId = useId();
  const volumeId = useId();
  const overlapId = useId();
  const [ name, setName ] = useState(asset.name);
  const [ emoji, setEmoji ] = useState(asset.emoji ?? '');
  const [ volume, setVolume ] = useState(asset.default_volume);
  const [ overlap, setOverlap ] = useState<AudioAssetOverlap>(asset.overlap ?? 'polyphonic');
  const [ duck, setDuck ] = useState(Boolean(asset.duck));
  const [ error, setError ] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || pending) {
      return;
    }
    setError(null);
    try {
      await onSubmit({
        name: name.trim(),
        emoji: emoji.trim() || null,
        default_volume: volume,
        overlap,
        duck,
      });
    } catch (err) {
      setError(errorMessage(err, t('tabletop.error')));
    }
  };

  return (
    <Modal labelledBy={titleId} anchor='top' onClose={() => !pending && onClose()} className='max-w-md'>
      <form onSubmit={(e) => void handleSubmit(e)} className='space-y-4 p-5'>
        <h2 id={titleId} className='pr-8 text-lg font-semibold text-white'>{t('tabletop.edit_sound')}</h2>
        <div className='space-y-3'>
          <div>
            <label htmlFor={nameId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.sound_name')}</label>
            <input
              id={nameId}
              data-autofocus
              type='text'
              required
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
            />
          </div>
          <div className='grid grid-cols-3 gap-2'>
            <div>
              <label htmlFor={emojiId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.emoji')}</label>
              <input
                id={emojiId}
                type='text'
                maxLength={16}
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className='w-full rounded-lg border border-line bg-deep px-3 py-2 text-sm text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
              />
            </div>
            <div className='col-span-2'>
              <label htmlFor={volumeId} className='mb-1 flex justify-between text-xs font-medium text-muted'>
                <span>{t('tabletop.default_volume')}</span>
                <span className='font-mono tabular-nums'>{volume}%</span>
              </label>
              <input
                id={volumeId}
                type='range'
                min={0}
                max={150}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className='mt-2 w-full accent-brand-text'
              />
            </div>
          </div>
          {(asset.kind === 'sfx') ? (
            <div className='grid grid-cols-2 gap-2'>
              <div>
                <label htmlFor={overlapId} className='mb-1 block text-xs font-medium text-muted'>{t('tabletop.overlap')}</label>
                <select
                  id={overlapId}
                  value={overlap}
                  onChange={(e) => setOverlap(e.target.value as AudioAssetOverlap)}
                  className='w-full rounded-lg border border-line bg-deep px-3 py-1.5 text-xs text-fg focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand focus-visible:outline-none'
                >
                  <option value='polyphonic'>{t('tabletop.overlap_polyphonic')}</option>
                  <option value='retrigger'>{t('tabletop.overlap_retrigger')}</option>
                  <option value='exclusive'>{t('tabletop.overlap_exclusive')}</option>
                </select>
              </div>
              <label className='flex items-end gap-2 pb-1.5 text-xs text-fg'>
                <input
                  type='checkbox'
                  checked={duck}
                  onChange={(e) => setDuck(e.target.checked)}
                  className='rounded border-line-strong bg-deep accent-brand-text'
                />
                <span>{t('tabletop.duck_music')}</span>
              </label>
            </div>
          ) : null}
        </div>
        {(error) ? <p role='alert' className='text-xs text-danger-text'>{error}</p> : null}
        <div className='flex justify-end gap-2 pt-1'>
          <button type='button' disabled={pending} onClick={onClose} className='btn btn-sm btn-secondary'>{t('common.cancel')}</button>
          <button type='submit' disabled={pending || !name.trim()} className='btn btn-sm btn-primary'>
            {(pending) ? <Spinner className='size-3.5'/> : null}
            <span>{t('common.save')}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
