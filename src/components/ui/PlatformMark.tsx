import { ExternalLink } from 'lucide-react';

import { useI18n, type TranslationKey } from '@/i18n';
import type { CommunityPlace, CommunityPlatform } from '@/lib/api';
import { cn } from '@/lib/utils';

import { DiscordLogo } from './DiscordLogo';
import { TelegramLogo } from './TelegramLogo';


export const PLATFORM_LABEL: Record<CommunityPlatform, TranslationKey> = {
  discord: 'platform.discord',
  telegram: 'platform.telegram',
};

// the platform's own logo in a circle. The platform colors are only for these marks and that platform's own buttons
// (DESIGN.md, "The Platform Wears Its Own Color"), and the name is always on it for screen readers and the pointer.
// `ring` cuts the circle out of what it sits on, say `ring-surface-2` on a surface-2 row
export function PlatformMark({ platform, className, ring = 'ring-surface' }: {platform: CommunityPlatform, className?: string, ring?: string}) {
  const { t } = useI18n();
  const label = t(PLATFORM_LABEL[platform]);
  return (
    <span
      role='img'
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-[18px] shrink-0 items-center justify-center rounded-full ring-2',
        (platform === 'discord') ? 'bg-blurple' : 'bg-transparent text-telegram',
        ring,
        className,
      )}
    >
      {(platform === 'discord') ? <DiscordLogo className='h-2.5'/> : <TelegramLogo className='size-[18px]'/>}
    </span>
  );
}


// marks side-by-side with crisp separation, at most `max` and then `+N`. The title lists all of them
export function PlatformMarkStack({ platforms, max = 3, className, ring }: {platforms: ReadonlyArray<CommunityPlatform>, max?: number, className?: string, ring?: string}) {
  const { t } = useI18n();
  const shown = platforms.slice(0, max);
  const more = platforms.length - shown.length;
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-0.5', className)} title={platforms.map((platform) => t(PLATFORM_LABEL[platform])).join(', ')}>
      {shown.map((platform) => <PlatformMark key={platform} platform={platform} ring={ring}/>)}
      {(more > 0) ? (
        <span className={cn('inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-surface-3 px-1 text-[10px] font-semibold text-fg ring-2', ring ?? 'ring-surface')}>
          +{more}
        </span>
      ) : null}
    </span>
  );
}


// one place of a community: its mark, its own name there and a way to open it. A private Telegram chat has no link,
// so it's just the name
export function PlatformPlaceChip({ place, className }: {place: CommunityPlace, className?: string}) {
  const { t } = useI18n();
  const body = (
    <>
      <PlatformMark platform={place.platform} ring='ring-surface-2'/>
      <span className='min-w-0 truncate'>{place.name}</span>
      {(place.url) ? <ExternalLink aria-hidden className='size-3.5 shrink-0 text-subtle'/> : null}
    </>
  );
  const classes = cn(
    'inline-flex max-w-full min-w-0 items-center gap-2 rounded-md border border-line-strong bg-surface-2 py-1 pr-2.5 pl-1.5 text-sm text-fg',
    className,
  );
  if (!place.url) {
    return <span className={classes} title={t('platform.private_chat')}>{body}</span>;
  }
  return (
    <a
      href={place.url}
      target='_blank'
      rel='noopener noreferrer'
      className={cn(classes, 'transition-colors hover:border-subtle/50 hover:text-white')}
      aria-label={t('platform.open_on', {name: place.name, platform: t(PLATFORM_LABEL[place.platform])})}
    >
      {body}
    </a>
  );
}
