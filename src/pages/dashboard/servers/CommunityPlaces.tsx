import { Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router';

import { PLATFORM_LABEL, PlatformPlaceChip } from '@/components/ui/PlatformMark';
import { useI18n } from '@/i18n';
import type { CommunityPlace, UserGuild } from '@/lib/api';
import { cn } from '@/lib/utils';

import { dashboardServerPath, tabFromPathname } from './guildMeta';


// where a community lives. An api from before Telegram only knew its Discord server
export function communityPlaces(guild: Pick<UserGuild, 'platforms' | 'discord_guild_id' | 'id' | 'name' | 'owner' | 'editable'>): Array<CommunityPlace> {
  if (guild.platforms?.length) {
    return guild.platforms;
  }
  if (!guild.discord_guild_id) {
    return [];
  }
  return [{
    bot_present: true,
    icon_url: null,
    id: guild.discord_guild_id,
    name: guild.name,
    platform: 'discord',
    role: (guild.owner) ? 'owner' : (Object.values(guild.editable).some(Boolean)) ? 'manager' : 'member',
    url: `https://discord.com/channels/${guild.discord_guild_id}`,
  }];
}


// the community's places, each opening where it is, and a dashed "Connect" for each platform it could still be joined on.
// The second needs the same person to own both sides, which is what `joinable_platforms` already checked
export function CommunityPlaces({ guild, className }: {guild: UserGuild, className?: string}) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const onPlatformsTab = tabFromPathname(pathname, guild.id) === 'platforms';
  const places = communityPlaces(guild);
  const joinable = (!onPlatformsTab && guild.editable.settings) ? guild.joinable_platforms ?? [] : [];
  if (!places.length && !joinable.length) {
    return null;
  }
  return (
    <ul aria-label={t('server.places')} className={cn('flex flex-wrap items-center gap-2', className)}>
      {places.map((place) => <li key={`${place.platform}:${place.id}`} className='flex min-w-0 max-w-full'><PlatformPlaceChip place={place}/></li>)}
      {joinable.map((platform) => (
        <li key={platform}>
          <Link
            to={dashboardServerPath(guild.id, 'platforms')}
            className='inline-flex items-center gap-1.5 rounded-md border border-dashed border-line-strong px-2.5 py-1.5 text-sm text-muted transition-colors hover:border-subtle hover:text-white'
          >
            <Plus aria-hidden className='size-3.5'/>
            {t('server.connect', {platform: t(PLATFORM_LABEL[platform])})}
          </Link>
        </li>
      ))}
    </ul>
  );
}
