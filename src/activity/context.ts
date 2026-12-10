import { currentShell } from './shell';


/**
 * True whenever the page is running inside a Discord Activity iframe (whether `startPurchase` or the shell has
 * finished initializing or not). Keeps non-Discord billing and checkout surfaces strictly hidden inside Activities.
 */
export function isDiscordActivityContext(hostname?: string): boolean {
  if (currentShell()) {
    return true;
  }
  if (hostname !== undefined) {
    return hostname.toLowerCase().endsWith('.discordsays.com');
  }
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return window.location.hostname.toLowerCase().endsWith('.discordsays.com');
  } catch {
    return false;
  }
}
