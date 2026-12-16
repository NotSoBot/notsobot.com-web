import { useQuery } from '@tanstack/react-query';

import { apiRequest } from './client';
import { ApiEndpoints } from './endpoints';
import type { BillingCheckoutRequest } from './types';

export interface StarsOffer {
  kind: 'credits' | 'premium',
  target_id: string,
  name: string,
  amount: number,
}

export function useStarsOffers(enabled: boolean) {
  return useQuery({
    queryKey: ['billing', 'stars'],
    queryFn: async ({signal}) => {
      const data = await apiRequest<{telegram_stars?: StarsOffer[]}>(ApiEndpoints.BILLING_CATALOG, {auth: false, signal});
      return data.telegram_stars ?? [];
    },
    staleTime: 60_000,
    enabled,
    retry: false,
  });
}

export function matchingOffer(offers: StarsOffer[], item: Omit<BillingCheckoutRequest, 'return_url' | 'provider'>) {
  if (item.community_id || (item.quantity ?? 1) !== 1 || (item.kind === 'premium' && item.interval !== 'month')) return;
  return offers.find(o => o.kind === item.kind && o.target_id === item.target_id);
}

export async function starsInvoice(target_id: string, init_data?: string) {
  const mini = init_data !== undefined;
  if (mini && !init_data) throw new Error('Telegram launch required');
  const {url} = await apiRequest<{url: string}>(mini ? ApiEndpoints.BILLING_STARS_MINI : ApiEndpoints.BILLING_STARS, {
    method: 'POST', auth: !mini, body: {target_id, init_data},
  });
  if (!/^https:\/\/t\.me\/(?:\$|invoice\/)[\w-]+$/.test(url)) throw new Error('Invalid invoice link');
  return url;
}
