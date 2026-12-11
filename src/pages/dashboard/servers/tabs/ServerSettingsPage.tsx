import { CopyableValue } from '@/components/ui/CopyableValue';
import { useI18n } from '@/i18n';

import { communityPlaces } from '../CommunityPlaces';
import { ServerDataSection } from '../ServerDataSection';
import { useServer } from '../ServerPage';
import { LoggersSection, PrefixesSection } from '../ServerSections';
import { ServerSettingsForm } from '../ServerSettingsForm';


export function ServerSettingsPage() {
  const { t } = useI18n();
  const { guild, setDirty } = useServer();
  const hasDiscord = communityPlaces(guild).some((place) => place.platform === 'discord') && Array.isArray(guild.prefixes);
  return (
    <>
      <ServerSettingsForm guild={guild} group='general' onDirtyChange={setDirty('general')}/>
      {(hasDiscord) ? <ServerSettingsForm guild={guild} group='moderation' onDirtyChange={setDirty('moderation')}/> : null}
      {(hasDiscord) ? <LoggersSection guild={guild}/> : null}
      {(hasDiscord) ? <PrefixesSection guild={guild}/> : null}
      <ServerDataSection guild={guild}/>
      <div className='card flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm'>
        <span className='text-muted'>{t('ssettings.community_id')}</span>
        <CopyableValue value={guild.id} truncate={0}/>
      </div>
    </>
  );
}
