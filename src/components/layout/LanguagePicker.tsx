import { Languages as LanguagesIcon } from 'lucide-react';
import { useId } from 'react';

import { Select } from '@/components/ui/Select';
import { LANGUAGE_NAMES, languageFromLocale, useI18n } from '@/i18n';
import { AnalyticsEvents, trackEvent } from '@/lib/analytics';


const LANGUAGE_OPTIONS = Object.entries(LANGUAGE_NAMES).map(([ value, label ]) => ({value, label, lang: value}));


// the site's language, saved in this browser. until one is picked it follows the NotSoBot setting or the browser
export function LanguagePicker() {
  const { language, chosen, setLanguage, t } = useI18n();
  const id = useId();
  return (
    <div className='flex items-center gap-2'>
      <label htmlFor={id} className='text-muted'>
        <LanguagesIcon className='size-4'/>
        <span className='sr-only'>{t('footer.language')}</span>
      </label>
      <Select
        id={id}
        value={language}
        options={LANGUAGE_OPTIONS}
        placement='up'
        size='sm'
        ariaLabel={`${t('footer.language')}: ${LANGUAGE_NAMES[language]}`}
        className='w-36'
        onChange={(value) => {
          const next = languageFromLocale(value);
          if (next && next !== language) {
            trackEvent(AnalyticsEvents.LANGUAGE_PICK, {from: language, to: next, auto: !chosen});
          }
          setLanguage(next);
        }}
      />
    </div>
  );
}
