import type { User } from '@/lib/api';


const CDN = 'https://cdn.discordapp.com';
const NSB_CUSTOM_ASSET_CDN = 'https://cdn.nsb.gg/assets';
export const CUSTOM_ASSET_HASH_RE = /^(?:a_)?[0-9a-f]{64}$/;

export function isCustomAssetHash(hash: string | null | undefined): hash is string {
  return typeof hash === 'string' && CUSTOM_ASSET_HASH_RE.test(hash);
}


export function userAvatarUrl(
  user: Pick<User, 'id' | 'avatar' | 'discriminator'> & {avatar_url?: string | null, discord_id?: string | null},
  size = 64,
): string {
  if (user.avatar_url) {
    return user.avatar_url;
  }
  if (user.avatar) {
    if (/^https?:\/\//i.test(user.avatar)) {
      return user.avatar;
    }
    if (CUSTOM_ASSET_HASH_RE.test(user.avatar)) {
      const extension = user.avatar.startsWith('a_') ? 'gif' : 'webp';
      return `${NSB_CUSTOM_ASSET_CDN}/avatars/${user.avatar}.${extension}`;
    }
    if (user.discord_id) {
      const extension = user.avatar.startsWith('a_') ? 'gif' : 'png';
      return `${CDN}/avatars/${user.discord_id}/${user.avatar}.${extension}?size=${size}`;
    }
  }
  return userDefaultAvatarUrl(user);
}


// the avatar Discord shows when a user has none, also used when their custom one fails to load
export function userDefaultAvatarUrl(
  user: Pick<User, 'id' | 'discriminator'> & {discord_id?: string | null},
): string {
  // default avatars: pomelo (discriminator 0) users use the id, legacy users the discriminator
  const discriminator = Number(user.discriminator);
  const rawId = user.discord_id ?? user.id;
  const index = (discriminator)
    ? discriminator % 5
    : (/^\d+$/.test(rawId) ? Number((BigInt(rawId) >> 22n) % 6n) : 0);
  return `${CDN}/embed/avatars/${index}.png`;
}


export function userDisplayTag(user: Pick<User, 'username' | 'discriminator'>): string {
  return (Number(user.discriminator)) ? `${user.username}#${user.discriminator}` : user.username;
}


export function guildIconUrl(
  guild: {id: string, icon: string | null, icon_url?: string | null, discord_guild_id?: string | null},
  size = 128,
): string | null {
  if (guild.icon_url) {
    return guild.icon_url;
  }
  if (!guild.icon) {
    return null;
  }
  if (/^https?:\/\//i.test(guild.icon)) {
    return guild.icon;
  }
  if (CUSTOM_ASSET_HASH_RE.test(guild.icon)) {
    const extension = guild.icon.startsWith('a_') ? 'gif' : 'webp';
    return `${NSB_CUSTOM_ASSET_CDN}/communities/${guild.icon}.${extension}`;
  }
  if (!guild.discord_guild_id) {
    return null;
  }
  const extension = guild.icon.startsWith('a_') ? 'gif' : 'png';
  return `${CDN}/icons/${guild.discord_guild_id}/${guild.icon}.${extension}?size=${size}`;
}


// "Cool Gamers Club" -> "CGC", like Discord's icon-less servers
export function guildInitials(name: string): string {
  return name.split(/\s+/).filter(Boolean).map((word) => [...word][0]).join('').slice(0, 3) || '?';
}


export const DiscordPermissions = {
  ADMINISTRATOR: 1n << 3n,
  MANAGE_GUILD: 1n << 5n,
} as const;

export function hasPermission(permissions: string, permission: bigint): boolean {
  try {
    const value = BigInt(permissions);
    return (value & DiscordPermissions.ADMINISTRATOR) === DiscordPermissions.ADMINISTRATOR || (value & permission) === permission;
  } catch {
    return false;
  }
}
