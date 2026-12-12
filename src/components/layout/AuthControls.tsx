import { AccountActions } from '@/auth/AccountActions';
import { ChevronDown, Coins, LayoutDashboard, LogIn, LogOut, MessageSquareWarning, RefreshCw, Settings, Shield } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { useAuth } from '@/auth';
import { PremiumBadge, premiumTierFromUser } from '@/components/ui/PremiumBadge';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { Routes } from '@/config';
import { useDismiss } from '@/hooks/useDismiss';
import { useI18n } from '@/i18n';
import { useMeCreditsMenuQuery, useReportsUnreadQuery } from '@/lib/api/queries';
import { userDisplayTag } from '@/lib/discord';
import { cn, formatNumber } from '@/lib/utils';


export function AuthControls({ compact = false }: {compact?: boolean}) {
  const { status, user, login, retry } = useAuth();
  const { t } = useI18n();

  if (status === 'loading') {
    return <div aria-label={t('account.loading')} className='h-11 w-11 animate-pulse rounded-full bg-surface-3 sm:w-40'/>;
  }

  if (status === 'authenticated' && user) {
    return <UserMenu compact={compact}/>;
  }

  if (status === 'error') {
    return (
      // named "Retry" for screen readers (`compact` is the icon alone), the tooltip says what went wrong
      <button type='button' className='btn btn-ghost' onClick={retry} aria-label={t('common.retry')} title={t('account.unreachable')}>
        <RefreshCw aria-hidden className='size-4'/>
        {compact ? null : <span>{t('common.retry')}</span>}
      </button>
    );
  }

  return (
    <button type='button' className='btn btn-secondary shrink-0 font-medium whitespace-nowrap max-[28rem]:size-10 max-[28rem]:px-0' onClick={() => login('navbar')}>
      <LogIn aria-hidden className='size-4 shrink-0'/>
      <span className={cn(compact && 'max-[28rem]:sr-only')}>{t('account.login')}</span>
    </button>
  );
}


function UserMenu({ compact }: {compact: boolean}) {
  const { user, token, logout } = useAuth();
  const { t, plural } = useI18n();
  // reports with something from staff they haven't opened: a dot on the avatar and a Reports item in the menu
  const unreadReports = useReportsUnreadQuery(token).data?.count ?? 0;
  const [ open, setOpen ] = useState(false);
  // this week's credits, the banked and the bought ones together, null for owners (they don't use any)
  const creditsBalance = useMeCreditsMenuQuery(token, open).data?.balance;
  const credits = (creditsBalance) ? creditsBalance.weekly_left + creditsBalance.rollover_left + creditsBalance.refill_left : null;
  const [ loggingOut, setLoggingOut ] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const location = useLocation();

  // close after following a menu link
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useDismiss(containerRef, open, () => setOpen(false));

  if (!user) {
    return null;
  }

  const onLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
      setOpen(false);
    }
  };

  const premiumTier = premiumTierFromUser(user);

  return (
    <div ref={containerRef} className='relative'>
      <button
        type='button'
        aria-haspopup='menu'
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className='flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface-2 py-1 pr-3 pl-1 transition-colors hover:border-line-strong'
      >
        <span className='relative shrink-0'>
          <UserAvatar user={user} size={80} className='size-9 rounded-full bg-surface-3'/>
          {(unreadReports) ? (
            <span
              title={plural('account.report_updates', unreadReports)}
              className='absolute -top-0.5 -right-0.5 size-3 rounded-full border-2 border-surface-2 bg-brand'
            >
              <span className='sr-only'>{plural('account.report_updates', unreadReports)}</span>
            </span>
          ) : null}
        </span>
        {/* `compact` (the navbar) leaves the name out on phones, and from md to lg where the nav links take its room */}
        <span className={cn('max-w-40 truncate text-sm font-medium text-white', compact && 'hidden sm:inline md:hidden lg:inline')}>{user.display_name || user.username}</span>
        <PremiumBadge tier={premiumTier} variant='mark' className={cn(compact && 'hidden sm:inline-flex md:hidden lg:inline-flex')}/>
        <ChevronDown className={cn('size-4 text-subtle transition-transform', open && 'rotate-180')}/>
      </button>

      {(open) ? (
        <div
          id={menuId}
          role='menu'
          className='absolute right-0 z-50 mt-2 w-60 origin-top-right animate-fade-in max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-lg border border-line bg-surface shadow-2xl shadow-black/40'
        >
          <div className='flex items-center gap-3 border-b border-line px-4 py-3'>
            <UserAvatar user={user} size={128} className='size-10 rounded-full bg-surface-3'/>
            <div className='min-w-0 flex-1'>
              <div className='flex min-w-0 items-center gap-1.5'>
                <span className='truncate text-sm font-semibold'>{userDisplayTag(user)}</span>
                <PremiumBadge tier={premiumTier} short/>
              </div>
              <div className='truncate font-mono text-xs text-subtle'>{user.id}</div>
            </div>
          </div>
          {/* the dashboard links, with Log out on its own below a divider so it's not hit by mistake */}
          <div className='p-1.5'>
            <Link
              to={Routes.DASHBOARD}
              role='menuitem'
              className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2'
            >
              <LayoutDashboard className='size-4 text-muted'/>
              {t('account.dashboard')}
            </Link>
            {(unreadReports) ? (
              <Link
                to={Routes.DASHBOARD_REPORTS}
                role='menuitem'
                className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2'
              >
                <MessageSquareWarning className='size-4 text-muted'/>
                {t('account.report_updates')}
                <span className='ml-auto min-w-5 rounded-full bg-brand px-1.5 text-center text-xs leading-5 font-semibold text-brand-ink tabular-nums'>
                  {formatNumber(unreadReports)}
                </span>
              </Link>
            ) : null}
            <Link
              to={Routes.DASHBOARD_PREMIUM}
              role='menuitem'
              className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2'
            >
              <Coins className='size-4 text-muted'/>
              {t('account.credits')}
              {(credits !== null) ? (
                <span className='ml-auto text-xs font-semibold text-muted tabular-nums'>{formatNumber(credits)}</span>
              ) : null}
            </Link>
            <Link
              to={Routes.DASHBOARD_SECURITY}
              role='menuitem'
              className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2'
            >
              <Shield className='size-4 text-muted'/>
              {t('account.security')}
            </Link>
            <Link
              to={Routes.DASHBOARD_SETTINGS}
              role='menuitem'
              className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2'
            >
              <Settings className='size-4 text-muted'/>
              {t('account.settings')}
            </Link>
          </div>
          <div className='border-t border-line p-1.5'>
            <AccountActions site='notsobot'/>
            <button
              type='button'
              role='menuitem'
              disabled={loggingOut}
              onClick={onLogout}
              className='flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-danger-text hover:bg-surface-2 disabled:opacity-60'
            >
              <LogOut className='size-4'/>
              {t(loggingOut ? 'account.logging_out' : 'account.log_out')}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
