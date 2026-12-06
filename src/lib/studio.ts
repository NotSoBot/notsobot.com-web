// notsostudio.com (domain-split-plan.md): the media editor, its template hub, the MediaScript docs and the editor's
// guide moved there. This site links out to them (the worker 301s their old paths here), in the reader's language,
// on the studio site beside this one (production, beta, a dev server: src/sites.ts)
import { useQuery } from '@tanstack/react-query';

import { isOwner, useAuth } from '@/auth';
import { languagePath, type Language } from '@/i18n/languages';
import { studioApiRequest } from '@/lib/api/client';
import { SiteIds, siteOrigin } from '@/sites';


// the editor's start screen, `?effect=` / `?generator=` open it on one (the commands page's "Try it in the editor")
export const STUDIO_EDITOR_PATH = '/editor';

export function studioPageUrl(path: string, language: Language): string {
  return `${siteOrigin(SiteIds.STUDIO)}${languagePath(language, path)}`;
}


// `GET /editor/access` on the api's studio surface: who the editor is open to (its `EDITOR_PUBLIC`)
type EditorAccess = {access: 'everyone' | 'owners'};

// Whether to show this site's links to the editor (the navbar's Studio): owners always, everyone logged in once the
// api says it's open to everyone, nobody logged out. While the answer is loading or couldn't be had it's a no, a link
// that shows up late is better than one that leads to a closed door
export function useStudioEditorAccess(): boolean {
  const { user, isAuthenticated } = useAuth();
  const owner = isOwner(user);
  const query = useQuery({
    queryKey: ['studio', 'editor', 'access'],
    queryFn: ({ signal }) => studioApiRequest<EditorAccess>('/editor/access', {auth: false, signal}),
    enabled: isAuthenticated && !owner,
    staleTime: 5 * 60 * 1000,
    select: (data) => data.access,
  });
  return owner || (isAuthenticated && query.data === 'everyone');
}
