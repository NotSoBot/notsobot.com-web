import { handoffStartUrl, readHandoffLink } from '@/auth/handoff';
import { languagePath, type Language } from '@/i18n/languages';
import { SiteIds, siteOrigin } from '@/sites';

// Existing clients can still arrive here during a rolling deployment.
// Forward only recognized parameters. Bot no longer issues codes or collects credentials.
export function legacyDestination(search: string, language: Language): string | null {
  const link = readHandoffLink(search);
  const origin = siteOrigin(SiteIds.SPACE);
  if (new URLSearchParams(search).get('site') === SiteIds.SPACE) {
    return origin + languagePath(language, '/auth/login');
  }
  return link && link.site !== SiteIds.NOTSOBOT
    ? handoffStartUrl(origin, link.site, language, link.state, link.reauth) : null;
}
