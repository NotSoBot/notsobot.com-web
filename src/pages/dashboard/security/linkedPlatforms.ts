import type { CommunityPlatform } from '@/lib/api';


// whether a linked platform can be unlinked: only when something else could still sign them in, another linked platform or
// their own login with a way to reset it. Unlinking the last way in would lock them out
export function canUnlinkPlatform(
  platform: CommunityPlatform,
  linked: Partial<Record<CommunityPlatform, boolean>>,
  loginAlternative: boolean,
): boolean {
  if (loginAlternative) {
    return true;
  }
  return (Object.keys(linked) as Array<CommunityPlatform>).some((other) => other !== platform && linked[other]);
}
