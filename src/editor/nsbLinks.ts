// nsb.gg links for a render: the cdn's file link is only ever for loading it, people get its nsb.gg page (the
// viewer: Download, Share, a component embed in Discord)

// A render's page on nsb.gg (the viewer, with Download and Share), never the cdn's link: `cdn.nsb.gg/<vanity>.<ext>` →
// `nsb.gg/<vanity>`. Null for a url that isn't one of the cdn's files
export function nsbPageUrl(cdnUrl: string, query?: Record<string, string>): string | null {
  let parsed: URL;
  try {
    parsed = new URL(cdnUrl);
  } catch {
    return null;
  }
  const vanity = parsed.pathname.replace(/^\/+/, '').split('.')[0];
  if (parsed.hostname !== 'cdn.nsb.gg' || !vanity || vanity.includes('/')) {
    return null;
  }
  const page = new URL(`https://nsb.gg/${vanity}`);
  for (const [ key, value ] of Object.entries(query ?? {})) {
    page.searchParams.set(key, value);
  }
  return page.toString();
}
