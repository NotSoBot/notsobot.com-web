import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

import chessIcon from '@/assets/game-icons/chess.svg';
import dropFourIcon from '@/assets/game-icons/drop-four.svg';
import pokerIcon from '@/assets/game-icons/poker.svg';
import poolIcon from '@/assets/game-icons/pool.svg';
import { BotInviteLink } from '@/components/BotInviteLink';
import { LiveDiscordChannel } from '@/components/home/LiveDiscordChannel';
import { PrefixSunsetNotice } from '@/components/ui/PrefixSunsetNotice';
import { QuarantineNotice, useQuarantineNoticeDismissed } from '@/components/ui/QuarantineNotice';
import { ReportUpdatesNotice } from '@/components/ui/ReportUpdatesNotice';
import { YouTubeVideo } from '@/components/ui/YouTubeVideo';
import { config, Routes } from '@/config';
import { FEATURED_COMMUNITY_VIDEO, youtubeWatchUrl } from '@/content/communityVideos';
import { languagePath, useI18n } from '@/i18n';
import { useHomeQuery } from '@/lib/api/queries';
import { studioPageUrl } from '@/lib/studio';
import { displayLocale, formatCompact } from '@/lib/utils';
import { MOVED_TO_STUDIO_ROUTES } from '@/routes';
import { SiteIds, siteOrigin } from '@/sites';


const GAME_ICONS = [dropFourIcon, pokerIcon, poolIcon, chessIcon] as const;


export function HomePage() {
  const { t, rich, language } = useI18n();
  const home = useHomeQuery(language);
  const [ quarantineDismissed, setQuarantineDismissed ] = useQuarantineNoticeDismissed();

  const counts = home.data?.counts;
  const hasLiveCounts = (counts?.guilds != null && counts.guilds > 0 && counts.commands > 0);
  const formattedGuilds = (counts?.guilds != null) ? formatCompact(counts.guilds) : '';
  const formattedCommands = (counts?.commands) ? counts.commands.toLocaleString(displayLocale()) : '';
  const gamesUrl = `${siteOrigin(SiteIds.GAMES)}${languagePath(language, '/')}`;
  const templatesUrl = studioPageUrl(MOVED_TO_STUDIO_ROUTES.EDITOR_HUB, language);
  const video = FEATURED_COMMUNITY_VIDEO;

  return (
    <>
      <section aria-labelledby='home-title' className='border-b border-line bg-surface pt-4 pb-6 sm:py-12 lg:py-14'>
        <div className='container-page'>
          <div className='mx-auto mb-4 flex max-w-6xl flex-col gap-2.5 empty:hidden sm:mb-8 sm:gap-4'>
            <ReportUpdatesNotice/>
            <PrefixSunsetNotice/>
            {(quarantineDismissed) ? null : <QuarantineNotice onDismiss={() => setQuarantineDismissed(true)}/>}
          </div>

          <div className='mx-auto grid max-w-6xl items-center gap-5 sm:gap-7 lg:grid-cols-[minmax(0,1fr)_31.25rem] lg:gap-12'>
            <div className='min-w-0'>
              <h1
                id='home-title'
                className='max-w-[16ch] font-display text-3xl leading-[1.06] font-semibold tracking-[-0.025em] text-balance text-white sm:text-5xl lg:text-4xl xl:text-5xl'
              >
                {t('home.hero.title')}
              </h1>
              <p className='mt-2.5 max-w-prose text-base leading-snug text-pretty text-muted sm:mt-4 sm:text-lg sm:leading-relaxed'>
                {rich('home.hero.description', {
                  templates: (chunk) => <a href={templatesUrl} className='inline-block font-semibold text-brand-text underline decoration-current/50 underline-offset-4 hover:decoration-current'>{chunk}</a>,
                })}
              </p>

              <p className='mt-2.5 flex min-h-5 items-start gap-2 text-sm text-pretty text-muted tabular-nums sm:mt-4'>
                <span aria-hidden className='mt-1.5 size-2 shrink-0 rounded-full bg-success'/>
                {(hasLiveCounts) ? (
                  <span>
                    {rich(
                      'home.hero.live_stats',
                      {strong: (chunk) => <strong className='font-semibold text-success-text'>{chunk}</strong>},
                      {commands: formattedCommands, guilds: `<strong>${formattedGuilds}</strong>`},
                    )}
                  </span>
                ) : (
                  <span>{t('home.hero.live_fallback')}</span>
                )}
              </p>

              <div className='mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-2.5'>
                <BotInviteLink
                  id='home-invite-cta'
                  source='hero'
                  className='btn btn-discord h-11 px-5 text-base sm:h-12 sm:px-6'
                >
                  <span>{t('common.add_to_discord')}</span>
                  <ArrowRight aria-hidden className='size-4'/>
                </BotInviteLink>
                <Link
                  to={Routes.COMMANDS}
                  className='btn btn-secondary h-11 border border-line-strong px-5 text-base sm:h-12'
                >
                  {t('home.view_commands')}
                </Link>
              </div>

              <div className='mt-2.5 sm:mt-3.5'>
                {(config.authEnabled) ? (
                  <Link
                    to={Routes.DASHBOARD_COMMUNITIES}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-white'
                  >
                    <span>{t('home.hero.open_dashboard')}</span>
                    <ArrowRight aria-hidden className='size-3.5'/>
                  </Link>
                ) : (
                  <Link
                    to={Routes.GUIDES}
                    className='inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-white'
                  >
                    <span>{t('home.hero.browse_guides')}</span>
                    <ArrowRight aria-hidden className='size-3.5'/>
                  </Link>
                )}
              </div>
            </div>

            <div className='min-w-0'>
              <LiveDiscordChannel/>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={t('home.destinations.label')} className='container-page pt-8 sm:pt-10'>
        <div className='mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          <Link
            to={Routes.COMMANDS}
            className='group flex flex-col justify-between gap-2 rounded-xl border border-line-strong bg-surface p-4 transition-colors hover:border-subtle sm:p-5'
          >
            <div>
              <div className='flex items-center justify-between gap-2 font-display text-lg font-semibold text-white'>
                <span>{t('home.destinations.commands.title')}</span>
                <ArrowRight aria-hidden className='size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-white'/>
              </div>
              <p className='mt-1 text-sm text-muted'>{t('home.destinations.commands.description')}</p>
            </div>
          </Link>

          <Link
            to={Routes.TAG_DIRECTORY}
            className='group flex flex-col justify-between gap-2 rounded-xl border border-line-strong bg-surface p-4 transition-colors hover:border-subtle sm:p-5'
          >
            <div>
              <div className='flex items-center justify-between gap-2 font-display text-lg font-semibold text-white'>
                <span>{t('home.destinations.tags.title')}</span>
                <ArrowRight aria-hidden className='size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-white'/>
              </div>
              <p className='mt-1 text-sm text-muted'>{t('home.destinations.tags.description')}</p>
            </div>
          </Link>

          {(config.authEnabled) ? (
            <Link
              to={Routes.DASHBOARD_COMMUNITIES}
              className='group flex flex-col justify-between gap-2 rounded-xl border border-line-strong bg-surface p-4 transition-colors hover:border-subtle sm:p-5'
            >
              <div>
                <div className='flex items-center justify-between gap-2 font-display text-lg font-semibold text-white'>
                  <span>{t('home.destinations.dashboard.title')}</span>
                  <ArrowRight aria-hidden className='size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-white'/>
                </div>
                <p className='mt-1 text-sm text-muted'>{t('home.destinations.dashboard.description')}</p>
              </div>
            </Link>
          ) : (
            <Link
              to={Routes.PREMIUM}
              className='group flex flex-col justify-between gap-2 rounded-xl border border-line-strong bg-surface p-4 transition-colors hover:border-subtle sm:p-5'
            >
              <div>
                <div className='flex items-center justify-between gap-2 font-display text-lg font-semibold text-white'>
                  <span>{t('home.destinations.premium.title')}</span>
                  <ArrowRight aria-hidden className='size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-white'/>
                </div>
                <p className='mt-1 text-sm text-muted'>{t('home.destinations.premium.description')}</p>
              </div>
            </Link>
          )}

          <a
            href={gamesUrl}
            className='group flex flex-col justify-between gap-2 rounded-xl border border-line-strong bg-surface p-4 transition-colors hover:border-subtle sm:p-5'
          >
            <div>
              <div className='flex items-center justify-between gap-2 font-display text-lg font-semibold text-white'>
                <span>{t('home.destinations.games.title')}</span>
                <ArrowUpRight aria-hidden className='size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white'/>
              </div>
              <p className='mt-1 text-sm text-muted'>{t('home.destinations.games.description')}</p>
            </div>
            <div aria-hidden className='mt-1.5 flex items-center gap-1.5'>
              {GAME_ICONS.map((src, index) => (
                <img key={index} src={src} alt='' className='size-5 rounded-[22%]'/>
              ))}
            </div>
          </a>
        </div>
      </section>

      <section aria-labelledby='home-community-title' className='container-page pt-8 sm:pt-10'>
        <div className='mx-auto grid max-w-6xl gap-3 rounded-xl border border-line-strong bg-surface p-4 sm:p-5 md:grid-cols-2 md:gap-x-6 md:gap-y-1 lg:gap-x-8'>
          {/* phones: heading, video, links. wider: the video on the left, the text centred beside it */}
          <div className='min-w-0 md:col-start-2 md:self-end'>
            <h2 id='home-community-title' className='font-display text-lg font-semibold text-white'>
              {t('home.community.title')}
            </h2>
            <p className='mt-2 font-mono text-code'>{video.title}</p>
            <p className='mt-1 max-w-prose text-sm text-muted'>
              {rich(
                'home.community.credit',
                {
                  author: (chunk) => (
                    <a href={video.authorUrl} target='_blank' rel='noopener noreferrer' className='font-medium text-fg hover:text-white hover:underline'>
                      {chunk}
                    </a>
                  ),
                },
                {author: video.author, year: video.year},
              )}
            </p>
          </div>
          <YouTubeVideo
            videoId={video.id}
            title={video.title}
            poster={video.poster}
            className='md:col-start-1 md:row-span-2 md:row-start-1 md:self-center'
          />
          <div className='min-w-0 md:col-start-2 md:self-start'>
            <div className='flex flex-wrap gap-x-5'>
              <Link
                to={Routes.COMMAND.replace(':commandId', video.commandId)}
                className='inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-white sm:min-h-9'
              >
                <span>{t('home.community.command')}</span>
                <ArrowRight aria-hidden className='size-3.5'/>
              </Link>
              <a
                href={youtubeWatchUrl(video.id)}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-white sm:min-h-9'
              >
                <span>{t('home.community.watch')}</span>
                <ArrowUpRight aria-hidden className='size-3.5'/>
              </a>
            </div>
            <p className='mt-1 text-xs text-subtle'>{t('home.community.note')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
