import { Routes } from '@/config';
import { useI18n, type TranslationKey } from '@/i18n';
import { STUDIO_EDITOR_PATH, studioPageUrl, useStudioEditorAccess } from '@/lib/studio';


// `also` are other paths the link shows as active on
export const NAV_LINKS: ReadonlyArray<{to: string, label: TranslationKey, also?: ReadonlyArray<string>}> = [
  {to: Routes.COMMANDS, label: 'nav.commands'},
  {to: Routes.TAG_DIRECTORY, label: 'nav.tags'},
  {to: Routes.TAG_DOCS, label: 'nav.docs', also: [Routes.TAG_SANDBOX]},
  {to: Routes.PREMIUM, label: 'nav.premium'},
  {to: Routes.STATUS, label: 'nav.status'},
  {to: Routes.CHANGELOG, label: 'nav.changelog'},
  {to: Routes.FAQ, label: 'nav.faq'},
];


// a page of this site's (`to`), or another site's (`href`, a plain link like the navbar's Games)
export type NavLinkItem = (typeof NAV_LINKS)[number] | {href: string, label: TranslationKey};

// the site's links, plus the media editor's after Commands for whoever it's open to: it's on notsostudio.com
export function useNavLinks(): ReadonlyArray<NavLinkItem> {
  const { language } = useI18n();
  const allowed = useStudioEditorAccess();
  if (!allowed) {
    return NAV_LINKS;
  }
  return [NAV_LINKS[0], {href: studioPageUrl(STUDIO_EDITOR_PATH, language), label: 'nav.editor'}, ...NAV_LINKS.slice(1)];
}
