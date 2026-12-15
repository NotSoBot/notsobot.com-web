import { RotateCcw, Upload } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';

import { isOwner, useAuth } from '@/auth';
import { useToast } from '@/components/ui/Toast';
import { useI18n } from '@/i18n';
import { GUILD_AUTO_EMBED_SITES, GuildModerationDmFlags, type UserGuild, type UserGuildPatch } from '@/lib/api';
import { errorMessage, useDeleteGuildIconMutation, useGuildMutation, useGuildScope, usePutGuildIconMutation } from '@/lib/api/dashboardQueries';
import { isCustomAssetHash } from '@/lib/discord';

import { GuildIcon } from './GuildIcon';

import { ChoiceSelect } from '../settings/ChoiceSelect';
import {
  AUTO_EMBED_SITE_NAMES,
  DIFFUSION_MODEL_CHOICES,
  LLM_MODEL_CHOICES,
  LOCALE_CHOICES,
  PERSONALITY_MAX,
  POST_GALLERY_CHOICES,
  RESPONSE_DISPLAY_CHOICES,
  SEARCH_PROVIDER_CHOICES,
  TIMEZONE_CHOICES,
} from '../settings/settingsChoices';
import { useMediaFontChoices } from '../fonts/SavedFontsPanel';
import { PersonalityHint } from '../settings/PersonalityHint';
import { useDraft } from '../settings/useDraft';
import { CharCounter, Field, HelpDisclosure, InlineError, Panel, SaveBar, Toggle } from '../ui';
import { banCleanChoices, hiddenModerationMessage, isModerationHidden, useReadOnlyMessage, warningsExpireChoices, warningsWindowChoices } from './guildMeta';
import { PremiumNote } from './MusicSection';
import { useDirtyGroups, type SettingsGroup as ServerSettingsGroup } from './useDirtyGroups';
import { WarningActionsEditor, warningActionsError } from './WarningActionsEditor';
import { WarningAutoEditor, warningAutoError } from './WarningAutoEditor';


// the owner/admin bypass and if prefix commands follow discord's command permissions are changed from the rules panel
type SettingsPatch = Omit<UserGuildPatch, 'prefix_command_permissions' | 'rules_admin_bypass'>;
type Values = Required<{[K in keyof SettingsPatch]: Exclude<SettingsPatch[K], undefined>}>;

// in their own file for the server page's shell, still exported from here for what takes them with the form
// Appeals are saved separately through the Discord administrator endpoint.
type SettingsGroup = Exclude<ServerSettingsGroup, 'appeals'>;
export { useDirtyGroups, type SettingsGroup };

// the title, description and save/fail toasts are `ssettings.<group>.title`, `.description`, `.saved` and `.failed`
const GROUP_ACCENTS: Record<SettingsGroup, string> = {
  general: '#00b0f4',
  ai: '#a855f7',
  moderation: '#ed4245',
  warnings: '#fee75c',
};


// every group's draft starts from all the settings, but only its own fields can be edited, so its patch (`draft.changes`)
// only ever has those
function savedValues(guild: UserGuild): Values {
  return {
    auto_embed: guild.settings.auto_embed ?? [],
    auto_embed_gallery: guild.settings.auto_embed_gallery ?? null,
    auto_embed_members: guild.settings.auto_embed_members ?? true,
    auto_embed_screenshot: guild.settings.auto_embed_screenshot ?? false,
    auto_embed_text: guild.settings.auto_embed_text ?? true,
    game_chat: guild.settings.game_chat,
    game_reactions: guild.settings.game_reactions,
    locale: guild.locale,
    name: guild.custom_name ?? null,
    timezone: guild.timezone,
    ml_llm_personality: guild.settings.ml_llm_personality,
    ml_llm_model: guild.settings.ml_llm_model,
    ml_diffusion_model: guild.settings.ml_diffusion_model,
    media_font: guild.settings.media_font,
    post_gallery: guild.settings.post_gallery ?? null,
    // 0 is "Default (embeds)", which the select shows (and sets) as nothing picked: the same here, or picking another
    // one and then Default again would stay unsaved
    response_display: guild.settings.response_display || null,
    search_provider_images: guild.settings.search_provider_images,
    search_provider_web: guild.settings.search_provider_web,
    ban_clean: guild.settings.ban_clean,
    moderation_dm_disabled: guild.settings.moderation_dm_disabled,
    warnings_window: guild.settings.warnings_window,
    warnings_expire: guild.settings.warnings_expire,
    warnings_actions: guild.settings.warnings_actions ?? [],
    warnings_auto: guild.settings.warnings_auto ?? [],
    warnings_auto_exempt: guild.settings.warnings_auto_exempt ?? null,
  };
}


// the moderation dms in the order they're shown, a toggle each (`ssettings.dm.<key>`)
const MODERATION_DMS = [
  {flag: GuildModerationDmFlags.BAN, key: 'ban'},
  {flag: GuildModerationDmFlags.KICK, key: 'kick'},
  {flag: GuildModerationDmFlags.MUTE, key: 'mute'},
  {flag: GuildModerationDmFlags.WARN, key: 'warn'},
  {flag: GuildModerationDmFlags.AUTOWARN, key: 'autowarn'},
  {flag: GuildModerationDmFlags.DECOY, key: 'decoy'},
] as const;


// the server's response display without "Default (embeds)": not picking one already means that, so it's the empty option
const RESPONSE_DISPLAY_SET_CHOICES = RESPONSE_DISPLAY_CHOICES.filter((choice) => choice.value !== 0);


export function ServerSettingsForm({ guild, group, onDirtyChange }: {guild: UserGuild, group: SettingsGroup, onDirtyChange: (dirty: boolean) => void}) {
  const { t, rich } = useI18n();
  const { user } = useAuth();
  const toast = useToast();
  const editable = guild.editable.settings;
  const readOnlyMessage = useReadOnlyMessage();
  // in the admin server modal the save bar stays where it is, stuck to the bottom it'd sit on the modal's own footer
  const staff = useGuildScope() === 'admin';
  const mutation = useGuildMutation(guild.id);
  const putIconMutation = usePutGuildIconMutation(guild.id);
  const deleteIconMutation = useDeleteGuildIconMutation(guild.id);
  const iconFileRef = useRef<HTMLInputElement>(null);
  const hasCustomIcon = isCustomAssetHash(guild.icon);
  // the server's saved fonts can be its Default Font (staff get them through `/admin/guilds` too)
  const fontChoices = useMediaFontChoices(guild.id, group === 'general');
  const info = {
    title: t(`ssettings.${group}.title`),
    accent: GROUP_ACCENTS[group],
    description: t(`ssettings.${group}.description`),
    saved: t(`ssettings.${group}.saved`),
    failed: t(`ssettings.${group}.failed`),
  };

  const saved = useMemo(() => savedValues(guild), [guild]);
  const draft = useDraft(saved);
  const { values } = draft;
  // `useDraft` compares what an edit holds, so turning an auto-embed site off and on again, or adding and removing a rule,
  // doesn't leave the form unsaved
  const set = draft.set;
  const personality = values.ml_llm_personality ?? '';
  const warningActions = values.warnings_actions ?? [];
  const actionsError = (group === 'warnings') ? warningActionsError(warningActions) : null;
  const warningAuto = values.warnings_auto ?? [];
  const autoError = (group === 'warnings') ? warningAutoError(warningAuto) : null;
  const autoEmbed = values.auto_embed ?? [];
  const banClean = values.ban_clean ?? 0;
  const dmDisabled = values.moderation_dm_disabled ?? 0;
  // an edit the api won't take, said next to its field; Save stays off until it's fixed instead of doing nothing, and
  // the save bar says why (a row only marks its own field once it's been used)
  const invalid = PERSONALITY_MAX < personality.length || !!actionsError || !!autoError;
  const invalidReason = actionsError ?? autoError;
  const code = (chunk: string) => <code className='text-code'>{chunk}</code>;
  // where the form is, for the `data-state` (a failed save stays "error" until it's saved or discarded)
  const formState = (mutation.isPending) ? 'saving' : (!draft.dirty) ? 'clean' : (mutation.isError) ? 'error' : 'dirty';
  // the failed save's error goes with the edits it was for, so editing again later doesn't show it
  const discard = () => {
    draft.reset();
    mutation.reset();
  };

  useEffect(() => {
    onDirtyChange(draft.dirty);
  }, [draft.dirty, onDirtyChange]);
  // Manage Server was lost while editing (the server is fetched again now and then): the edits can't be saved, and the
  // view-only panel would show them as if they were the server's settings
  useEffect(() => {
    if (!editable && !mutation.isPending) {
      draft.reset();
    }
    // when it stops being editable, or once a save that was running then has finished
  }, [editable, mutation.isPending]);
  // leaving the page (e.g. "Discard & leave") drops this form's edits, so it stops counting as dirty; callers pass a
  // new callback every render, so the latest one is read through a ref instead of re-running on each change
  const latestOnDirtyChange = useRef(onDirtyChange);
  latestOnDirtyChange.current = onDirtyChange;
  useEffect(() => () => latestOnDirtyChange.current(false), []);

  // long panels end off screen, so with unsaved edits the bar follows the bottom of the window. The general group's sits
  // below the panels as its own card, so it can follow the whole group
  const below = group === 'general' && !staff;
  const footer = (
    <>
      {(mutation.isError && draft.dirty) ? <InlineError>{errorMessage(mutation.error, info.failed)}</InlineError> : null}
      {(editable) ? (
        <SaveBar
          dirty={draft.dirty}
          pending={mutation.isPending}
          disabled={invalid}
          status={(draft.dirty && invalidReason) ? <span className='text-danger-text'>{invalidReason}</span> : undefined}
          onDiscard={discard}
          standalone={below}
          sticky={!staff}
        />
      ) : null}
    </>
  );

  return (
    <form
      data-state={formState}
      className={(group === 'general') ? 'space-y-4' : undefined}
      onSubmit={(event) => {
        event.preventDefault();
        if (!draft.dirty || mutation.isPending || invalid) {
          return;
        }
        const sent = draft.changes;
        // a promise, not `mutate`'s callbacks: those are dropped once the form unmounts (leaving the page mid-save), and
        // the result is still toasted then
        mutation.mutateAsync({kind: 'settings', patch: sent}).then(
          () => {
            draft.commit(sent);
            toast(info.saved);
          },
          (error) => toast(errorMessage(error, info.failed), 'error'),
        );
      }}
    >
      <Panel
        title={info.title}
        description={info.description}
        readOnly={(editable) ? undefined : readOnlyMessage('settings')}
      >
        <fieldset disabled={!editable} className='grid min-w-0 grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2'>
          {(group === 'general') ? (
            <>
              {(!staff) ? (
                <div className='md:col-span-2 flex flex-col gap-4 rounded-lg border border-line bg-surface-2 p-4 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='flex items-center gap-3.5 min-w-0'>
                    <GuildIcon guild={guild} size={128} className='size-14 shrink-0 text-base'/>
                    <div className='min-w-0'>
                      <p className='text-sm font-medium text-white'>{t('ssettings.appearance.icon')}</p>
                      <p className='mt-0.5 text-xs text-muted'>{t('ssettings.appearance.icon_hint')}</p>
                    </div>
                  </div>
                  <div className='flex flex-wrap items-center gap-2 shrink-0'>
                    <input
                      ref={iconFileRef}
                      type='file'
                      accept='image/png,image/jpeg,image/webp,image/gif'
                      className='sr-only'
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        event.target.value = '';
                        if (!file || !editable) {
                          return;
                        }
                        putIconMutation.mutate(file, {
                          onSuccess: () => toast(t('ssettings.appearance.icon_saved')),
                          onError: (err) => toast(errorMessage(err), 'error'),
                        });
                      }}
                    />
                    <button
                      type='button'
                      disabled={!editable || putIconMutation.isPending || deleteIconMutation.isPending}
                      onClick={() => iconFileRef.current?.click()}
                      className='btn btn-secondary btn-sm min-w-28'
                    >
                      <Upload aria-hidden className='size-4'/>
                      {t(putIconMutation.isPending ? 'ssettings.appearance.uploading_icon' : 'ssettings.appearance.upload_icon')}
                    </button>
                    <button
                      type='button'
                      disabled={!editable || !hasCustomIcon || putIconMutation.isPending || deleteIconMutation.isPending}
                      onClick={() => deleteIconMutation.mutate(undefined, {
                        onSuccess: () => toast(t('ssettings.appearance.icon_reset')),
                        onError: (err) => toast(errorMessage(err), 'error'),
                      })}
                      className='btn btn-ghost btn-sm'
                    >
                      <RotateCcw aria-hidden className='size-4'/>
                      {t('ssettings.appearance.reset_icon')}
                    </button>
                  </div>
                </div>
              ) : null}
              <div className='md:col-span-2'>
                <Field label={t('ssettings.appearance.name')} hint={t('ssettings.appearance.name_hint')}>
                  {(props) => (
                    <input
                      {...props}
                      type='text'
                      value={values.name ?? ''}
                      placeholder={guild.discord?.name || guild.name}
                      onChange={(e) => set('name', e.target.value || null)}
                      className='input'
                      maxLength={100}
                    />
                  )}
                </Field>
              </div>
              <Field label={t('settings.region.language')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('settings.region.auto_language')} choices={LOCALE_CHOICES} value={values.locale} onChange={(value) => set('locale', value)}/>}
              </Field>
              <Field label={t('settings.region.timezone')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('settings.region.no_timezone')} choices={TIMEZONE_CHOICES} value={values.timezone} onChange={(value) => set('timezone', value)}/>}
              </Field>
              {/* nothing to pick between while there's one image model, but a server that has one saved (maybe a
                  retired one) still sees it and can clear it */}
              {(1 < DIFFUSION_MODEL_CHOICES.length || saved.ml_diffusion_model !== null) ? (
                <Field label={t('settings.ai.image_model')}>
                  {(props) => <ChoiceSelect {...props} noneLabel={t('settings.default')} choices={DIFFUSION_MODEL_CHOICES} value={values.ml_diffusion_model} onChange={(value) => set('ml_diffusion_model', value)}/>}
                </Field>
              ) : null}
              <Field label={t('settings.media.font')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('settings.default')} choices={fontChoices} value={values.media_font} onChange={(value) => set('media_font', value)}/>}
              </Field>
              <Field label={t('settings.display.response')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('choice.display.default')} choices={RESPONSE_DISPLAY_SET_CHOICES} value={values.response_display || null} onChange={(value) => set('response_display', value)}/>}
              </Field>
              <Field label={t('settings.display.post_gallery')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('ssettings.post_gallery_default')} choices={POST_GALLERY_CHOICES} value={values.post_gallery} onChange={(value) => set('post_gallery', value)}/>}
              </Field>
              <Field label={t('settings.search.web')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('ssettings.default_ddg')} choices={SEARCH_PROVIDER_CHOICES} value={values.search_provider_web} onChange={(value) => set('search_provider_web', value)}/>}
              </Field>
              <Field label={t('settings.search.images')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('ssettings.default_google')} choices={SEARCH_PROVIDER_CHOICES} value={values.search_provider_images} onChange={(value) => set('search_provider_images', value)}/>}
              </Field>
            </>
          ) : null}
          {(group === 'ai') ? (
            <>
              <Field
                className='md:col-span-2'
                label={t('ssettings.personality')}
                counter={<CharCounter length={personality.length} max={PERSONALITY_MAX}/>}
                hint={<PersonalityHint>{t('ssettings.personality_hint')}</PersonalityHint>}
              >
                {(props) => (
                  <textarea
                    {...props}
                    rows={4}
                    maxLength={PERSONALITY_MAX}
                    className='input resize-y leading-relaxed'
                    value={personality}
                    onChange={(event) => set('ml_llm_personality', event.target.value || null)}
                  />
                )}
              </Field>
              {/* the api answers everyone else with the default model for now (`generate_tag_content`), the setting does nothing for them */}
              {(isOwner(user)) ? (
                <Field label={t('settings.ai.model')}>
                  {(props) => <ChoiceSelect {...props} noneLabel={t('settings.default')} choices={LLM_MODEL_CHOICES} value={values.ml_llm_model} onChange={(value) => set('ml_llm_model', value)}/>}
                </Field>
              ) : null}
            </>
          ) : null}
          {(group === 'moderation') ? (
            <>
              <Field label={t('ssettings.ban_clean')} hint={t('ssettings.ban_clean_hint')}>
                {(props) => <ChoiceSelect {...props} choices={banCleanChoices(banClean)} value={banClean} onChange={(value) => set('ban_clean', value ?? 0)}/>}
              </Field>
              <div className='space-y-3 md:col-span-2'>
                <div>
                  <p className='text-sm font-medium text-fg'>{t('ssettings.dm.label')}</p>
                  <p className='mt-0.5 text-xs text-subtle'>{t('ssettings.dm.hint')}</p>
                </div>
                {MODERATION_DMS.map(({ flag, key }) => (
                  <Toggle
                    key={key}
                    label={t(`ssettings.dm.${key}`)}
                    // the one DM whose name needs explaining
                    description={(key === 'decoy') ? rich('ssettings.dm.decoy_hint', {code}) : undefined}
                    checked={(dmDisabled & flag) !== flag}
                    disabled={!editable}
                    onChange={(value) => set('moderation_dm_disabled', (value) ? (dmDisabled & ~flag) : (dmDisabled | flag))}
                  />
                ))}
              </div>
            </>
          ) : null}
          {(group === 'warnings') ? (
            <>
              <Field label={t('ssettings.window')} hint={t('ssettings.window_hint')}>
                {(props) => <ChoiceSelect {...props} choices={warningsWindowChoices(values.warnings_window)} value={values.warnings_window} onChange={(value) => set('warnings_window', value)}/>}
              </Field>
              <Field label={t('ssettings.expire')} hint={t('ssettings.expire_hint')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('ssettings.never_default')} choices={warningsExpireChoices(values.warnings_expire)} value={values.warnings_expire} onChange={(value) => set('warnings_expire', value)}/>}
              </Field>
              {(isModerationHidden(guild)) ? (
                <p className='text-sm text-subtle md:col-span-2'>{hiddenModerationMessage()}</p>
              ) : (
                <>
                  <WarningActionsEditor
                    value={warningActions}
                    onChange={(value) => set('warnings_actions', value)}
                    disabled={!editable}
                  />
                  <WarningAutoEditor
                    value={warningAuto}
                    onChange={(value) => set('warnings_auto', value)}
                    exempt={values.warnings_auto_exempt}
                    onExemptChange={(value) => set('warnings_auto_exempt', value)}
                    guildId={guild.id}
                    disabled={!editable}
                  />
                </>
              )}
            </>
          ) : null}
        </fieldset>
        {(group === 'general') ? null : footer}
      </Panel>
      {(group === 'general') ? (
        <>
          <Panel
            title={t('ssettings.games.title')}
            description={t('ssettings.games.hint')}
            readOnly={(editable) ? undefined : readOnlyMessage('settings')}
          >
            <div className='space-y-5'>
              <Toggle
                label={t('ssettings.games.chat')}
                buttonClassName='hit-44'
                checked={values.game_chat}
                disabled={!editable}
                onChange={(value) => set('game_chat', value)}
              />
              <Toggle
                label={t('ssettings.games.reactions')}
                buttonClassName='hit-44'
                checked={values.game_reactions}
                disabled={!editable}
                onChange={(value) => set('game_reactions', value)}
              />
            </div>
          </Panel>
          <Panel
            title={t('ssettings.autoembed.title')}
            description={rich('ssettings.autoembed.hint', {code})}
            help={<HelpDisclosure summary={t('sections.how_it_works')}><p>{t('ssettings.autoembed.hint_more')}</p></HelpDisclosure>}
            readOnly={(editable) ? undefined : readOnlyMessage('settings')}
          >
            {/* said before the switches, they can all be on and still do nothing */}
            {(!guild.premium_server) ? (
              <div className='-mt-2 mb-4'>
                <PremiumNote staffText={null}>{t('ssettings.autoembed.premium')}</PremiumNote>
              </div>
            ) : null}
            <fieldset disabled={!editable} className='min-w-0 space-y-3'>
              <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
                <p className='text-sm font-medium text-fg'>{t('ssettings.autoembed.label')}</p>
                {(editable) ? (
                  <div className='flex items-center gap-3 text-xs'>
                    {/* sites this page doesn't list are kept either way, sorted like the api stores them */}
                    <button
                      type='button'
                      className='cursor-pointer text-code hover:underline disabled:cursor-default disabled:text-subtle disabled:no-underline'
                      disabled={GUILD_AUTO_EMBED_SITES.every((site) => autoEmbed.includes(site))}
                      onClick={() => set('auto_embed', [...new Set([...autoEmbed, ...GUILD_AUTO_EMBED_SITES])].sort())}
                    >
                      {t('common.all')}
                    </button>
                    <button
                      type='button'
                      className='cursor-pointer text-code hover:underline disabled:cursor-default disabled:text-subtle disabled:no-underline'
                      disabled={!GUILD_AUTO_EMBED_SITES.some((site) => autoEmbed.includes(site))}
                      onClick={() => set('auto_embed', autoEmbed.filter((site) => !GUILD_AUTO_EMBED_SITES.includes(site)))}
                    >
                      {t('common.none')}
                    </button>
                  </div>
                ) : null}
              </div>
              <div className='grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2'>
                {GUILD_AUTO_EMBED_SITES.map((site) => (
                  <Toggle
                    key={site}
                    label={AUTO_EMBED_SITE_NAMES[site]}
                    checked={autoEmbed.includes(site)}
                    disabled={!editable}
                    // sorted like the api stores them, so turning one off and on again isn't an unsaved change
                    onChange={(value) => set('auto_embed', [...autoEmbed.filter((x) => x !== site), ...(value) ? [site] : []].sort())}
                  />
                ))}
              </div>
              <div className='space-y-3 border-t border-line pt-3'>
                <Toggle
                  label={t('ssettings.autoembed.text')}
                  description={t('ssettings.autoembed.text_hint')}
                  checked={!!values.auto_embed_text}
                  disabled={!editable}
                  onChange={(value) => set('auto_embed_text', value)}
                />
                <Toggle
                  label={t('ssettings.autoembed.screenshot')}
                  description={t('ssettings.autoembed.screenshot_hint')}
                  // it replaces the text reply, so it's shown off (and can't be changed) while the text is off
                  checked={values.auto_embed_screenshot === true && !!values.auto_embed_text}
                  disabled={!editable || !values.auto_embed_text}
                  onChange={(value) => set('auto_embed_screenshot', value)}
                />
              </div>
              <Field label={t('ssettings.autoembed.gallery')} hint={t('ssettings.autoembed.gallery_hint')}>
                {(props) => <ChoiceSelect {...props} noneLabel={t('ssettings.autoembed.gallery_poster')} choices={POST_GALLERY_CHOICES} value={values.auto_embed_gallery} onChange={(value) => set('auto_embed_gallery', value)}/>}
              </Field>
              <div className='border-t border-line pt-3'>
                <Toggle
                  label={t('ssettings.autoembed.members')}
                  description={t('ssettings.autoembed.members_hint')}
                  checked={values.auto_embed_members !== false}
                  disabled={!editable}
                  onChange={(value) => set('auto_embed_members', value)}
                />
              </div>
            </fieldset>
            {(below) ? null : footer}
          </Panel>
          {(below) ? footer : null}
        </>
      ) : null}
    </form>
  );
}
