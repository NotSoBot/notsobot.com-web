import { useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from '@/auth';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { config } from '@/config';
import { HANDOFF_SITE_PARAM, handoffReturnPath, isHandoffSite, readHandoffLink } from '@/auth/handoff';
import { languagePath, useI18n } from '@/i18n';
import { apiRequest } from '@/lib/api';
import { siteOrigin } from '@/sites';

import {
  HANDOFF_LOGIN_PLACES,
  HANDOFF_SITE_NAMES,
  handoffCodeBody,
  handoffDestination,
  handoffLoginOptions,
  handoffScreen,
  handoffStep,
  type HandoffRequest,
} from './handoffScreen';
import { LoginDisabledMessage } from './LoginPage';


// notsobot.com/auth/handoff?state=…&site=games|studio: notsogames.com's or notsostudio.com's "Sign in with Discord"
// (their src/auth/handoff.ts). Logged in here (through Discord first when not, back to this page after), it asks the api
// for a one-time code for that site bound to this user and sha256(state), then sends the tab to that site's callback
// with the code and the state. The site is the one beside this one (src/sites.ts: production's, beta's or the dev
// server's), never a url from the link; a link without a `state` or a `site` of ours is a bad link.
// `reauth=guilds`: through Discord again for the server list's scope, even when logged in already.
// What it shows and does next is handoffScreen.ts's: a login that couldn't be checked or a code that couldn't be had
// is `failed`, with Try again, never a spinner that waits for nothing
export function HandoffPage() {
  const { t, language } = useI18n();
  const { status, login, retry } = useAuth();
  // read once: the login's return drops `reauth`, so it isn't asked for twice
  const [ params ] = useState(() => new URLSearchParams(window.location.search));
  const link = useMemo(() => readHandoffLink(params), [params]);
  // where the page's back link goes, a bad state's site too (a link without a site of ours: this site's home)
  const linkSite = params.get(HANDOFF_SITE_PARAM);
  const backSite = (isHandoffSite(linkSite)) ? linkSite : null;
  const [ request, setRequest ] = useState<HandoffRequest>('idle');
  // one login or request per try: StrictMode runs the effect twice, and the state set below lands a render later
  const started = useRef(false);
  const input = {authEnabled: config.authEnabled, validLink: link !== null, auth: status, reauth: link?.reauth ?? false, request};
  const screen = handoffScreen(input);
  const step = handoffStep(input);

  useEffect(() => {
    if (step === 'wait' || started.current || !link) {
      return;
    }
    started.current = true;
    if (step === 'login') {
      login(HANDOFF_LOGIN_PLACES[link.site], handoffReturnPath(link), handoffLoginOptions(link.reauth));
      return;
    }
    setRequest('sending');
    void (async () => {
      try {
        const { code } = await apiRequest<{code: string}>('/auth/handoff', {method: 'POST', body: await handoffCodeBody(link)});
        window.location.replace(handoffDestination(link, language, code));
      } catch {
        // a session the api turned down (401) has been cleared by now: trying again logs in first
        setRequest('failed');
      }
    })();
  }, [step, login, link, language]);

  const tryAgain = () => {
    if (status === 'error') {
      retry();
    }
    started.current = false;
    setRequest('idle');
  };

  if (screen === 'disabled') {
    return <LoginDisabledMessage/>;
  }
  const site = (backSite) ? HANDOFF_SITE_NAMES[backSite] : 'NotSoBot';
  if (screen === 'working') {
    return (
      <FullPageMessage state={screen} title={t('handoff.working', {site})}>
        <Spinner/>
      </FullPageMessage>
    );
  }
  const bad = screen === 'bad_link';
  const back = (backSite) ? `${siteOrigin(backSite)}${languagePath(language, '/')}` : languagePath(language, '/');
  let description = t('handoff.failed_description');
  if (bad) {
    description = (backSite) ? t('handoff.bad_link_description', {site}) : t('handoff.bad_link_no_site_description');
  }
  return (
    <FullPageMessage
      state={screen}
      title={(bad) ? t('handoff.bad_link_title') : t('handoff.failed_title', {site})}
      description={description}
    >
      <div className='flex flex-wrap justify-center gap-2'>
        {(bad) ? null : <button type='button' className='btn btn-primary' onClick={tryAgain}>{t('common.try_again')}</button>}
        <a href={back} className={(bad) ? 'btn btn-primary' : 'btn btn-secondary'}>{t('handoff.back', {site})}</a>
      </div>
    </FullPageMessage>
  );
}
