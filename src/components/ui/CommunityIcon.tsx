import type { CommunityPlatform, UserGuildSummary } from '@/lib/api';
import { cn } from '@/lib/utils';

import { GuildIcon } from './GuildIcon';
import { PlatformMarkStack } from './PlatformMark';


type IconCommunity = Pick<UserGuildSummary, 'icon' | 'icon_url' | 'id' | 'name' | 'discord_guild_id' | 'platforms'>;

// the platforms a community is on, one each, in the order the api lists them
export function communityPlatforms(community: Pick<IconCommunity, 'platforms' | 'discord_guild_id'>): Array<CommunityPlatform> {
  if (community.platforms?.length) {
    return Array.from(new Set(community.platforms.map((place) => place.platform)));
  }
  // an api from before Telegram: one Discord server
  return ['discord'];
}

// a community's icon with a mark on its corner for each platform it's on, like a status badge on an avatar. The icon's
// size is `className`'s (`size-12`), `size` is the pixels asked of the image
export function CommunityIcon({ community, size = 48, className, marks = true, ring }: {
  community: IconCommunity,
  size?: number,
  className?: string,
  marks?: boolean,
  ring?: string,
}) {
  return (
    <span className='relative inline-flex shrink-0'>
      <GuildIcon guild={community} size={size} className={className}/>
      {(marks) ? <PlatformMarkStack platforms={communityPlatforms(community)} className={cn('absolute -right-1.5 -bottom-1.5')} ring={ring}/> : null}
    </span>
  );
}
