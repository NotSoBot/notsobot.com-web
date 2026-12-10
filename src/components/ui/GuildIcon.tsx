import { useState } from 'react';

import { guildIconUrl, guildInitials } from '@/lib/discord';
import { cn } from '@/lib/utils';


// the tile of a community with no icon: a muted tint picked from its id, so two of them side by side don't look alike.
// Never brass, that's reserved for focus and selection
const FALLBACK_HUES = [205, 165, 35, 285, 345, 95];

export function fallbackTint(id: string): {backgroundColor: string, color: string} {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  const hue = FALLBACK_HUES[hash % FALLBACK_HUES.length];
  return {backgroundColor: `hsl(${hue} 16% 27%)`, color: `hsl(${hue} 30% 84%)`};
}


export function GuildIcon({ guild, size = 64, className }: {
  guild: {id: string, name: string, icon: string | null, icon_url?: string | null, discord_guild_id?: string | null},
  size?: number,
  className?: string,
}) {
  const url = guildIconUrl(guild, size * 2);
  // the url that failed, not a flag: the same icon showing another server (or a new icon) gets its own try
  const [ failedUrl, setFailedUrl ] = useState<string | null>(null);
  if (url && url !== failedUrl) {
    return <img src={url} alt='' loading='lazy' onError={() => setFailedUrl(url)} className={cn('shrink-0 rounded-2xl bg-surface-3 object-cover', className)}/>;
  }
  return (
    <span aria-hidden style={fallbackTint(guild.id)} className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-2xl font-semibold', className)}>
      {guildInitials(guild.name)}
    </span>
  );
}
