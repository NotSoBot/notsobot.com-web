import { useQuery } from '@tanstack/react-query';
import { TriangleAlert, Wand2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router';

import { isOwner, useAuth } from '@/auth';
import { formatPrefixCommandsEnd, prefixCommandsEnded } from '@/components/ui/PrefixSunsetNotice';
import { NotSoPremiumIcon } from '@/components/ui/PremiumBadge';
import { Hint } from '@/components/ui/Tooltip';
import { YouTubeVideo } from '@/components/ui/YouTubeVideo';
import { Routes } from '@/config';
import { communityVideoFor } from '@/content/communityVideos';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useI18n } from '@/i18n';
import { CommandTypes, studioApiRequest, type CommandArgChoice, type CommandType } from '@/lib/api';
import { STUDIO_EDITOR_PATH, studioPageUrl } from '@/lib/studio';
import { cn, formatCompact, formatNumber } from '@/lib/utils';

import { CategoryBadge, categoryStyle, commandPremiumTier, CommandName, PremiumBadge } from './CommandCards';
import { CommandPreview } from './CommandPreview';
import { PREFIXES, premiumMeta, ratelimitScopeLabel, sharedRatelimitLabel, SHARED_RATELIMIT_PREFIX, TYPE_LABELS, type Entry, type StatsState } from './commandMeta';


// how many of the other commands in a shared ratelimit are listed, the media one has hundreds
const SHARED_RATELIMIT_SHOWN = 12;


export function CommandDrawer({ entry, type, siblings, entries, totalRanked, stats = 'ready', onSelect, onClose }: {
  entry: Entry,
  // which of the entry's variants is shown (prefix or slash, from the path)
  type: CommandType,
  // the same command's other entries (its context menus)
  siblings: Array<Entry>,
  // all of them, to find the ones sharing this command's ratelimit
  entries: Array<Entry>,
  totalRanked: number,
  // the usage request, its numbers are dashes until it's `ready` (never a 0 nobody counted)
  stats?: StatsState,
  onSelect: (entry: Entry, type?: CommandType) => void,
  onClose: () => void,
}) {
  const { t, rich } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const { metadata } = entry.variants.find((variant) => variant.metadata.type === type) || entry.variants[0];
  const prefix = PREFIXES[metadata.type] ?? '';
  // a video someone made with this command (magik's)
  const fanVideo = communityVideoFor(entry.command.id);

  // the other commands counting toward the same limit, most used first. its other variants and context menus share it
  // too, but those are the same command (the tabs and "also available as")
  const sharedKey = metadata.ratelimits?.find((limit) => limit.key?.startsWith(SHARED_RATELIMIT_PREFIX))?.key ?? null;
  const sharing = useMemo(() => {
    if (!sharedKey) {
      return [];
    }
    return entries
      .filter((other) => other.command.id !== entry.command.id)
      .filter((other) => other.variants.some((variant) => variant.metadata.ratelimits?.some((limit) => limit.key === sharedKey)))
      .sort((a, b) => b.uses - a.uses);
  }, [entries, entry, sharedKey]);

  // Tab stays in the drawer, the page behind it is dimmed
  useFocusTrap(drawerRef);

  // focus in, Escape out, page scroll locked, focus handed back on close
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const { overflow } = document.body.style;
    const { position } = document.documentElement.style;
    document.body.style.overflow = 'hidden';
    // so the dimming can cover the whole page, like `Modal`'s
    document.documentElement.style.position = 'relative';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      document.documentElement.style.position = position;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <>
      {/* part of the page instead of fixed to the window, so it also dims behind iOS Safari's floating toolbar (see `Modal`) */}
      <div aria-hidden className='absolute inset-0 z-50 min-h-lvh animate-fade-in bg-black/60'/>
      <div className='fixed inset-0 z-50'>
        <div aria-hidden className='absolute inset-0' onClick={onClose}/>
        <aside
          ref={drawerRef}
          role='dialog'
          aria-modal='true'
          aria-labelledby='command-drawer-title'
          style={categoryStyle(entry.category)}
          className='absolute inset-y-0 right-0 flex w-full max-w-xl animate-drawer-in flex-col border-l border-line bg-surface shadow-2xl shadow-black/50'
        >
          <header className='relative border-b border-line p-5'>
            <div className='mb-3 flex items-center justify-between gap-3'>
              <div className='flex flex-wrap items-center gap-2'>
                <CategoryBadge category={entry.category}/>
                {(entry.variants.length === 1) ? (
                  <span className='rounded bg-surface-3 px-2 py-0.5 text-xs text-muted'>{t(TYPE_LABELS[metadata.type])}</span>
                ) : null}
                <PremiumBadge premium={metadata.premium} className='px-2'/>
                {(metadata.dmable) ? <span className='rounded bg-success/15 px-2 py-0.5 text-xs font-medium text-success-text'>{t('commands.dms')}</span> : null}
              </div>
              <button ref={closeRef} type='button' aria-label={t('common.close')} onClick={onClose} className='btn btn-ghost -mr-2 p-2'>
                <X className='size-5'/>
              </button>
            </div>
            {(entry.variants.length > 1) ? (
              <VariantTabs entry={entry} type={metadata.type} showUses={stats === 'ready'} onSelect={(value) => onSelect(entry, value)}/>
            ) : null}
            <h2 id='command-drawer-title'>
              <CommandName type={metadata.type} name={metadata.name} className='text-2xl font-semibold text-white'/>
            </h2>
            <p className='mt-2 text-muted'>{metadata.description || t('commands.no_description')}</p>
            {(metadata.type === CommandTypes.PREFIXED) ? (
              <PrefixEndingNote entry={entry} name={metadata.name} onSelect={(value) => onSelect(entry, value)}/>
            ) : null}
            {(metadata.premium) ? (
              <div className={cn(
                'mt-3 flex items-start gap-2.5 rounded-md border px-3 py-2.5 text-sm',
                (commandPremiumTier(metadata.premium) === 'plus') ? 'border-code/30 bg-code/10' : 'border-line-strong bg-surface-2',
              )}>
                <NotSoPremiumIcon tier={commandPremiumTier(metadata.premium)} className='mt-0.5 size-4'/>
                <p className='text-muted'>
                  <span className='font-medium text-white'>{t(premiumMeta(metadata.premium).label)}.</span>{' '}
                  {t(premiumMeta(metadata.premium).description)}{' '}
                  <Link
                    to={Routes.PREMIUM}
                    className={cn(
                      'font-medium hover:underline',
                      (commandPremiumTier(metadata.premium) === 'plus') ? 'text-code' : 'text-fg',
                    )}
                  >
                    {t('commands.drawer.see_premium')}
                  </Link>
                </p>
              </div>
            ) : null}

            <TryInEditor commandId={entry.command.id} name={metadata.name}/>

            <dl className='mt-4 grid grid-cols-2 gap-2'>
              <div className='rounded-md bg-deep px-3 py-2'>
                <dt className='text-xs text-muted'>{t('commands.drawer.uses')}</dt>
                <dd className='text-lg font-semibold text-white tabular-nums'>{(stats === 'ready') ? formatNumber(entry.uses) : '—'}</dd>
              </div>
              <div className='rounded-md bg-deep px-3 py-2'>
                <dt className='text-xs text-muted'>{t('commands.drawer.popularity')}</dt>
                <dd className='text-lg font-semibold text-white tabular-nums'>
                  {(entry.rank) ? <>#{entry.rank} <span className='text-sm font-normal text-subtle'>{t('commands.drawer.rank_of', {total: totalRanked})}</span></> : '—'}
                </dd>
              </div>
            </dl>
          </header>

          <div className='flex-1 space-y-5 overflow-y-auto p-5'>
            {(metadata.usage) ? (
              <Section title={t('commands.drawer.usage')}>
                <code className='code-block'>{prefix}{metadata.name} {metadata.usage}</code>
              </Section>
            ) : null}

            {(entry.command.media.length) ? (
              <Section title={t('commands.drawer.preview')}>
                {/* the example is written for the prefixed command, whichever type this entry is. shown as a mention,
                    which keeps working after prefix commands end */}
                <CommandPreview
                  command={entry.command}
                  example={(entry.command.preview_example) ? `${PREFIXES[CommandTypes.MENTION]}${entry.command.preview_example}` : null}
                />
              </Section>
            ) : null}

            {(fanVideo) ? (
              <Section title={t('commands.drawer.fan_video')}>
                <YouTubeVideo videoId={fanVideo.id} title={fanVideo.title} poster={fanVideo.poster}/>
                <p className='mt-2 text-sm text-muted'>
                  {rich(
                    'commands.drawer.fan_video_credit',
                    {
                      author: (chunk) => (
                        <a href={fanVideo.authorUrl} target='_blank' rel='noopener noreferrer' className='font-medium text-fg hover:text-white hover:underline'>
                          {chunk}
                        </a>
                      ),
                    },
                    {author: fanVideo.author, title: fanVideo.title, year: fanVideo.year},
                  )}
                </p>
              </Section>
            ) : null}

            {(metadata.examples.length) ? (
              <Section title={t('commands.drawer.examples')}>
                <div className='space-y-1'>
                  {metadata.examples.map((example, i) => <code key={i} className='code-block'>{prefix}{example}</code>)}
                </div>
              </Section>
            ) : null}

            {(metadata.args?.length) ? (
              <Section title={t('commands.drawer.arguments')}>
                <div className='space-y-2'>
                  {metadata.args.map((arg) => (
                    <div key={arg.name} className='rounded bg-deep px-3 py-2'>
                      <span className='font-mono text-sm text-code'>{arg.prefix}{arg.name}</span>
                      {(arg.aliases.length) ? (
                        <span className='ml-2 font-mono text-xs text-subtle'>({arg.aliases.map((alias) => `${arg.prefix}${alias}`).join(', ')})</span>
                      ) : null}
                      {(arg.required) ? <span className='ml-2 rounded bg-warning/15 px-1.5 py-0.5 text-xs font-medium text-warning-text'>{t('commands.drawer.required')}</span> : null}
                      {(arg.description) ? <p className='mt-1 text-sm text-muted'>{arg.description}</p> : null}
                      {(arg.choices?.length) ? <ArgChoices choices={arg.choices}/> : null}
                    </div>
                  ))}
                </div>
              </Section>
            ) : null}

            {(metadata.aliases.length) ? (
              <Section title={t('commands.drawer.aliases')}>
                <div className='flex flex-wrap gap-2'>
                  {metadata.aliases.map((alias) => <span key={alias} className='rounded bg-surface-3 px-2.5 py-1 font-mono text-sm text-fg'>{prefix}{alias}</span>)}
                </div>
              </Section>
            ) : null}

            {(siblings.length) ? (
              <Section title={t('commands.drawer.also_as')}>
                <div className='flex flex-wrap gap-2'>
                  {siblings.map((sibling) => (
                    <button
                      key={sibling.key}
                      type='button'
                      onClick={() => onSelect(sibling)}
                      className='flex cursor-pointer items-center gap-2 rounded-md border border-line bg-deep px-3 py-1.5 text-sm transition-colors hover:border-[var(--cat)]'
                    >
                      <CommandName type={sibling.metadata.type} name={sibling.metadata.name} className='text-white'/>
                      <span className='text-xs text-subtle'>{t(TYPE_LABELS[sibling.metadata.type])}</span>
                    </button>
                  ))}
                </div>
              </Section>
            ) : null}

            {(metadata.ratelimits?.length) ? (
              <Section title={t('commands.drawer.ratelimits')}>
                <ul className='flex flex-wrap gap-2'>
                  {metadata.ratelimits.map((limit, i) => {
                    const scope = ratelimitScopeLabel(limit.type);
                    return (
                      <li key={i} className='rounded bg-surface-3 px-2.5 py-1 text-sm text-fg'>
                        {t('commands.drawer.ratelimit', {limit: limit.limit, seconds: limit.duration / 1000})} <span className='text-subtle'>• {(scope) ? t(scope) : limit.type}</span>
                      </li>
                    );
                  })}
                </ul>
                {(sharedKey) ? (
                  <div className='mt-2 rounded-md bg-deep px-3 py-2.5 text-sm'>
                    <p className='text-muted'>
                      <span className='font-medium text-white'>{t('commands.drawer.ratelimit_shared', {group: t(sharedRatelimitLabel(sharedKey))})}</span>{' '}
                      {t('commands.drawer.ratelimit_shared_description')}
                    </p>
                    {(sharing.length) ? (
                      <div className='mt-2 flex flex-wrap items-center gap-1.5'>
                        {sharing.slice(0, SHARED_RATELIMIT_SHOWN).map((other) => (
                          <button
                            key={other.key}
                            type='button'
                            onClick={() => onSelect(other)}
                            className='cursor-pointer rounded border border-line bg-surface px-2 py-0.5 text-xs transition-colors hover:border-[var(--cat)]'
                          >
                            <CommandName type={other.metadata.type} name={other.metadata.name} className='text-fg'/>
                          </button>
                        ))}
                        {(SHARED_RATELIMIT_SHOWN < sharing.length) ? (
                          <span className='text-xs text-subtle'>{t('commands.drawer.ratelimit_shared_more', {count: formatNumber(sharing.length - SHARED_RATELIMIT_SHOWN)})}</span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </Section>
            ) : null}

            {(metadata.credits?.length) ? (
              <Section title={t('commands.drawer.credits')}>
                <div className='flex flex-wrap gap-2'>
                  {metadata.credits.map((credit) => (
                    <span key={credit.id || credit.name} className='flex overflow-hidden rounded bg-surface-3 text-sm'>
                      {(credit.id) ? (
                        <a
                          href={`https://discord.com/users/${credit.id}`}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='px-2.5 py-1 text-fg transition-colors hover:text-white'
                        >
                          {credit.name}
                        </a>
                      ) : (
                        <span className='px-2.5 py-1 text-fg'>{credit.name}</span>
                      )}
                      {(credit.url) ? (
                        <a
                          href={credit.url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='border-l border-line px-2.5 py-1 text-subtle transition-colors hover:text-white'
                        >
                          {new URL(credit.url).hostname}
                        </a>
                      ) : null}
                    </span>
                  ))}
                </div>
              </Section>
            ) : null}
          </div>
        </aside>
      </div>
    </>,
    document.body,
  );
}


// on the prefix tab: when prefix commands end, and the slash command (a button to its tab) or mention to use instead
function PrefixEndingNote({ entry, name, onSelect }: {entry: Entry, name: string, onSelect: (type: CommandType) => void}) {
  const { t, rich } = useI18n();
  const date = formatPrefixCommandsEnd();
  const slash = entry.variants.find((variant) => variant.metadata.type === CommandTypes.APPLICATION_SLASH)?.metadata;
  const mention = `${PREFIXES[CommandTypes.MENTION]}${name}`;
  const code = (chunk: string) => <code className='font-mono text-code'>{chunk}</code>;
  return (
    <div className='mt-3 flex items-start gap-2.5 rounded-md border border-warning/30 bg-warning/10 px-3 py-2.5 text-sm'>
      <TriangleAlert aria-hidden className='mt-0.5 size-4 shrink-0 text-warning-text'/>
      <p className='text-muted'>
        <span className='font-medium text-white'>{t((prefixCommandsEnded()) ? 'ui.prefix_sunset.title_ended' : 'ui.prefix_sunset.title', {date})}.</span>{' '}
        {(slash) ? rich('commands.drawer.prefix_instead', {
          code,
          slash: (chunk) => (
            <button type='button' onClick={() => onSelect(CommandTypes.APPLICATION_SLASH)} className='cursor-pointer font-mono text-code hover:underline'>
              {chunk}
            </button>
          ),
        }, {mention, slash: `${PREFIXES[CommandTypes.APPLICATION_SLASH]}${slash.name}`}) : rich('commands.drawer.prefix_instead_mention', {code}, {mention})}
      </p>
    </div>
  );
}


// prefix and slash share the drawer: one tab each with its own uses (the stats above add them up)
function VariantTabs({ entry, type, showUses, onSelect }: {entry: Entry, type: CommandType, showUses: boolean, onSelect: (type: CommandType) => void}) {
  const { t } = useI18n();
  return (
    <div role='tablist' aria-label={t('commands.type_label')} className='mb-3 flex w-fit rounded-lg border border-line bg-deep p-1'>
      {entry.variants.map((variant) => {
        const selected = variant.metadata.type === type;
        return (
          <button
            key={variant.metadata.type}
            type='button'
            role='tab'
            aria-selected={selected}
            onClick={() => onSelect(variant.metadata.type)}
            className={cn(
              'flex cursor-pointer items-baseline gap-2 rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors',
              selected ? 'bg-surface-3 text-white shadow-sm' : 'text-muted hover:text-white',
            )}
          >
            {t(TYPE_LABELS[variant.metadata.type])}
            {/* a tab is a button, so no ⓘ in it: the `/wk` says what the number is where there's no hover */}
            {(showUses) ? (
              <Hint text={`${formatNumber(variant.uses)} ${t('commands.uses_this_week')}`} className='text-xs text-subtle tabular-nums'>
                {formatCompact(variant.uses)}{t('commands.per_week')}
              </Hint>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}


function Section({ title, children }: {title: string, children: ReactNode}) {
  return (
    <section>
      <h3 className='section-label mb-2'>{title}</h3>
      {children}
    </section>
  );
}

// the values a `oneOf` arg takes, by the label people type (extensions, model names), deduped since some share one (mp3)
function ArgChoices({ choices }: {choices: Array<CommandArgChoice>}) {
  const labels = new Map<string, Array<string>>();
  for (const choice of choices) {
    const label = choice.description || choice.value;
    labels.set(label, [...(labels.get(label) ?? []), choice.value]);
  }
  return (
    <div className='mt-2 flex flex-wrap gap-1.5'>
      {Array.from(labels).map(([label, values]) => (
        <span
          key={label}
          className='rounded bg-surface-3 px-2 py-0.5 font-mono text-xs text-fg'
          title={(values.length > 1 || values[0] !== label) ? values.join(', ') : undefined}
        >
          {label}
        </span>
      ))}
    </div>
  );
}


// "Try it in the editor": a command the web editor (on notsostudio.com) has as an effect (it goes on whatever they
// pick) or a generator (its dialog opens). Only while the editor is open to everyone (`GET /editor/effects`'s `access`
// on the api's studio surface, owners always)
function TryInEditor({ commandId, name }: {commandId: string, name: string}) {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ['studio', 'editor', 'effects', 'targets'],
    queryFn: ({ signal }) => studioApiRequest<{access: 'everyone' | 'owners', effects: Array<{id: string, command_id: string | null}>, generators?: Array<{id: string, command_id: string | null}>}>('/editor/effects', {auth: false, signal}),
    staleTime: 5 * 60 * 1000,
  });
  const data = query.data;
  if (!data || (data.access !== 'everyone' && !isOwner(user))) {
    return null;
  }
  const effect = data.effects.find((item) => item.command_id === commandId);
  const generator = (effect) ? null : data.generators?.find((item) => item.command_id === commandId);
  if (!effect && !generator) {
    return null;
  }
  const editorUrl = studioPageUrl(STUDIO_EDITOR_PATH, language);
  const href = (effect) ? `${editorUrl}?effect=${encodeURIComponent(effect.id)}` : `${editorUrl}?generator=${encodeURIComponent(generator!.id)}`;
  return (
    <div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-brand/30 bg-brand/10 px-3 py-2.5'>
      <Wand2 aria-hidden className='size-4 shrink-0 text-brand-text'/>
      <p className='min-w-0 flex-1 text-sm text-muted'>{t('commands.drawer.try_hint', {name})}</p>
      <a href={href} className='btn btn-primary min-h-9 px-3 text-sm'>
        {(effect) ? t('commands.drawer.try_editor') : t('commands.drawer.try_generator')}
      </a>
    </div>
  );
}
