import { FISH_HALF_PATH, STUDIO_HALF_PATH } from './shell';


export interface MissingHalfInfo {
  half: 'games' | 'studio' | 'fish',
  mapping: string,
  title: string,
}

function matchesHalf(pathname: string, halfPath: string): boolean {
  return pathname.startsWith(halfPath) || pathname === halfPath.replace(/\/$/, '');
}

/**
 * Returns the missing Discord URL mapping details for an Activity half iframe path.
 */
export function missingHalfMapping(pathname: string): MissingHalfInfo {
  if (matchesHalf(pathname, STUDIO_HALF_PATH)) {
    return {
      half: 'studio',
      mapping: '/studio → notsostudio.com/activity',
      title: 'The editor couldn’t load.',
    };
  }
  if (matchesHalf(pathname, FISH_HALF_PATH)) {
    return {
      half: 'fish',
      mapping: '/fish → notsofish.com/activity',
      title: 'Fishing couldn’t load.',
    };
  }
  return {
    half: 'games',
    mapping: '/games → notsogames.com/activity',
    title: 'The games couldn’t load.',
  };
}
