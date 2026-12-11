// Bot owners only: numbers across the whole API, a section per `/admin/stats/<area>` so each loads (and fails) on its
// own. The window (`?range=`, in days) applies to every section that looks back over time; expiring files have their own.
// Each section has a link (`#growth`), from the jump links or its own copy button.

import { useLocation, useNavigate } from 'react-router';

import { Segmented } from '@/components/ui/Segmented';
import { useSearchParamState } from '@/hooks/useSearchParamState';

import { DashboardHeader } from '../ui';
import { ActivitySection } from './stats/ActivitySection';
import { FilesSection } from './stats/FilesSection';
import { ApiSection, CommandsSection } from './stats/UsageSections';
import { GrowthSection, PremiumSection, ReferralsSection } from './stats/GrowthSections';
import { ContentSection, ModerationSection } from './stats/QueueSections';
import { AISection, JobsSection, ToolsSection } from './stats/ServiceSections';


const RANGES = [
  {value: '1', label: 'Today'},
  {value: '7', label: '7 days'},
  {value: '30', label: '30 days'},
  {value: '90', label: '90 days'},
];
const DEFAULT_RANGE = '30';

// in page order, for the jump links
const SECTIONS = [
  {id: 'moderation', label: 'Moderation'},
  {id: 'commands', label: 'Commands'},
  {id: 'api', label: 'API'},
  {id: 'activity', label: 'Activity'},
  {id: 'growth', label: 'Growth'},
  {id: 'referrals', label: 'Referrals & promos'},
  {id: 'premium', label: 'Premium'},
  {id: 'ai', label: 'AI and credits'},
  {id: 'jobs', label: 'Jobs'},
  {id: 'tools', label: 'Tools'},
  {id: 'content', label: 'Content'},
  {id: 'files', label: 'Files'},
];


export function OwnerStatsPage() {
  const { searchParams, update } = useSearchParamState();
  const location = useLocation();
  const navigate = useNavigate();
  const range = RANGES.find((item) => item.value === searchParams.get('range'))?.value ?? DEFAULT_RANGE;
  const days = Number(range);

  return (
    <>
      <DashboardHeader title='Stats'>
        <div className='max-w-full overflow-x-auto'>
          <Segmented
            label='Stats window'
            value={range}
            options={RANGES}
            onChange={(value) => update({range: (value === DEFAULT_RANGE) ? null : value})}
          />
        </div>
        <select
          aria-label='Jump to stats section'
          className='input min-h-11 w-fit max-w-full'
          value=''
          onChange={(event) => navigate({search: location.search, hash: event.target.value}, {replace: true, preventScrollReset: true})}
        >
          <option value='' disabled>Jump to section…</option>
          {SECTIONS.map((section) => <option key={section.id} value={section.id}>{section.label}</option>)}
        </select>
      </DashboardHeader>

      <div className='space-y-6'>
        <ModerationSection days={days}/>
        <CommandsSection days={days}/>
        <ApiSection days={days}/>
        <ActivitySection days={days}/>
        <GrowthSection days={days}/>
        <ReferralsSection days={days}/>
        <PremiumSection days={days}/>
        <AISection days={days}/>
        <JobsSection days={days}/>
        <ToolsSection days={days}/>
        <ContentSection days={days}/>
        <FilesSection days={days}/>
      </div>
    </>
  );
}
