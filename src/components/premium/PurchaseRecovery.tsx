import { useMutation, useQuery } from '@tanstack/react-query';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { useLocation } from 'react-router';

import { useAuth } from '@/auth';
import { useI18n, type TranslationKey } from '@/i18n';
import { api } from '@/lib/api';
import { useRefreshPurchases } from '@/lib/api/dashboardQueries';
import { queryKeys } from '@/lib/api/queries';
import { cn } from '@/lib/utils';


// The return URL only identifies the order to check. A successful redirect alone says nothing about payment.
export function PurchaseRecovery({ inActivity }: {inActivity: boolean}) {
  const { token } = useAuth();
  const { t } = useI18n();
  const params = new URLSearchParams(useLocation().search);
  const checkout = inActivity ? null : params.get('checkout');
  const orderId = params.get('order_id') ?? '';
  const verify = checkout === 'success' && /^[1-9]\d{0,18}$/.test(orderId);

  const refresh = useRefreshPurchases();

  const verification = useQuery({
    queryKey: [...queryKeys.me(token), 'verify-checkout', orderId],
    enabled: !!token && verify,
    queryFn: async () => {
      const result = await api.verifyBillingCheckout(orderId);
      if (result.status !== 'pending') {
        await refresh();
      }
      return result;
    },
    retry: false,
    refetchOnWindowFocus: false,
    // The tasker continues checking delayed payments after this short wait or if the buyer closes the tab.
    refetchInterval: ({ state }) => state.data?.status === 'pending' && state.dataUpdateCount < 5 ? 4000 : false,
  });

  const restore = useMutation({
    mutationFn: api.restoreBillingPurchases,
    onSettled: async () => {
      await refresh();
      if (verify && verification.data?.status !== 'paid') {
        await verification.refetch();
      }
    },
  });

  let message: TranslationKey = 'premium.billing.restore_hint';
  if (restore.isPending) {
    message = 'premium.billing.restoring';
  } else if (restore.isError || restore.data?.status === 'partial') {
    message = 'premium.billing.partial';
  } else if (verification.data?.status === 'paid') {
    message = 'premium.billing.checkout_success';
  } else if (restore.data) {
    message = `premium.billing.${restore.data.status}`;
  } else if (checkout === 'success') {
    if (!verify || verification.isError) {
      message = 'premium.billing.verify_error';
    } else if (verification.isPending) {
      message = 'premium.billing.checking';
    } else {
      message = verification.data.status === 'pending' ? 'premium.billing.pending' : 'premium.billing.inactive';
    }
  } else if (checkout === 'cancel') {
    message = 'premium.billing.checkout_cancel';
  }

  const confirmed = message === 'premium.billing.checkout_success' || message === 'premium.billing.synced';
  const busy = restore.isPending || verification.isLoading;
  return (
    <div className='mb-5 flex flex-col items-start gap-2 rounded-lg border border-line bg-surface px-5 py-3 sm:flex-row sm:gap-4'>
      <button
        type='button'
        className='btn btn-secondary min-h-11 shrink-0'
        onClick={() => restore.mutate()}
        disabled={busy}
        aria-busy={busy}
      >
        <RefreshCw className={cn('size-4', busy && 'motion-safe:animate-spin')} aria-hidden/>
        {t('premium.billing.restore')}
      </button>
      <span role='status' className={cn('flex items-center gap-2 text-sm sm:min-h-11', confirmed ? 'text-success-text' : 'text-muted')}>
        {confirmed ? <CheckCircle2 className='size-4 shrink-0' aria-hidden/> : null}
        {t(message)}
      </span>
    </div>
  );
}
