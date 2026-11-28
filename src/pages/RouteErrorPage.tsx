import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import { isChunkLoadError, reloadForNewBuild } from '@/lib/chunkReload';


export function RouteErrorPage() {
  const { t } = useI18n();
  const error = useRouteError();
  // production builds swallow this otherwise, so there'd be nothing to go on
  useEffect(() => console.error('Route error:', error), [error]);
  // a query that threw here (`throwOnError`: the docs, the guides) isn't fetched again on the next mount unless the
  // error boundary was reset, and these have `gcTime: Infinity`: without this, going back to the page would show this
  // one again without trying, until a full reload
  const { reset: resetQueryErrors } = useQueryErrorResetBoundary();
  useEffect(() => {
    resetQueryErrors();
  }, [error, resetQueryErrors]);
  // a stale chunk after a deploy: reload straight away instead of flashing the error (unless that already failed).
  // Derived per error, since this page stays mounted when the next navigation fails too: a chunk error after some other
  // error still reloads, and only the error whose reload was refused shows the page
  const [ reloadRefused, setReloadRefused ] = useState<unknown>(null);
  const reloading = isChunkLoadError(error) && reloadRefused !== error;
  useEffect(() => {
    if (reloading && !reloadForNewBuild()) {
      setReloadRefused(error);
    }
  }, [error, reloading]);

  if (reloading) {
    return null;
  }

  let description = t('route_error.description');
  if (isRouteErrorResponse(error)) {
    description = `${error.status} ${error.statusText}`;
  } else if (isChunkLoadError(error)) {
    description = t('route_error.chunk');
  } else if (error instanceof Error && import.meta.env.DEV) {
    description = error.message;
  }
  // the actual message, small, so a screenshot of this page is enough to debug it
  const details = (!import.meta.env.DEV && error instanceof Error && !isChunkLoadError(error)) ? error.message : null;

  return (
    <FullPageMessage title={t('route_error.title')} description={description}>
      {(details) ? <code className='max-w-xl font-mono text-xs break-words text-subtle select-all'>{details}</code> : null}
      <div className='flex gap-2'>
        <button type='button' className='btn btn-secondary' onClick={() => window.location.reload()}>{t('common.reload')}</button>
        <Link to={Routes.HOME} className='btn btn-primary'>{t('common.go_home')}</Link>
      </div>
    </FullPageMessage>
  );
}
