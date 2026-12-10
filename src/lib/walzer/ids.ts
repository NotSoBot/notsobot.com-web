// Zero-dependency Walzer track identifiers & URL helpers (safe to import in the main bundle
// without pulling `walzerjs` or song definitions until a user clicks preview).

export const WALZER_TRACK_IDS = [
  'realm_table',
  'tavern_hearth',
  'velvet_lounge',
  'tide_clash',
  'arcane_sanctum',
] as const;

export type WalzerTrackId = (typeof WALZER_TRACK_IDS)[number];

const WALZER_ID_SET = new Set<string>(WALZER_TRACK_IDS);

export function isWalzerTrackId(id: string): id is WalzerTrackId {
  return WALZER_ID_SET.has(id);
}

export function extractWalzerTrackId(urlOrSpec: string | {walzer_track?: string | null, url?: string | null} | null | undefined): WalzerTrackId | null {
  if (!urlOrSpec) {
    return null;
  }
  if (typeof urlOrSpec === 'string') {
    const trimmed = urlOrSpec.trim();
    if (trimmed.startsWith('walzer://')) {
      const id = trimmed.slice('walzer://'.length).trim();
      return isWalzerTrackId(id) ? id : null;
    }
    return isWalzerTrackId(trimmed) ? trimmed : null;
  }
  if (urlOrSpec.walzer_track && isWalzerTrackId(urlOrSpec.walzer_track)) {
    return urlOrSpec.walzer_track;
  }
  if (urlOrSpec.url && urlOrSpec.url.startsWith('walzer://')) {
    const id = urlOrSpec.url.slice('walzer://'.length).trim();
    return isWalzerTrackId(id) ? id : null;
  }
  return null;
}

export function isWalzerUrl(url: string | null | undefined): boolean {
  return Boolean(url && url.trim().startsWith('walzer://'));
}

export function resolveWalzerAssetUrl(subpath: string): string {
  const clean = subpath.replace(/^\/+/, '');
  return `/games-data/walzer/${clean}`;
}
