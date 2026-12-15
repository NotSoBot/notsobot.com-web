import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/auth';
import { apiRequest } from './client';
import { ApiEndpoints } from './endpoints';


export type AppealSettings = {channel_id: string | null, limit: number, wait_seconds: number, decay_days: number};
export type Appeal = {
  guild_id: string, name: string, limit: number, attempts: number, opens_at: number,
  status: 'ready' | 'open' | 'waiting' | 'blocked' | 'exhausted',
};

export function useBanAppeals() {
  const { token } = useAuth();
  const client = useQueryClient();
  const queryKey = ['users', '@me', token, 'ban-appeals'];
  const list = useQuery({
    queryKey, enabled: !!token, refetchInterval: 60_000,
    queryFn: ({ signal }) => apiRequest<{items: Appeal[]}>(ApiEndpoints.USER_ME_BAN_APPEALS, {signal}),
  });
  const start = useMutation({
    mutationFn: (guild_id: string) => apiRequest<(Appeal & {sent?: boolean}) | {status: 'unavailable'}>(
      ApiEndpoints.USER_ME_BAN_APPEALS, {method: 'POST', body: {guild_id}}),
    onSettled: () => client.invalidateQueries({queryKey}),
  });
  return {list, start};
}

export function useAppealSettings(id: string) {
  const { token } = useAuth();
  const client = useQueryClient();
  const queryKey = ['users', '@me', token, 'communities', id, 'ban-appeals'];
  const path = ApiEndpoints.USER_ME_COMMUNITY(id) + '/discord/ban-appeals';
  const settings = useQuery({queryKey, enabled: !!token, queryFn: ({ signal }) => apiRequest<AppealSettings>(path, {signal})});
  const channels = useQuery({
    queryKey: [...queryKey, 'channels'], enabled: !!settings.data,
    queryFn: ({ signal }) => apiRequest<{items: {id: string, name: string}[]}>(path + '/channels', {signal}),
  });
  const save = useMutation({
    mutationFn: (body: AppealSettings) => apiRequest<AppealSettings>(path, {method: 'PUT', body}),
    onSuccess: (data) => { client.setQueryData(queryKey, data); },
  });
  return {settings, channels, save};
}
