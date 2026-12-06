// Who's using the bot and who's paying: users, servers and installs over the page's window, and premium (active entitlements by
// tier, users' premium, subscriptions that started or ended).

import { Routes } from '@/config';
import type { AdminGrowthStats, AdminPremiumStats, AdminReferralStats } from '@/lib/api';
import { useAdminStatsQuery } from '@/lib/api/dashboardQueries';
import { formatNumber } from '@/lib/utils';

import { premiumLabel } from '../../premium';
import { compact, DailyBars, dayLabel, Metric, MetricGrid, percent, plural, RankedList, STAT_COLORS, StatsSection, SubHeading } from './statsUi';


function signed(value: number): string {
  return (0 < value) ? `+${formatNumber(value)}` : formatNumber(value);
}


export function GrowthSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminGrowthStats>('growth', days);
  return (
    <StatsSection id='growth' title='Growth' accent={STAT_COLORS.secondary} query={query}>
      {({ users, servers, installs, deletions, days: windowDays }) => {
        const net = servers.joins - servers.leaves;
        return (
          <>
            <MetricGrid>
              <Metric
                label='Users'
                value={compact(users.total)}
                detail={`${compact(users.active_ever)} ever ran a command`}
                title='Everyone the API has a record of (bots aside), and how many of them have run a command'
              />
              <Metric
                label='New users'
                value={formatNumber(users.new)}
                detail={`first command in ${plural(windowDays, 'day')}`}
                color={STAT_COLORS.primary}
              />
              <Metric label='Servers' value={compact(servers.current)} detail='the bot is in now'/>
              <Metric
                label='Server growth'
                value={signed(net)}
                detail={`${formatNumber(servers.joins)} joined • ${formatNumber(servers.leaves)} left`}
                tone={(net < 0) ? 'danger' : undefined}
                title='Joins and leaves the bot saw while it was up, outages aren’t counted'
              />
            </MetricGrid>

            <div className='mt-4 grid gap-4 lg:grid-cols-2'>
              <section>
                <SubHeading>New users</SubHeading>
                <DailyBars
                  items={users.series}
                  series={[{label: 'New users', color: STAT_COLORS.primary, value: (item) => item.count}]}
                  describe={(item) => `${dayLabel(item.date)}: ${plural(item.count, 'new user')}`}
                />
              </section>
              <section>
                <SubHeading>Servers joined and left</SubHeading>
                <DailyBars
                  items={servers.series}
                  series={[{label: 'Joined', color: STAT_COLORS.secondary, value: (item) => item.joins}]}
                  below={{label: 'Left', color: STAT_COLORS.bad, value: (item) => item.leaves}}
                  describe={(item) => `${dayLabel(item.date)}: joined ${formatNumber(item.joins)}, left ${formatNumber(item.leaves)}, net ${signed(item.joins - item.leaves)}`}
                />
              </section>
            </div>

            {/* discord's authorization webhook events, a server install is someone adding the bot (the join above is the
                gateway's). an api from before they were tracked has no `installs`, the section is left out then */}
            {(installs) ? <section className='mt-4'>
              <SubHeading>Installs</SubHeading>
              <p className='mb-2 text-sm text-muted'>
                {plural(installs.users, 'user install')} • {plural(installs.servers, 'server install')} • {formatNumber(installs.removed)} removed
                from authorized apps
              </p>
              <DailyBars
                items={installs.series}
                series={[
                  {label: 'User installs', color: STAT_COLORS.primary, value: (item) => item.users},
                  {label: 'Server installs', color: STAT_COLORS.secondary, value: (item) => item.servers},
                ]}
                below={{label: 'Removed', color: STAT_COLORS.bad, value: (item) => item.removed}}
                describe={(item) => `${dayLabel(item.date)}: ${plural(item.users, 'user install')}, ${plural(item.servers, 'server install')}, ${formatNumber(item.removed)} removed`}
              />
            </section> : null}

            {/* servers the bot already left that discord still lists in READY and removes again on every identify, so they
                track reconnects.
                an api from before they were counted has no `ghosts`, the section is left out then */}
            {(servers.ghosts !== undefined) ? <section className='mt-4'>
              <SubHeading>Ghost leaves</SubHeading>
              <p className='mb-2 text-sm text-muted'>
                {plural(servers.ghosts, 'ghost leave')} not counted as leaves: servers the bot already left that Discord
                still lists when a shard identifies, then removes again. Spikes mean shards reconnected.
              </p>
              <DailyBars
                items={servers.series}
                series={[{label: 'Ghost leaves', color: STAT_COLORS.neutral, value: (item) => item.ghosts ?? 0}]}
                describe={(item) => `${dayLabel(item.date)}: ${plural(item.ghosts ?? 0, 'ghost leave')}`}
              />
            </section> : null}
            {/* counts only, nothing is kept about whose data it was. an api from before they were counted has no
                `deletions`, the section is left out then */}
            {(deletions) ? <section className='mt-4'>
              <SubHeading>Data deletions</SubHeading>
              <p className='text-sm text-muted'>
                {plural(deletions.users, 'user')} deleted their data
                {(deletions.users_kept) ? ` (${formatNumber(deletions.users_kept)} kept a row for a purchase or staff)` : ''}
                {' • '}
                {plural(deletions.servers, 'server')} had theirs deleted
                {(deletions.servers_staff) ? ` (${formatNumber(deletions.servers_staff)} by staff)` : ''}
              </p>
            </section> : null}
            {(users.blocked) ? <p className='mt-3 text-xs text-subtle'>{plural(users.blocked, 'user')} blocked.</p> : null}
          </>
        );
      }}
    </StatsSection>
  );
}


export function PremiumSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminPremiumStats>('premium', days);
  return (
    <StatsSection id='premium' title='Premium' accent='#f0b232' query={query}>
      {(data) => (
        <>
          <MetricGrid>
            <Metric
              label='Active entitlements'
              value={formatNumber(data.active.count)}
              detail={plural(data.active.users, 'user')}
              to={`${Routes.DASHBOARD_OWNER_ENTITLEMENTS}?active=true`}
            />
            <Metric label='Started' value={formatNumber(data.started)} detail={`in ${plural(data.days, 'day')}`} color={STAT_COLORS.secondary}/>
            <Metric label='Ended' value={formatNumber(data.ended)} detail={`in ${plural(data.days, 'day')}`} color={STAT_COLORS.bad}/>
            <Metric
              label='Server slots given'
              value={formatNumber(data.premium_slots)}
              detail={`on ${plural(data.premium_servers, 'server')}`}
            />
          </MetricGrid>

          <div className='mt-4'>
            <DailyBars
              items={data.series}
              series={[{label: 'Started', color: STAT_COLORS.secondary, value: (item) => item.started}]}
              below={{label: 'Ended', color: STAT_COLORS.bad, value: (item) => item.ended}}
              describe={(item) => `${dayLabel(item.date)}: ${formatNumber(item.started)} started, ${formatNumber(item.ended)} ended`}
            />
          </div>

          <div className='mt-6 grid gap-6 lg:grid-cols-2'>
            <section>
              <SubHeading>Active by tier</SubHeading>
              <RankedList
                empty='No active entitlements.'
                items={data.active.tiers.map((tier) => ({
                  key: String(tier.premium_type),
                  label: (tier.premium_type === null) ? 'Unknown SKU' : premiumLabel(tier.premium_type),
                  value: tier.count,
                  display: formatNumber(tier.count),
                  detail: `${formatNumber(tier.discord)} Discord • ${formatNumber(tier.manual)} given by owners`,
                }))}
              />
            </section>
            <section>
              <SubHeading>Users by premium</SubHeading>
              <RankedList
                empty='Nobody has premium.'
                items={data.users.map((row) => ({
                  key: String(row.premium_type),
                  label: premiumLabel(row.premium_type),
                  value: row.count,
                  display: formatNumber(row.count),
                }))}
              />
            </section>
          </div>

          {/* an api from before they were recorded has no `events`, the section is left out then */}
          {(data.events) ? <section className='mt-6'>
            <SubHeading>What changed</SubHeading>
            <p className='mb-3 text-sm text-muted'>
              Users whose premium changed in this window, recorded since November 22, 2026. Started and Ended above count
              entitlements by their dates instead.
            </p>
            <RankedList
              empty='No changes recorded in this window.'
              items={data.events.filter((item) => item.count).map((item) => ({
                key: item.kind,
                label: PREMIUM_EVENT_LABELS[item.kind] ?? item.kind,
                value: item.users,
                display: formatNumber(item.users),
                detail: PREMIUM_EVENT_DETAILS[item.kind],
              }))}
            />
          </section> : null}

          {/* an api from before they were recorded has no `slot_events`, the section is left out then */}
          {(data.slot_events) ? <section className='mt-6'>
            <SubHeading>Server slots</SubHeading>
            <p className='mb-3 text-sm text-muted'>
              Premium server slots given and taken back in this window, and the tries that didn't go through. Recorded since
              December 5, 2026.
            </p>
            <RankedList
              empty='No slot changes recorded in this window.'
              items={data.slot_events.map((item) => ({
                key: `${item.kind}:${item.result}`,
                label: SLOT_EVENT_LABELS[`${item.kind}:${item.result}`] ?? `${item.kind}: ${item.result}`,
                value: item.count,
                display: formatNumber(item.count),
                detail: `${plural(item.users, 'user')} • ${plural(item.servers, 'server')}`,
              }))}
            />
          </section> : null}
        </>
      )}
    </StatsSection>
  );
}


// the api's `PremiumServerEvent` kind and result
const SLOT_EVENT_LABELS: Record<string, string> = {
  'add:already': 'Not given: already has one (below max)',
  'add:limit': 'Not given: no slots left',
  'add:not_plus': 'Not given: no premium',
  'add:ok': 'Given',
  'remove:cooldown': 'Not taken back: on cooldown',
  'remove:ok': 'Taken back',
  'remove:unknown': 'Not taken back: no slot there',
};


// the api's `PremiumEvent.kind`: a user's tier changing, then one of discord's entitlements changing
const PREMIUM_EVENT_LABELS: Record<string, string> = {
  cancel: 'Cancelled',
  downgrade: 'Downgraded',
  end: 'Lost premium',
  purchase: 'New entitlements',
  refund: 'Refunded',
  resume: 'Resumed',
  start: 'Got premium',
  upgrade: 'Upgraded',
};

const PREMIUM_EVENT_DETAILS: Record<string, string> = {
  cancel: 'the subscription got an end date, it runs until then',
  downgrade: 'to a lower tier',
  end: 'from a tier to none',
  purchase: 'first seen from Discord',
  refund: 'Discord took the entitlement back',
  resume: 'the end date was taken back',
  start: 'from none to a tier',
  upgrade: 'to a higher tier',
};


export function ReferralsSection({ days }: {days: number}) {
  const query = useAdminStatsQuery<AdminReferralStats>('referrals', days);
  return (
    <StatsSection id='referrals' title='Referrals & promos' accent='#23a55a' query={query}>
      {({ referrals, promos, days: windowDays }) => {
        const ticketsTotal = referrals.referred_tickets + referrals.referrer_tickets + promos.tickets_granted;
        return (
          <>
            <MetricGrid>
              <Metric
                label='Completed referrals'
                value={compact(referrals.completed)}
                detail={`${formatNumber(referrals.pending)} pending • ${compact(referrals.total_staged)} staged`}
              />
              <Metric
                label='Window referrals'
                value={formatNumber(referrals.window_completed)}
                detail={`${formatNumber(referrals.window_staged)} staged (${percent(referrals.window_completed, referrals.window_staged)})`}
                color={STAT_COLORS.secondary}
              />
              <Metric
                label='Promo claims'
                value={formatNumber(promos.window_claims)}
                detail={`${formatNumber(promos.unique_users)} users • ${compact(promos.total_claims)} all time`}
                color={STAT_COLORS.primary}
              />
              <Metric
                label='Tickets awarded'
                value={compact(ticketsTotal)}
                detail={`${compact(referrals.referred_tickets + referrals.referrer_tickets)} ref • ${compact(promos.tickets_granted)} promo in ${plural(windowDays, 'day')}`}
              />
            </MetricGrid>

            <div className='mt-4 grid gap-4 lg:grid-cols-2'>
              <section>
                <SubHeading>Referrals staged and completed</SubHeading>
                <DailyBars
                  items={referrals.series}
                  series={[
                    {label: 'Completed', color: STAT_COLORS.secondary, value: (item) => item.completed},
                    {label: 'Staged', color: STAT_COLORS.neutral, value: (item) => Math.max(0, item.staged - item.completed)},
                  ]}
                  describe={(item) => `${dayLabel(item.date)}: ${plural(item.staged, 'staged')}, ${plural(item.completed, 'completed')}`}
                />
              </section>
              <section>
                <SubHeading>Promo claims</SubHeading>
                <DailyBars
                  items={promos.series}
                  series={[{label: 'Claims', color: STAT_COLORS.primary, value: (item) => item.claims}]}
                  describe={(item) => `${dayLabel(item.date)}: ${plural(item.claims, 'promo claim')}`}
                />
              </section>
            </div>

            <div className='mt-6 grid gap-6 lg:grid-cols-2'>
              <section>
                <SubHeading>Promo campaigns</SubHeading>
                <RankedList
                  empty='No promo campaigns recorded.'
                  items={promos.campaigns.map((campaign) => ({
                    key: campaign.slug,
                    label: `promo:${campaign.slug}`,
                    value: campaign.window_claims,
                    display: formatNumber(campaign.window_claims),
                    detail: `${campaign.active ? 'Active' : 'Inactive'} • ${formatNumber(campaign.total_claims)} all time • ${compact(campaign.tickets_granted)} tickets`,
                  }))}
                />
              </section>
              <section>
                <SubHeading>First match games</SubHeading>
                <RankedList
                  empty='No completed referrals in this window.'
                  items={referrals.top_games.map((row) => ({
                    key: row.game,
                    label: row.game.replace(/_/g, ' '),
                    value: row.count,
                    display: formatNumber(row.count),
                    detail: 'completed first match',
                  }))}
                />
              </section>
            </div>
          </>
        );
      }}
    </StatsSection>
  );
}
