import { useQuery } from '@tanstack/react-query';
import { CircleDot, Club, Crosshair, Crown, Diamond, Dices, Disc, Ellipsis, Flag, Gamepad2, Grid2x2Check, GripVertical, Keyboard, Layers, Layers2, LetterText, PaintBucket, PenLine, Pin, Rows3, Scissors, Search, Spade, Spool, Swords, Target, Terminal, Triangle, Ticket, TrendingUp, Trophy, Users, Wand2, Waves, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { Spinner } from '@/components/ui/Spinner';
import type { GuideLinkRenderer } from '@/components/guides/GuideBlocks';
import { guidePath, guidesQuery, guideUrl, parseGuideLink, type GuideSlug, type UpcomingGuideSlug } from '@/content/guides';
import { guideSite } from '@/content/guides/urls';
import { languagePath, useI18n } from '@/i18n';
import { SiteIds, siteOrigin, type SiteId } from '@/sites';


export const GUIDE_ICONS: Readonly<Record<GuideSlug | UpcomingGuideSlug, LucideIcon>> = Object.freeze({
  'flag-guesser': Flag,
  'game-points': Trophy,
  'media-editor': Wand2,
  'letter-trail': LetterText,
  'drop-four': CircleDot,
  'mancala': Ellipsis,
  'spill': PaintBucket,
  'durak': Spade,
  'crazy-eights': Club,
  'dominoes': GripVertical,
  'okey': Rows3,
  'clear-ground': Grid2x2Check,
  'checkers': Crown,
  'chess': Crown,
  'four-square': Target,
  'hanafuda': Layers,
  'speed': Layers2,
  'slap-stack': Layers,
  'gate-rush': Disc,
  'stump': Target,
  'snap-ring': Disc,
  'tippy-tower': Layers,
  'briscola': Club,
  'sueca': Spade,
  'tute': Crown,
  'twenty-nine': Diamond,
  'tarneeb': Spade,
  'belote': Club,
  'skat': Layers,
  'trix': Crown,
  'bridge': Layers,
  'go': CircleDot,
  'backgammon': Dices,
  'air-hockey': Target,
  'roundnet': Target,
  'sudoku': Grid2x2Check,
  'tetherball': Target,
  'die-toss': Target,
  'cup-toss': Target,
  'dots-and-boxes': Grid2x2Check,
  'sea-battle': Crosshair,
  'darts': Target,
  'star-cluster-ball': CircleDot,
  'bowling': CircleDot,
  'cornhole': Target,
  'lawn-darts': Target,
  'bocce': CircleDot,
  'kubb': Crown,
  'bingo': Grid2x2Check,
  'pool': Disc,
  'poker': Diamond,
  'blackjack': Spade,
  'archery': Target,
  'backwater': Waves,
  'mahjong': Layers2,
  'riichi': Layers2,
  'rummage': Search,
  'word-duel': LetterText,
  'press-run': Keyboard,
  'hangman': PenLine,
  'lentil-sort': CircleDot,
  'scratch-offs': Ticket,
  'squish-stack': CircleDot,
  'dice-box': Dices,
  'hold-the-line': PenLine,
  'loose-ends': Spool,
  'lantern-siege': Swords,
  'zen-fabric-lab': Scissors,
  'twin-stacks': Layers2,
  'tower-of-power': TrendingUp,
  'pull-through': Pin,
  'head-count': Users,
  'pond-patrol': Crosshair,
  'tide-clash': Swords,
  'realm-table': Dices,
  'tic-tac-toe': Grid2x2Check,
  'reversi': Disc,
  'martial-grid': Swords,
  'wall-maze': Grid2x2Check,
  'chute-sort': Rows3,
  'cinch': Spool,
  'peg-solitaire': Triangle,
  'patience': Layers,
  'president': Crown,
  'big-two': Spade,
  'tien-len': TrendingUp,
  'dou-dizhu': Crown,
  'whist': Spade,
  'truco': Swords,
  'rummy': Layers,
  'chinchon': Layers2,
  'canasta': Layers2,
  'buraco': Layers2,
  'spades': Spade,
  'hearts': Diamond,
  'euchre': Club,
  'chinese-checkers': Triangle,
  'chinese-chess': Crown,
  'four-field-kono': Grid2x2Check,
  'sungka': Ellipsis,
  'go-fish': Layers,
  'cheat': Layers2,
  'palace': Crown,
  'scopa': Layers,
  'spoons': Target,
  'war': Swords,
  'old-maid': Club,
  'cribbage': Rows3,
  'pai-gow': Dices,
  'teen-patti': Diamond,
  'baccarat': Club,
  'andar-bahar': Diamond,
  'letter-heap': LetterText,
  'crossings': Grid2x2Check,
  'retro': Gamepad2,
  'linux': Terminal,
});


// The guides in the site's language. The router's loader (or pagePreload, for a page the worker rendered) has them
// loaded already, so this only waits after a language switch, when the page shows a spinner rather than English.
// Failing to load means the English guides' chunk failed too (an old deploy, offline): that's the route's error page
// (a stale chunk reloads the site), like the docs' own, not a spinner that never stops
export function useGuides() {
  const { language } = useI18n();
  return useQuery({...guidesQuery(language), throwOnError: true});
}


export function GuidesLoading() {
  const { t } = useI18n();
  return (
    <div className='container-page flex min-h-[50vh] items-center justify-center py-10'>
      <Spinner className='size-8' label={t('common.loading')}/>
    </div>
  );
}


const LINK_CLASS = 'font-medium text-brand-text underline-offset-4 hover:underline';

// A guide's links on one of the sites (`site`): a `guide:` link is that guide's page (with its section as the hash), in
// the app when it's this site's and on the other site when it isn't; a `/path` is notsobot.com's page
export function useGuideLinkRenderer(site: SiteId): GuideLinkRenderer {
  const { language } = useI18n();
  return (href: string, children: ReactNode) => {
    const guide = parseGuideLink(href);
    const external = (url: string) => <a href={url} className={LINK_CLASS}>{children}</a>;
    if (guide) {
      const hash = (guide.section) ? `#${guide.section}` : '';
      if (guideSite(guide.slug) === site) {
        return <Link to={`${guidePath(guide.slug)}${hash}`} className={LINK_CLASS}>{children}</Link>;
      }
      return external(`${guideUrl(guide.slug, language)}${hash}`);
    }
    if (href.startsWith('/')) {
      return (site === SiteIds.NOTSOBOT) ? <Link to={href} className={LINK_CLASS}>{children}</Link> : external(`${siteOrigin(SiteIds.NOTSOBOT)}${languagePath(language, href)}`);
    }
    return <a href={href} target='_blank' rel='noreferrer' className={LINK_CLASS}>{children}</a>;
  };
}
