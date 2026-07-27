// Single source of truth for the canonical site origin.
// Every canonical/OG/JSON-LD/sitemap/IndexNow URL must derive from this.
export const SITE_HOST = "www.snaptok.org";
export const SITE_URL = `https://${SITE_HOST}`;

/** Absolute canonical URL for a site-relative path ("/blog" → "https://…/blog"). */
export function siteUrl(path = "/"): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
