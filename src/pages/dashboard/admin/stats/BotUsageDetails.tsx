// The Commands section's last part: what the bot counts besides command uses (since 2026-12-05). Button presses, the
// first words of prefixed messages that matched no command, and premium links shown. Counts only, no ids.

import type { AdminCommandStats } from '@/lib/api';

import { compact, Metric, MetricGrid, percent, RankedList, STAT_COLORS, SubHeading } from './statsUi';


// a static button's id (the components listener answers those), anything else is the command whose reply had it
const COMPONENT_LABELS: Record<string, string> = {
  'activity-game': 'Play (game result)',
  'activity-invite': 'Room invite Join',
  'auto-embed-undo': 'Auto-embed Undo',
  'editor-join': 'Editor Join',
  'editor-template': 'Template Try it',
  'entry-point-join': 'Activity Join',
  'flag-guesser-activity': 'Flag Guesser Open in Activity',
  'games-join': 'Games Join',
  'guild-report': 'Server report log',
  'guild-report-mute': 'Server report Stop DMs',
  'guild-report-respond': 'Server report Respond',
  'guild-warning': 'Warning log',
  'make-permanent-gallery-using-nitro': 'Make gallery permanent',
  'make-permanent-using-nitro': 'Make permanent',
  'music-controls': 'Music controls',
  'report-respond': 'Report Respond',
  'selected-media-clear': 'Select Media Clear',
  stale: 'Expired buttons',
  unknown: 'Outside a command',
};

const COMPONENT_DETAIL_LABELS: Record<string, string> = {
  other: 'someone else',
  poster: 'by the poster',
  // music controls' refresh on a `music queue` page
  queue: 'queue refresh',
};

// what an upsell was for (the bot's `UpsellFeatures`)
const UPSELL_LABELS: Record<string, string> = {
  code_time: 'Code run time',
  command: 'Premium command',
  credits: 'Out of credits',
  download_quality: 'Download quality',
  file_size: 'File too large',
  fonts: 'Saved fonts',
  job_queue: 'Free queue wait',
  job_time: 'Job time limit',
  music_premium_server: 'Music premium server perk',
  premium_required: 'Premium required',
  premium_server: 'Premium server perk',
  server_ai: 'Server AI limit',
  settings_auto_embed: 'Auto-embed settings',
  voice_credits: 'Voice credits',
};

const MONO = 'font-mono text-[13px]';


export function BotUsageDetails({ data }: {data: AdminCommandStats}) {
  const { components, unknown_commands: unknownCommands, upsells } = data;
  if (!components || !unknownCommands || !upsells) {
    return null;
  }
  const undo = components.auto_embed_undo;
  const autoEmbeds = data.triggers?.find((item) => item.trigger === 'auto_embed')?.count ?? 0;
  const prefixed = data.types.find((item) => item.type === 0)?.count ?? 0;
  return (
    <div className='mt-6'>
      <SubHeading>Buttons, typos and upsells</SubHeading>
      <p className='mb-3 text-sm text-muted'>Counted since December 5, 2026, without who it was.</p>
      <MetricGrid>
        <Metric label='Button presses' value={compact(components.count)} detail={`${compact(Math.round(components.count / data.days))} a day`}/>
        <Metric
          label='Auto-embed undo rate'
          value={percent(undo.poster, autoEmbeds)}
          detail={`${compact(undo.poster)} of ${compact(autoEmbeds)} • ${compact(undo.other)} by others`}
          color={STAT_COLORS.primary}
          title='Auto-embeds their poster undid, out of the auto-embeds posted. Others pressing Undo are moderators (or refused)'
        />
        <Metric
          label='Unknown commands'
          value={compact(unknownCommands.count)}
          detail={`${percent(unknownCommands.count, unknownCommands.count + prefixed)} of prefixed messages`}
          title='Prefixed messages no command or custom command matched, out of those plus the prefixed command uses'
        />
        <Metric
          label='Upsells shown'
          value={compact(upsells.count)}
          detail='premium links, clicks aren’t counted'
          title='The store links go straight to Discord’s in-app store, so only how often one was shown is known'
        />
      </MetricGrid>

      <div className='mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
        <section>
          <SubHeading>Most pressed</SubHeading>
          <RankedList
            empty='No presses in this window.'
            items={components.top.map((item) => ({
              key: `${item.name}:${item.detail}`,
              label: COMPONENT_LABELS[item.name] ?? <span className={MONO}>{item.name}</span>,
              value: item.count,
              display: compact(item.count),
              detail: (item.detail) ? (COMPONENT_DETAIL_LABELS[item.detail] ?? item.detail) : undefined,
            }))}
          />
        </section>
        <section>
          <SubHeading>Unknown commands</SubHeading>
          <RankedList
            empty='No unknown commands in this window.'
            items={unknownCommands.top.map((item) => ({
              key: item.word,
              label: <span className={MONO}>{item.word}</span>,
              value: item.count,
              display: compact(item.count),
            }))}
          />
        </section>
        <section>
          <SubHeading>Upsells shown</SubHeading>
          <RankedList
            empty='No upsells in this window.'
            items={upsells.top.map((item) => ({
              key: item.feature,
              label: UPSELL_LABELS[item.feature] ?? <span className={MONO}>{item.feature}</span>,
              value: item.count,
              display: compact(item.count),
              detail: (item.command) ? `most on ${item.command}` : undefined,
            }))}
          />
        </section>
      </div>
    </div>
  );
}
