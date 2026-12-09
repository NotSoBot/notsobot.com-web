import type { MouseEvent as ReactMouseEvent } from 'react';

import { currentShell } from '@/activity/shell';


const SNOWFLAKE_RE = /^\d{17,20}$/;

export function isDiscordUserId(userId: string | null | undefined): userId is string {
  return typeof userId === 'string' && SNOWFLAKE_RE.test(userId);
}

export interface DiscordUserTriggerHandlers {
  interactive: boolean,
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void,
  onContextMenu?: (event: ReactMouseEvent<HTMLElement>) => void,
}

/**
 * Returns left-click (`OPEN_USER_POPOUT` -> `OPEN_USER_PROFILE` fallback) and right-click (`OPEN_CONTEXT_MENU`)
 * handlers when running inside a Discord Activity shell with a valid snowflake user ID.
 */
export function discordUserTrigger(
  userId: string | null | undefined,
  options?: {stopPropagation?: boolean},
): DiscordUserTriggerHandlers {
  const shell = currentShell();
  if (!shell || (!shell.openUserPopout && !shell.openUserProfile) || !isDiscordUserId(userId)) {
    return {interactive: false};
  }
  const stop = Boolean(options?.stopPropagation);
  return {
    interactive: true,
    onClick: (event) => {
      if (stop) {
        event.stopPropagation();
      }
      const point = {x: Math.round(event.clientX), y: Math.round(event.clientY)};
      if (shell.openUserPopout) {
        void shell.openUserPopout(userId, point);
      } else {
        void shell.openUserProfile?.(userId);
      }
    },
    onContextMenu: (shell.openUserContextMenu)
      ? (event) => {
          event.preventDefault();
          if (stop) {
            event.stopPropagation();
          }
          void shell.openUserContextMenu!(userId, {x: Math.round(event.clientX), y: Math.round(event.clientY)});
        }
      : undefined,
  };
}
