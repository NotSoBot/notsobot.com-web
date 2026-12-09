import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import notSoLogo from '@/assets/logos/NotSoLogo.svg';
import { Markdown } from '@/components/ui/Markdown';
import { useI18n } from '@/i18n';
import {
  formatDiscordTimestamp,
  type SandboxComponent,
  type SandboxContext,
  type SandboxEmbed,
  type SandboxFile,
  type SandboxResult,
} from '@/lib/tagscript';
import { cn, formatNumber } from '@/lib/utils';

function formatDiscordText(text: string, ctx: SandboxContext): string {
  return text
    .replace(/<@!?(\d+)>/g, (_, id: string) => {
      if (id === ctx.user.id) return `\`@${ctx.user.nick || ctx.user.username}\``;
      if (id === ctx.message.replyUserId) return `\`@reply-user\``;
      return `\`@${id}\``;
    })
    .replace(/<#(\d+)>/g, (_, id: string) => {
      if (id === ctx.channel.id) return `\`#${ctx.channel.name}\``;
      return `\`#${id}\``;
    })
    .replace(/<@&(\d+)>/g, (_, id: string) => {
      if (id === ctx.roleId) return `\`@${ctx.roleName}\``;
      return `\`@role-${id}\``;
    })
    .replace(/<t:(-?\d+)(?::([tTdDfFsSR]))?>/g, (_, sec: string, style?: string) => {
      return `\`${formatDiscordTimestamp(Number(sec), style)}\``;
    });
}

function colorHex(color?: number): string {
  if (color === undefined || Number.isNaN(color)) {
    return '#4e5058';
  }
  return `#${Math.max(0, Math.min(0xFFFFFF, color)).toString(16).padStart(6, '0')}`;
}

export function DiscordPreview({
  result,
  ready = true,
  context,
  argsString,
  hasInteraction,
  onRunComponent,
  onSimulateTimeout,
  onResetInteraction,
  onOpenMocks,
}: {
  result: SandboxResult,
  ready?: boolean,
  context: SandboxContext,
  argsString: string,
  hasInteraction: boolean,
  onRunComponent: (runCode: string, values?: Array<string>) => void,
  onSimulateTimeout: (timeoutCode: string) => void,
  onResetInteraction: () => void,
  onOpenMocks: () => void,
}) {
  const { t } = useI18n();
  const [ pageIndex, setPageIndex ] = useState(0);

  useEffect(() => {
    setPageIndex(0);
  }, [result.pages]);

  const hasPages = 0 < result.pages.length;
  const clampedPage = hasPages ? Math.min(pageIndex, result.pages.length - 1) : 0;
  const activePage = hasPages ? result.pages[clampedPage] : null;

  const displayText = activePage?.content ?? result.text;
  const displayEmbeds = activePage?.embeds ?? result.embeds;
  const displayComponents = activePage?.components ?? result.components?.components ?? [];
  const hasAnything = Boolean(
    displayText ||
    displayEmbeds.length ||
    displayComponents.length ||
    result.files.length,
  );

  const invokedCommand = `${context.prefix}tag ${context.tag.name}${argsString ? ` ${argsString}` : ''}`;

  return (
    <div className='space-y-3'>
      {(result.notices.length) ? (
        <div className='flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brand/35 bg-brand/10 px-3 py-2 text-xs text-fg'>
          <div className='flex min-w-0 items-start gap-2'>
            <Info aria-hidden className='mt-0.5 size-4 shrink-0 text-brand-text'/>
            <div>
              <span className='font-semibold text-white'>{t('sandbox.preview_simulated_title')}:</span>{' '}
              <span className='text-muted'>
                {result.notices.map((n) => `{${n.fn}}`).join(', ')}
              </span>
            </div>
          </div>
          <button
            type='button'
            onClick={onOpenMocks}
            className='inline-flex h-7 shrink-0 cursor-pointer items-center rounded-md border border-line-strong bg-surface-2 px-2.5 text-xs font-medium text-fg transition-colors hover:bg-surface-3'
          >
            {t('sandbox.preview_configure_mocks')}
          </button>
        </div>
      ) : null}

      <div className='overflow-hidden rounded-lg border border-[#232428] bg-[#313338] font-sans'>
        {/* Channel Header */}
        <div className='flex h-10 items-center justify-between gap-2 border-b border-[#26272d] bg-[#313338] px-3.5'>
          <div className='flex min-w-0 items-center gap-2'>
            <span className='font-mono text-base text-[#80848e]' aria-hidden>#</span>
            <span className='truncate text-sm font-semibold text-[#f2f3f5]'>
              {context.server.isDm ? `@${context.user.username}` : context.channel.name}
            </span>
          </div>
          <div className='flex items-center gap-1.5'>
            {(hasInteraction) ? (
              <button
                type='button'
                onClick={onResetInteraction}
                className='inline-flex h-7 cursor-pointer items-center gap-1 rounded bg-[#2b2d31] px-2 text-xs font-medium text-[#dbdee1] transition-colors hover:bg-[#3f4147]'
              >
                <RotateCcw aria-hidden className='size-3'/>
                {t('sandbox.preview_reset_interaction')}
              </button>
            ) : null}
            {(result.components?.onTimeout) ? (
              <button
                type='button'
                onClick={() => onSimulateTimeout(result.components!.onTimeout!)}
                className='inline-flex h-7 cursor-pointer items-center gap-1 rounded bg-[#2b2d31] px-2 text-xs font-medium text-[#dbdee1] transition-colors hover:bg-[#3f4147]'
              >
                <Clock aria-hidden className='size-3'/>
                {t('sandbox.preview_simulate_timeout')}
              </button>
            ) : null}
          </div>
        </div>

        {/* Message stream */}
        <div className='space-y-4 p-4'>
          {/* Invoking user command */}
          <div className='flex items-start gap-3'>
            <img
              src={context.user.avatarUrl}
              alt=''
              className='mt-0.5 size-9 shrink-0 rounded-full bg-[#2b2d31] object-cover'
            />
            <div className='min-w-0 flex-1'>
              <div className='flex flex-wrap items-baseline gap-2'>
                <span className='text-sm font-semibold text-[#f2f3f5]'>
                  {context.user.nick || context.user.username}
                </span>
                <span className='text-xs text-[#949ba4]'>Today at {new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
              </div>
              <p className='mt-0.5 font-mono text-xs break-words text-[#dbdee1]'>{invokedCommand}</p>
            </div>
          </div>

          {/* NotSoBot reply */}
          <div className='flex items-start gap-3'>
            <img
              src={notSoLogo}
              alt=''
              className='mt-0.5 size-9 shrink-0 rounded-full bg-[#1e1f22] p-1 object-contain'
            />
            <div className='min-w-0 flex-1 space-y-2'>
              <div className='flex flex-wrap items-center gap-1.5'>
                <span className='text-sm font-semibold text-white'>NotSoBot</span>
                <span className='rounded bg-[#5865f2] px-1.5 py-0.5 text-xs leading-none font-semibold text-white'>
                  {t('sandbox.preview_app_badge')}
                </span>
                <span className='text-xs text-[#949ba4]'>
                  {result.usage.durationMs.toFixed(1)} ms
                </span>
                {(result.exited) ? (
                  <span className='rounded bg-warning/20 px-1.5 py-0.5 text-xs font-medium text-warning-text'>
                    {t(result.exitedSilent ? 'sandbox.preview_exited_silent' : 'sandbox.preview_exited')}
                  </span>
                ) : null}
              </div>

              {(result.error) ? (
                <div className='rounded-md border border-danger/50 bg-danger/15 px-3 py-2 text-sm text-danger-text'>
                  <div className='mb-0.5 flex items-center gap-1.5 font-semibold'>
                    <AlertTriangle aria-hidden className='size-4'/>
                    {t('sandbox.preview_error_title')}
                  </div>
                  <p className='font-mono text-xs break-words'>{result.error}</p>
                </div>
              ) : null}

              {(displayText) ? (
                <Markdown
                  text={formatDiscordText(displayText, context)}
                  className='text-sm leading-relaxed text-[#dbdee1]'
                />
              ) : null}

              {(displayEmbeds.map((embed, i) => (
                <DiscordEmbedCard key={i} embed={embed} context={context}/>
              )))}

              {(displayComponents.length > 0) ? (
                <div className='space-y-2'>
                  {displayComponents.map((component, i) => (
                    <DiscordComponentNode
                      key={i}
                      component={component}
                      context={context}
                      onRunComponent={onRunComponent}
                    />
                  ))}
                  <p className='text-xs text-[#949ba4]'>{t('sandbox.preview_interaction_hint')}</p>
                </div>
              ) : null}

              {(result.files.length > 0) ? (
                <div className='space-y-2'>
                  {result.files.map((file, i) => (
                    <DiscordFileCard key={`${file.filename}-${i}`} file={file}/>
                  ))}
                </div>
              ) : null}

              {(hasPages) ? (
                <div className='flex items-center gap-2 pt-1'>
                  <button
                    type='button'
                    onClick={() => setPageIndex((p) => (p - 1 + result.pages.length) % result.pages.length)}
                    aria-label={t('sandbox.preview_prev_page')}
                    className='inline-flex cursor-pointer items-center rounded bg-[#4e5058] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#6d6f78]'
                  >
                    <ChevronLeft aria-hidden className='size-3.5'/>
                  </button>
                  <span className='text-xs text-[#dbdee1] tabular-nums'>
                    {t('sandbox.preview_page_counter', {current: clampedPage + 1, total: result.pages.length})}
                  </span>
                  <button
                    type='button'
                    onClick={() => setPageIndex((p) => (p + 1) % result.pages.length)}
                    aria-label={t('sandbox.preview_next_page')}
                    className='inline-flex cursor-pointer items-center rounded bg-[#4e5058] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#6d6f78]'
                  >
                    <ChevronRight aria-hidden className='size-3.5'/>
                  </button>
                </div>
              ) : null}

              {(ready && !result.error && !hasAnything) ? (
                <p className='text-sm text-[#949ba4] italic'>{t('sandbox.preview_empty')}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiscordEmbedCard({ embed, context }: {embed: SandboxEmbed, context: SandboxContext}) {
  return (
    <div
      className='max-w-[520px] rounded bg-[#2b2d31] p-3.5 text-sm'
      style={{borderLeft: `4px solid ${colorHex(embed.color)}`}}
    >
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1 space-y-2'>
          {(embed.author) ? (
            <div className='flex items-center gap-2 text-xs font-semibold text-white'>
              {(embed.author.icon_url) ? (
                <img src={embed.author.icon_url} alt='' className='size-5 rounded-full object-cover'/>
              ) : null}
              <span>{embed.author.name}</span>
            </div>
          ) : null}

          {(embed.title) ? (
            <div className='font-semibold text-white'>
              {(embed.url) ? (
                <a href={embed.url} target='_blank' rel='noreferrer noopener' className='text-[#00a8fc] hover:underline'>
                  {embed.title}
                </a>
              ) : embed.title}
            </div>
          ) : null}

          {(embed.description) ? (
            <Markdown
              text={formatDiscordText(embed.description, context)}
              className='text-sm leading-relaxed text-[#dbdee1]'
            />
          ) : null}

          {(embed.fields?.length) ? (
            <div className='grid grid-cols-12 gap-x-3 gap-y-2 pt-1'>
              {embed.fields.map((field, i) => (
                <div key={i} className={field.inline ? 'col-span-12 sm:col-span-4' : 'col-span-12'}>
                  <div className='text-xs font-semibold text-white'>{field.name}</div>
                  <Markdown
                    text={formatDiscordText(field.value, context)}
                    className='mt-0.5 text-xs text-[#dbdee1]'
                  />
                </div>
              ))}
            </div>
          ) : null}

          {(embed.image?.url) ? (
            <img
              src={embed.image.url}
              alt=''
              className='mt-2 max-h-64 rounded object-contain'
            />
          ) : null}

          {(embed.footer || embed.timestamp) ? (
            <div className='flex flex-wrap items-center gap-1.5 pt-1 text-xs text-[#b5bac1]'>
              {(embed.footer?.icon_url) ? (
                <img src={embed.footer.icon_url} alt='' className='size-4 rounded-full object-cover'/>
              ) : null}
              {(embed.footer?.text) ? <span>{embed.footer.text}</span> : null}
              {(embed.footer?.text && embed.timestamp) ? <span aria-hidden>•</span> : null}
              {(embed.timestamp) ? <span>{new Date(embed.timestamp).toLocaleString()}</span> : null}
            </div>
          ) : null}
        </div>

        {(embed.thumbnail?.url) ? (
          <img
            src={embed.thumbnail.url}
            alt=''
            className='size-16 shrink-0 rounded object-cover'
          />
        ) : null}
      </div>
    </div>
  );
}

const BUTTON_STYLE_CLASSES: Record<number, string> = {
  1: 'bg-[#5865f2] hover:bg-[#4752c4] text-white',
  2: 'bg-[#4e5058] hover:bg-[#6d6f78] text-white',
  3: 'bg-[#248046] hover:bg-[#1a6334] text-white',
  4: 'bg-[#da373c] hover:bg-[#a12828] text-white',
  5: 'bg-[#4e5058] hover:bg-[#6d6f78] text-white',
};

function DiscordComponentNode({
  component,
  context,
  onRunComponent,
}: {
  component: SandboxComponent,
  context: SandboxContext,
  onRunComponent: (runCode: string, values?: Array<string>) => void,
}) {
  switch (component.type) {
    case 1: // ACTION_ROW
      return (
        <div className='flex flex-wrap items-center gap-2'>
          {(component.components ?? []).map((child: SandboxComponent, i: number) => (
            <DiscordComponentNode key={i} component={child} context={context} onRunComponent={onRunComponent}/>
          ))}
        </div>
      );
    case 2: { // BUTTON
      const styleClass = BUTTON_STYLE_CLASSES[component.style ?? 1] ?? BUTTON_STYLE_CLASSES[1];
      const content = (
        <>
          {(component.emoji?.name) ? <span>{component.emoji.name}</span> : null}
          {(component.label) ? <span>{component.label}</span> : null}
          {(component.url) ? <ExternalLink aria-hidden className='size-3.5'/> : null}
        </>
      );
      if (component.url) {
        return (
          <a
            href={component.url}
            target='_blank'
            rel='noreferrer noopener'
            className={cn('inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors', styleClass)}
          >
            {content}
          </a>
        );
      }
      return (
        <button
          type='button'
          disabled={Boolean(component.disabled)}
          onClick={() => {
            if (component.run) {
              onRunComponent(component.run);
            }
          }}
          className={cn(
            'inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
            styleClass,
          )}
        >
          {content}
        </button>
      );
    }
    case 3: // SELECT_MENU
      return (
        <select
          aria-label={component.placeholder || 'Select an option'}
          defaultValue=''
          onChange={(e) => {
            const val = e.target.value;
            if (val && component.run) {
              onRunComponent(component.run, [val]);
            }
          }}
          className='w-full max-w-sm cursor-pointer rounded border border-[#1e1f22] bg-[#1e1f22] px-3 py-2 text-xs text-[#dbdee1] outline-none focus:border-brand'
        >
          <option value='' disabled>{component.placeholder || 'Make a selection…'}</option>
          {(component.options ?? []).map((opt: any) => (
            <option key={opt.value} value={opt.value}>
              {opt.emoji?.name ? `${opt.emoji.name} ` : ''}{opt.label}{opt.description ? ` — ${opt.description}` : ''}
            </option>
          ))}
        </select>
      );
    case 9: // SECTION
      return (
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0 flex-1 space-y-1'>
            {(component.components ?? []).map((child: SandboxComponent, i: number) => (
              <DiscordComponentNode key={i} component={child} context={context} onRunComponent={onRunComponent}/>
            ))}
          </div>
          {(component.accessory) ? (
            <div className='shrink-0'>
              <DiscordComponentNode component={component.accessory} context={context} onRunComponent={onRunComponent}/>
            </div>
          ) : null}
        </div>
      );
    case 10: // TEXT_DISPLAY
      return (
        <Markdown
          text={formatDiscordText(String(component.content ?? ''), context)}
          className='text-sm text-[#dbdee1]'
        />
      );
    case 11: // THUMBNAIL
      return (
        <img
          src={component.media?.url}
          alt={component.description || ''}
          className='size-16 rounded object-cover'
        />
      );
    case 12: // MEDIA_GALLERY
      return (
        <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
          {(component.items ?? []).map((item: any, i: number) => (
            <img
              key={i}
              src={item.media?.url}
              alt={item.description || ''}
              className='max-h-36 w-full rounded bg-[#1e1f22] object-cover'
            />
          ))}
        </div>
      );
    case 13: // FILE
      return (
        <div className='flex items-center gap-2 rounded border border-[#1e1f22] bg-[#1e1f22] px-3 py-2 text-xs text-[#dbdee1]'>
          <FileText aria-hidden className='size-4 text-[#949ba4]'/>
          <span className='truncate font-mono'>{component.file?.url}</span>
        </div>
      );
    case 14: // SEPARATOR
      return (
        <div className={component.spacing === 2 ? 'py-2' : 'py-1'}>
          {(component.divider !== false) ? <hr className='border-[#3f4147]'/> : null}
        </div>
      );
    case 17: // CONTAINER
      return (
        <div
          className='max-w-[520px] space-y-2.5 rounded-lg bg-[#2b2d31] p-3.5'
          style={component.accent_color !== undefined ? {borderLeft: `4px solid ${colorHex(component.accent_color)}`} : undefined}
        >
          {(component.components ?? []).map((child: SandboxComponent, i: number) => (
            <DiscordComponentNode key={i} component={child} context={context} onRunComponent={onRunComponent}/>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function DiscordFileCard({ file }: {file: SandboxFile}) {
  const { t } = useI18n();
  const [ revealed, setRevealed ] = useState(!file.spoiler);

  return (
    <div className='max-w-[520px] rounded-md border border-[#1e1f22] bg-[#2b2d31] p-3 text-xs'>
      <div className='flex items-center justify-between gap-2'>
        <div className='flex min-w-0 items-center gap-2'>
          <FileText aria-hidden className='size-4 shrink-0 text-[#949ba4]'/>
          <span className='truncate font-mono font-medium text-[#00a8fc]'>{file.filename}</span>
          {(0 < file.size) ? (
            <span className='shrink-0 text-[#949ba4] tabular-nums'>({formatNumber(file.size)} B)</span>
          ) : null}
          {(file.spoiler) ? (
            <span className='rounded bg-warning/20 px-1.5 py-0.5 text-xs font-medium text-warning-text'>
              {t('sandbox.preview_spoiler')}
            </span>
          ) : null}
        </div>
        {(!revealed) ? (
          <button
            type='button'
            onClick={() => setRevealed(true)}
            className='inline-flex cursor-pointer items-center gap-1 rounded bg-[#4e5058] px-2 py-0.5 text-xs text-white hover:bg-[#6d6f78]'
          >
            <Eye aria-hidden className='size-3'/>
            {t('sandbox.preview_reveal')}
          </button>
        ) : null}
      </div>
      {(revealed && file.content !== null) ? (
        <pre className='mt-2 max-h-40 overflow-auto rounded bg-[#1e1f22] p-2 font-mono text-xs whitespace-pre-wrap text-[#dbdee1]'>
          {file.content}
        </pre>
      ) : null}
      {(revealed && file.url) ? (
        <p className='mt-1.5 truncate font-mono text-xs text-[#949ba4]'>{file.url}</p>
      ) : null}
      {(file.description) ? (
        <p className='mt-1 text-xs text-[#b5bac1]'>{file.description}</p>
      ) : null}
    </div>
  );
}
