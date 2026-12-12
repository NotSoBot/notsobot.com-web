import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';

import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { config } from '@/config';
import { useI18n } from '@/i18n';

import { legacyDestination } from './handoffScreen';
import { LoginDisabledMessage } from './LoginPage';

export function HandoffPage() {
  const { language, t } = useI18n();
  const { search } = useLocation();
  const url = legacyDestination(search, language);
  useEffect(() => {
    if (config.authEnabled && url) window.location.replace(url);
  }, [url]);
  if (!config.authEnabled) return <LoginDisabledMessage/>;
  if (url) return <FullPageMessage><Spinner/></FullPageMessage>;
  return <FullPageMessage title={t('handoff.bad_link_title')}>
    <Link className='btn btn-primary' to='/'>{t('common.go_home')}</Link>
  </FullPageMessage>;
}
