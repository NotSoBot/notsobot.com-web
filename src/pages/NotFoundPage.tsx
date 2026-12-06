import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';

import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { AnalyticsEvents, trackEvent } from '@/lib/analytics';
import { eventPath } from '@/lib/analyticsData';


// the last address counted. module-level, not a ref: StrictMode runs the effect twice, this page stays mounted from one
// unknown address to the next, and a language switch mounts it again on a new router for the same address
let lastCounted: string | null = null;


export function NotFoundPage() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  useEffect(() => {
    // the router's path has no language prefix (it's the basename), eventPath takes one off anyway
    const path = eventPath(pathname);
    if (lastCounted === path) {
      return;
    }
    lastCounted = path;
    trackEvent(AnalyticsEvents.NOT_FOUND, {path});
  }, [pathname]);

  return (
    <FullPageMessage title={t('not_found.title')} description={t('not_found.description')}>
      <Link to={Routes.HOME} className='btn btn-primary btn-lg'>{t('not_found.home')}</Link>
    </FullPageMessage>
  );
}
