import { Settings2, UsersRound } from 'lucide-react';

import { languagePath, useI18n } from '@/i18n';
import { SiteIds, siteOrigin } from '@/sites';
import { beginSignIn, type HandoffSite } from './handoff';

const copy = {
  en: ['Switch account', 'Manage account'],
  es: ['Cambiar de cuenta', 'Gestionar cuenta'],
  pt: ['Trocar de conta', 'Gerenciar conta'],
};

// End all sessions from the named account on Space. Local logout stays on the product.
export function AccountActions({site, guard, inline}: {
  site: HandoffSite, guard?: (action: () => void) => void, inline?: boolean,
}) {
  const { language } = useI18n();
  const [switchLabel, accountLabel] = copy[language];
  const role = inline ? undefined : 'menuitem';
  const style = inline ? 'flex min-h-11 cursor-pointer items-center gap-2 text-sm hover:underline'
    : 'flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-sm text-fg hover:bg-surface-2';
  const switchAccount = () => beginSignIn(site, language, {switchAccount: true,
    popup: Boolean(document.querySelector('[data-editor-document], [data-game-stage], [data-fish-play]')),
  });
  return <>
    <a className={style} role={role} href={siteOrigin(SiteIds.SPACE) + languagePath(language, '/account')} target='_blank' rel='noopener noreferrer'>
      <Settings2 aria-hidden size={16}/>{accountLabel}
    </a>
    <button className={style} type='button' role={role} onClick={() => guard ? guard(switchAccount) : switchAccount()}>
      <UsersRound aria-hidden size={16}/>{switchLabel}
    </button>
  </>;
}
