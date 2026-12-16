import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/figtree';
import './index.css';

import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query';
import { Check, Star } from 'lucide-react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

import mark from '@/assets/logos/NotSoMark.svg';
import { languageFromLocale } from '@/i18n/languages';
import { loadDictionary, setActiveLanguage, translate as t } from '@/i18n/translate';
import { starsInvoice, useStarsOffers } from '@/lib/api/stars';

interface MiniApp {
  initData: string,
  initDataUnsafe?: {user?: {language_code?: string}},
  ready(): void,
  expand(): void,
  openInvoice(url: string, callback: (status: string) => void): void,
}

const webApp = (window as Window & {Telegram?: {WebApp?: MiniApp}}).Telegram?.WebApp;

function Shop() {
  const catalog = useStarsOffers(!!webApp?.initData);
  const [choice, setChoice] = useState('');
  const options = catalog.data ?? [];
  const selected = options.find(o => o.target_id === choice) ?? options[0];
  const checkout = useMutation({
    mutationFn: async (id: string) => {
      if (!webApp?.initData) throw new Error('Telegram launch required');
      const url = await starsInvoice(id, webApp.initData);
      // Fulfillment is server-side. This callback only controls the receipt hint.
      const status = await new Promise<string>(resolve => webApp.openInvoice(url, resolve));
      if (status === 'failed') throw new Error('Checkout failed');
      return status;
    },
  });
  const done = checkout.data === 'paid' || checkout.data === 'pending';
  return (
    <main className='mx-auto flex h-dvh max-w-md flex-col bg-surface px-4 pt-[max(1.25rem,env(safe-area-inset-top))] text-fg'>
      <header className='mb-4 [@media(max-height:610px)]:mb-2 flex shrink-0 items-center gap-3'>
        <img src={mark} className='size-10' alt=''/>
        <div>
          <p className='text-sm font-semibold text-muted'>NotSoBot</p>
          <h1 className='font-display text-2xl font-bold text-white'>Telegram Stars</h1>
        </div>
      </header>
      <div className='min-h-0 flex-1 overflow-y-auto'>
        {!webApp?.initData ? <p>{t('premium.billing.stars_open')}</p> : !selected ? (
          <p role='status'>{t(catalog.isPending ? 'premium.billing.checkout_loading' : 'premium.billing.stars_unavailable')}</p>
        ) : (
          <fieldset disabled={checkout.isPending || done}>
            <legend className='sr-only'>{t('premium.billing.stars_pay')}</legend>
            {(['credits', 'premium'] as const).map(kind => {
              const group = options.filter(o => o.kind === kind);
              if (!group.length) return null;
              return <section key={kind} className='mb-5 last:mb-0 [@media(max-height:610px)]:mb-2'>
                <h2 className='mb-2 flex items-baseline justify-between gap-2 font-semibold'>
                  {t(kind === 'credits' ? 'premium.billing.stars_packs' : 'premium.billing.stars_plans')}
                  <span className='text-xs font-normal text-muted'>{t(kind === 'credits' ? 'premium.billing.one_time' : 'premium.billing.stars_period')}</span>
                </h2>
                <div className='grid gap-2 [@media(max-height:610px)]:gap-1'>
                  {group.map(o => (
                    <label key={o.target_id} className='flex min-h-12 [@media(max-height:610px)]:min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line-strong px-3 py-2 text-sm has-checked:border-brand has-checked:bg-brand/10 has-focus-visible:outline-2'>
                      <input className='peer sr-only' type='radio' name='item' checked={selected === o}
                        onChange={() => { checkout.reset(); setChoice(o.target_id); }}/>
                      <span className='grid size-4 shrink-0 place-items-center rounded-full border border-line-strong peer-checked:border-brand peer-checked:bg-brand'>
                        {selected === o && <Check aria-hidden className='size-3 text-cta-ink'/>}
                      </span>
                      <span className='grow font-medium'>{o.name}</span>
                      <Star className='size-4 fill-current text-warning-text' aria-hidden/>
                      <span className='font-bold tabular-nums'>{o.amount}</span>
                    </label>
                  ))}
                </div>
              </section>;
            })}
          </fieldset>
        )}
      </div>
      {selected && <footer className='shrink-0 border-t border-line pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]'>
        <p role='status' className='min-h-10 [@media(max-height:610px)]:min-h-8 text-sm text-muted'>
          {done ? t('premium.billing.stars_paid') : checkout.isError ? t('premium.billing.stars_error') :
            selected.name + ' · ' + t(selected.kind === 'premium' ? 'premium.billing.stars_period' : 'premium.billing.one_time')}
        </p>
        <button type='button' disabled={checkout.isPending || done} className='btn btn-primary min-h-12 w-full'
          onClick={() => checkout.mutate(selected.target_id)}>
          {checkout.isPending ? t('premium.billing.checkout_loading') : t('premium.billing.stars_pay') + ' · ★ ' + selected.amount}
        </button>
      </footer>}
    </main>
  );
}

async function start() {
  const lang = languageFromLocale(webApp?.initDataUnsafe?.user?.language_code ?? navigator.language) ?? 'en';
  document.documentElement.lang = lang;
  setActiveLanguage(lang, await loadDictionary(lang));
  createRoot(document.getElementById('root')!).render(<QueryClientProvider client={new QueryClient()}><Shop/></QueryClientProvider>);
  webApp?.ready();
  webApp?.expand();
}

void start();
