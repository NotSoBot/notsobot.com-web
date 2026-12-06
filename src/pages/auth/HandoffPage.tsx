import { useEffect, useRef, useState } from 'react';

import { useAuth } from '@/auth';
import { FullPageMessage } from '@/components/ui/FullPageMessage';
import { Spinner } from '@/components/ui/Spinner';
import { config, Routes } from '@/config';
import { HANDOFF_REAUTH_PARAM, handoffCallbackUrl, handoffStateHash, isHandoffState } from '@/auth/handoff';
import { languagePath, useI18n } from '@/i18n';
import { apiRequest } from '@/lib/api';
import { SiteIds, siteOrigin } from '@/sites';

import { handoffLoginOptions, handoffScreen, handoffStep, type HandoffRequest } from './handoffScreen';
import { LoginDisabledMessage } from './LoginPage';


// notsobot.com/auth/handoff?state=…: notsogames.com's "Sign in with Discord" (src/games/auth/handoff.ts). Logged in
// here (through Discord first when not, back to this page after), it asks the api for a one-time code bound to this
// user and sha256(state), then sends the tab to notsogames.com's callback with the code and the state. The games site
// is the one beside this one (src/sites.ts: production's, beta's or the dev server's), never a url from the link.
// `reauth=guilds`: through Discord again for the server list's scope, even when logged in already.
// What it shows and does next is handoffScreen.ts's: a login that couldn't be checked or a code that couldn't be had
// is `failed`, with Try again, never a spinner that waits for nothing
export function HandoffPage() {
  const { t, language } = useI18n();
  const { status, login, retry } = useAuth();
  // read once: the login's return drops `reauth`, so it isn't asked for twice
  const [ params ] = useState(() => new URLSearchParams(window.location.search));
  const state = params.get('state');
  const reauth = params.get(HANDOFF_REAUTH_PARAM) === 'guilds';
  const [ request, setRequest ] = useState<HandoffRequest>('idle');
  // one login or request per try: StrictMode runs the effect twice, and the state set below lands a render later
  const started = useRef(false);
  const gamesOrigin = siteOrigin(SiteIds.GAMES);
  const input = {authEnabled: config.authEnabled, validLink: isHandoffState(state), auth: status, reauth, request};
  const screen = handoffScreen(input);
  const step = handoffStep(input);

  useEffect(() => {
    if (step === 'wait' || started.current || !isHandoffState(state)) {
      return;
    }
    started.current = true;
    if (step === 'login') {
      login('notsogames', `${Routes.AUTH_HANDOFF}?state=${encodeURIComponent(state)}`, handoffLoginOptions(reauth));
      return;
    }
    setRequest('sending');
    void (async () => {
      try {
        const { code } = await apiRequest<{code: string}>('/auth/handoff', {method: 'POST', body: {target: 'games', state_hash: await handoffStateHash(state)}});
        window.location.replace(handoffCallbackUrl(gamesOrigin, language, code, state));
      } catch {
        // a session the api turned down (401) has been cleared by now: trying again logs in first
        setRequest('failed');
      }
    })();
  }, [step, login, state, reauth, gamesOrigin, language]);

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
  if (screen === 'working') {
    return (
      <FullPageMessage state={screen} title={t('handoff.working')}>
        <Spinner/>
      </FullPageMessage>
    );
  }
  const bad = screen === 'bad_link';
  return (
    <FullPageMessage
      state={screen}
      title={t((bad) ? 'handoff.bad_link_title' : 'handoff.failed_title')}
      description={t((bad) ? 'handoff.bad_link_description' : 'handoff.failed_description')}
    >
      <div className='flex flex-wrap justify-center gap-2'>
        {(bad) ? null : <button type='button' className='btn btn-primary' onClick={tryAgain}>{t('common.try_again')}</button>}
        <a href={`${gamesOrigin}${languagePath(language, '/')}`} className={(bad) ? 'btn btn-primary' : 'btn btn-secondary'}>{t('handoff.back')}</a>
      </div>
    </FullPageMessage>
  );
}
