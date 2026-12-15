import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, matchPath, NavLink, useLocation } from 'react-router';

import logo from '@/assets/logos/NotSoLogo.svg';
import { BotInviteLink } from '@/components/BotInviteLink';
import { config, Routes } from '@/config';
import { FriendsControls } from '@/friends/Friends';
import { languagePath, useI18n } from '@/i18n';
import { cn } from '@/lib/utils';
import { SiteIds, siteOrigin } from '@/sites';

import { AuthControls } from './AuthControls';
import { useNavLinks } from './navLinks';


// the logo run through every media iv effect that keeps its transparency (see assets/logos/effects/README.md)
const LOGO_EFFECTS = Object.values(import.meta.glob<string>('@/assets/logos/effects/*.webp', {
  eager: true,
  import: 'default',
  query: '?no-inline',
}));

// effects go out in a shuffled order so every one is shown before any repeats, then it reshuffles
let logoEffectQueue: string[] = [];

function peekLogoEffect(previous?: string): string {
  if (!logoEffectQueue.length) {
    logoEffectQueue = [...LOGO_EFFECTS];
    for (let i = logoEffectQueue.length - 1; 0 < i; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ logoEffectQueue[i], logoEffectQueue[j] ] = [ logoEffectQueue[j], logoEffectQueue[i] ];
    }
    // don't show the same effect twice in a row across a reshuffle
    if (1 < logoEffectQueue.length && logoEffectQueue[0] === previous) {
      logoEffectQueue.push(logoEffectQueue.shift()!);
    }
  }
  return logoEffectQueue[0];
}

function takeLogoEffect(previous?: string): string {
  const effect = peekLogoEffect(previous);
  logoEffectQueue.shift();
  return effect;
}


export function Navbar() {
  const { t, language } = useI18n();
  // the games' own site (notsogames.com), in this page's language
  const gamesUrl = `${siteOrigin(SiteIds.GAMES)}${languagePath(language, '/')}`;
  const links = useNavLinks();
  const [ mobileOpen, setMobileOpen ] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // close the mobile menu whenever we navigate
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // and on Escape, handing focus back to its button when it was on one of the menu's links (they're gone)
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (menuRef.current?.contains(document.activeElement)) {
          menuButtonRef.current?.focus();
        }
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isAlsoActive = (paths?: ReadonlyArray<string>) => !!paths?.some((path) => !!matchPath({path, end: false}, location.pathname));

  return (
    <header className='sticky top-0 z-40 border-b border-line bg-surface'>
      <nav className='container-page group/nav flex h-16 items-center gap-2 sm:gap-4' aria-label={t('nav.main')}>
        <button
          ref={menuButtonRef}
          type='button'
          className='btn btn-ghost -ml-2 size-11 px-2 xl:hidden'
          aria-label={t(mobileOpen ? 'nav.close_menu' : 'nav.open_menu')}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X className='size-5'/> : <Menu className='size-5'/>}
        </button>

        <HomeLink/>

        <div className='ml-auto flex shrink-0 items-center gap-3'>
          <ul className='hidden items-center gap-4 whitespace-nowrap xl:flex'>
            {links.map((link) => ('href' in link) ? (
              <li key={link.href}>
                <a href={link.href} className='text-sm text-muted transition-colors hover:text-white'>{t(link.label)}</a>
              </li>
            ) : (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => cn('text-sm transition-colors', (isActive || isAlsoActive(link.also)) ? 'text-white' : 'text-muted hover:text-white')}
                >
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
            <li><a href={gamesUrl} className='text-sm text-muted transition-colors hover:text-white'>{t('nav.games')}</a></li>
          </ul>
          {config.authEnabled ? (
            <div className='flex items-center gap-1'>
              <FriendsControls/>
              <AuthControls compact/>
            </div>
          ) : null}
        </div>
      </nav>

      {(mobileOpen) ? (
        <div ref={menuRef} className='animate-fade-in border-t border-line xl:hidden'>
          <ul className='container-page flex flex-col gap-1 py-3'>
            {links.map((link) => ('href' in link) ? (
              <li key={link.href}>
                <a href={link.href} className='block rounded-md px-3 py-2.5 text-base text-muted transition-colors hover:bg-surface-2 hover:text-white'>{t(link.label)}</a>
              </li>
            ) : (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => cn(
                    'block rounded-md px-3 py-2.5 text-base transition-colors',
                    (isActive || isAlsoActive(link.also)) ? 'bg-surface-3 text-white' : 'text-muted hover:bg-surface-2 hover:text-white',
                  )}
                >
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={gamesUrl} className='block rounded-md px-3 py-2.5 text-base text-muted transition-colors hover:bg-surface-2 hover:text-white'>{t('nav.games')}</a>
            </li>
            <li className='pt-2'>
              <BotInviteLink source='navbar' className='btn btn-discord w-full'>{t('common.add_to_discord')}</BotInviteLink>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}


// the logo swaps to the next effect while anywhere on the link (logo or title) is hovered
function HomeLink() {
  // the effect being shown, null while not hovered
  const [ effect, setEffect ] = useState<string | null>(null);
  const lastEffect = useRef<string | undefined>(undefined);

  // whether a mouse (or pen) has moved on the page yet. touch devices never hover the logo, and most visits never reach
  // it, so nothing is fetched for them
  const [ pointerSeen, setPointerSeen ] = useState(false);
  useEffect(() => {
    if (pointerSeen) {
      return;
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') {
        setPointerSeen(true);
      }
    };
    window.addEventListener('pointermove', onPointerMove, {passive: true});
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerSeen]);

  // load the upcoming effect ahead of time so the hover swap doesn't flash empty
  useEffect(() => {
    if (pointerSeen) {
      new Image().src = peekLogoEffect(lastEffect.current);
    }
  }, [effect, pointerSeen]);

  return (
    <Link
      to={Routes.HOME}
      className='flex items-center gap-2 transition-opacity hover:opacity-80'
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') {
          lastEffect.current = takeLogoEffect(lastEffect.current);
          setEffect(lastEffect.current);
        }
      }}
      onPointerLeave={() => setEffect(null)}
    >
      <img src={effect ?? logo} alt='' className='size-8 object-contain'/>
      <span className='text-2xl font-semibold text-white max-[28rem]:group-has-[.nsf-launch]/nav:sr-only'>NotSoBot</span>
    </Link>
  );
}
