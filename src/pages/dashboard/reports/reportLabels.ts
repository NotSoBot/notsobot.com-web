// labels for report types and statuses, shared by the user's reports page and the admin one. The labels are getters, so
// they're read in whatever language is on screen

import { translate } from '@/i18n';
import { ReportStatuses, ReportTypes } from '@/lib/api';


// staff are only ever this to the reporter
export const REPORT_STAFF_NAME = 'NotSoAdmin';

export type ReportTone = 'warning' | 'danger' | 'neutral' | 'brand' | 'success';

// a tone as a solid fill, for the bars down the left edge of the report lists
export const REPORT_TONE_FILLS: Record<ReportTone, string> = {
  warning: 'bg-warning',
  danger: 'bg-danger',
  neutral: 'bg-subtle',
  brand: 'bg-brand',
  success: 'bg-success',
};

// the full-height bar down a list row's left edge (its `li` is `group/row relative`); the first and last rows round it
// into the card's corners (its 8px radius less the 1px border)
export const ROW_EDGE_BAR = 'pointer-events-none absolute inset-y-0 left-0 w-1 group-first/row:rounded-tl-[7px] group-last/row:rounded-bl-[7px]';

export const REPORT_STATUSES: Array<{value: number, label: string, tone: ReportTone}> = [
  {value: ReportStatuses.OPEN, get label() { return translate('report_status.open'); }, tone: 'warning' as ReportTone},
  {value: ReportStatuses.RESOLVED, get label() { return translate('report_status.resolved'); }, tone: 'success' as ReportTone},
  {value: ReportStatuses.DISMISSED, get label() { return translate('report_status.dismissed'); }, tone: 'neutral' as ReportTone},
];

export const REPORT_TYPES: Array<{value: number, label: string, tone: ReportTone}> = [
  {value: ReportTypes.BUG, get label() { return translate('report_type.bug'); }, tone: 'brand' as ReportTone},
  {value: ReportTypes.USER, get label() { return translate('report_type.user'); }, tone: 'danger' as ReportTone},
  {value: ReportTypes.SERVER, get label() { return translate('report_type.server'); }, tone: 'warning' as ReportTone},
  {value: ReportTypes.MESSAGE, get label() { return translate('report_type.message'); }, tone: 'danger' as ReportTone},
  {value: ReportTypes.TAG, get label() { return translate('report_type.tag'); }, tone: 'warning' as ReportTone},
  {value: ReportTypes.ROOM_CHAT, get label() { return translate('report_type.room_chat'); }, tone: 'danger' as ReportTone},
];

// what `target_id` is, by type. Message reports are only for the bot's own responses, they target whoever used the command
export const REPORT_TARGET_LABELS: Record<number, string> = {
  get [ReportTypes.USER]() { return translate('report_target.user'); },
  get [ReportTypes.SERVER]() { return translate('report_target.server'); },
  get [ReportTypes.MESSAGE]() { return translate('report_target.message'); },
  get [ReportTypes.TAG]() { return translate('report_target.tag'); },
  get [ReportTypes.ROOM_CHAT]() { return translate('report_target.user'); },
};

export function reportStatusInfo(status: number) {
  return REPORT_STATUSES.find((item) => item.value === status) ?? {value: status, label: translate('report_status.unknown', {status}), tone: 'neutral' as ReportTone};
}

export function reportTypeInfo(type: number) {
  return REPORT_TYPES.find((item) => item.value === type) ?? {value: type, label: translate('report_type.unknown', {type}), tone: 'neutral' as ReportTone};
}

// message reports have the reported message here, other reports have where the report command was used
export function reportJumpUrl(report: {
  channel_id: string | null,
  community_id?: string | null,
  guild_id: string | null,
  message_id: string | null,
  platform?: string | null,
  platform_community_id?: string | null,
}): string | null {
  if (!report.channel_id || !report.message_id) {
    return null;
  }
  if (report.platform && report.platform !== 'discord') {
    return null;
  }
  const guildSegment = report.platform_community_id ?? (!(report.community_id ?? report.guild_id) ? '@me' : null);
  return (guildSegment) ? `https://discord.com/channels/${guildSegment}/${report.channel_id}/${report.message_id}` : null;
}
