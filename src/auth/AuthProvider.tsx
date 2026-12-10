import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';

import { Routes, config } from '@/config';
import { splitLanguagePath } from '@/i18n/languages';
import { AnalyticsEvents, trackEvent } from '@/lib/analytics';
import { eventPath } from '@/lib/analyticsData';
import { api, ApiEndpoints, ApiRequestError, apiUrl, type UserMe } from '@/lib/api';
import { removeStored } from '@/hooks/usePersistentState';
import { SAVED_COMMUNITIES_KEY, queryKeys } from '@/lib/api/queries';

import { AuthContext, type AuthContextValue, type AuthStatus, type LoginOptions, type LoginPlace } from './AuthContext';
import { markLoginPending, sanitizeReturnTo, saveReturnTo } from './returnTo';
import { confirmPendingScopes, forgetGrantedScopes, grantedScopes, markScopesPending } from './scopes';
import { tokenStorage } from './tokenStorage';


function isAuthRejection(error: unknown): boolean {
  return error instanceof ApiRequestError && (error.status === 401 || error.status === 403);
}


export function AuthProvider({ children }: {children: ReactNode}) {
  const queryClient = useQueryClient();
  // undefined while the worker renders a page and while the browser hydrates it (src/entry-server.tsx): nobody knows
  // the token yet, so both show the loading state rather than the server's guess of logged out
  const stored = useSyncExternalStore<string | null | undefined>(tokenStorage.subscribe, tokenStorage.get, () => undefined);
  const token = stored ?? null;
  const [ loggedOutHere, setLoggedOut ] = useState(false);
  // a logout in another tab counts as one here too, so a protected page goes home instead of straight back to Discord
  // (a login anywhere clears it, so an expired session after it still leads to logging in again)
  const clearedByOtherTab = useSyncExternalStore(tokenStorage.subscribe, tokenStorage.clearedByOtherTab, () => false);
  const loggedOut = loggedOutHere || clearedByOtherTab;

  const meQuery = useQuery({
    queryKey: queryKeys.me(token),
    queryFn: ({ signal }) => api.fetchMe(signal),
    enabled: !!token,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    // don't hammer the API with a token it already rejected
    retry: (failureCount, error) => !isAuthRejection(error) && failureCount < 2,
  });

  // A rejected token is dead; drop it so the UI falls back to logged out.
  // (401s are already cleared by the API client; `/users/@me` also answers 403 when the session is gone.)
  useEffect(() => {
    if (token && isAuthRejection(meQuery.error) && tokenStorage.get() === token) {
      tokenStorage.clear();
    }
  }, [meQuery.error, token]);

  // Forget any per-user cached data once logged out (including logouts from another tab), the saved server list too.
  useEffect(() => {
    if (!token) {
      queryClient.removeQueries({queryKey: ['users', '@me']});
      removeStored(SAVED_COMMUNITIES_KEY);
    }
  }, [queryClient, token]);

  const loginWithDiscord = useCallback((place: LoginPlace, returnTo?: string, options?: LoginOptions) => {
    // with auth off nothing may start the Discord OAuth flow, whatever button or route asked for it
    if (!config.authEnabled) {
      return;
    }
    setLoggedOut(false);
    // a path from the router has no language prefix, the callback needs it to come back to the same language
    const { prefix } = splitLanguagePath(window.location.pathname);
    saveReturnTo((returnTo) ? ((prefix && returnTo === '/') ? prefix : `${prefix}${returnTo}`) : (window.location.pathname + window.location.search));
    markLoginPending();
    const scopes = Array.from(new Set([...grantedScopes(), ...(options?.scopes ?? [])]));
    markScopesPending(scopes);
    // with `LoginDone` (the callback page) it's how many of the people sent to discord come back logged in, and from where
    trackEvent(AnalyticsEvents.LOGIN_START, {place, page: eventPath((options?.page ?? window.location.pathname).split(/[?#]/)[0])});
    window.location.assign(apiUrl(ApiEndpoints.AUTH_LOGIN, (scopes.length) ? {scopes: scopes.join(',')} : undefined));
  }, []);

  const login = useCallback((place: LoginPlace, returnTo?: string, options?: LoginOptions) => {
    if (!config.authEnabled) {
      return;
    }
    if (options?.scopes?.length) {
      loginWithDiscord(place, returnTo, options);
      return;
    }
    setLoggedOut(false);
    const { prefix, path } = splitLanguagePath(window.location.pathname);
    const target = (returnTo) ? ((prefix && returnTo === '/') ? prefix : `${prefix}${returnTo}`) : (window.location.pathname + window.location.search);
    saveReturnTo(target);
    if (path === Routes.AUTH_LOGIN && !returnTo) {
      return;
    }
    const loginPath = `${prefix}${Routes.AUTH_LOGIN}`;
    const safeTarget = sanitizeReturnTo(target);
    const query = safeTarget ? `?next=${encodeURIComponent(safeTarget)}` : '';
    window.location.assign(`${loginPath}${query}`);
  }, [loginWithDiscord]);

  const logout = useCallback(async () => {
    // before the request: a session already gone server-side answers it 401, and the API client clears the token right
    // then, mid-await. A protected page seeing that before knowing it's a logout would head for Discord (deleting the
    // account logs out like that). `loggedOut` only counts once the token is gone, so it's safe to set early
    setLoggedOut(true);
    if (tokenStorage.get()) {
      try {
        await api.logout();
      } catch {
        // session may already be gone server-side; clear locally regardless
      }
    }
    forgetGrantedScopes();
    tokenStorage.clear();
  }, []);

  const completeLogin = useCallback((value: string, initialUser?: UserMe) => {
    setLoggedOut(false);
    confirmPendingScopes();
    tokenStorage.set(value);
    if (initialUser) {
      queryClient.setQueryData(queryKeys.me(value), initialUser);
    }
  }, [queryClient]);

  const { refetch } = meQuery;
  const retry = useCallback(() => {
    void refetch();
  }, [refetch]);

  let status: AuthStatus;
  if (stored === undefined) {
    status = 'loading';
  } else if (!token) {
    status = 'anonymous';
  } else if (meQuery.data) {
    status = 'authenticated';
  } else if (meQuery.isError) {
    // a retry keeps the error until it lands, show it as checking again meanwhile (a spinner, not a dead Retry button)
    status = (isAuthRejection(meQuery.error)) ? 'anonymous' : (meQuery.isFetching) ? 'loading' : 'error';
  } else {
    status = 'loading';
  }

  const user = (status === 'authenticated') ? meQuery.data ?? null : null;

  const value = useMemo<AuthContextValue>(() => ({
    status,
    user,
    token,
    isAuthenticated: status === 'authenticated',
    loggedOut,
    login,
    loginWithDiscord,
    logout,
    completeLogin,
    retry,
  }), [status, user, token, loggedOut, login, loginWithDiscord, logout, completeLogin, retry]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
