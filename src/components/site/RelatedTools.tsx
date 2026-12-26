import { Link } from "@tanstack/react-router";
import { AVAILABLE_PLATFORMS, type PlatformConfig } from "@/lib/platforms";

interface Props {
  /** Slugs to exclude (e.g. the current tool). */
  excludeSlugs?: string[];
  /** Prefer these platform slugs first (topical relevance). */
  preferSlugs?: string[];
  /** Max cards to show. Defaults to 6. */
  limit?: number;
  title?: string;
  description?: string;
}

/**
 * Internal-link block linking blog posts and tool pages out to other
 * downloader tools. Improves crawl depth + topical clustering.
 */
export function RelatedTools({
  excludeSlugs = [],
  preferSlugs = [],
  limit = 6,
  title = "Related downloader tools",
  description = "Free browser tools for social video — no signup, no watermark.",
}: Props) {
  const excluded = new Set(excludeSlugs);
  const preferred: PlatformConfig[] = [];
  const rest: PlatformConfig[] = [];
  for (const p of AVAILABLE_PLATFORMS) {
    if (excluded.has(p.slug)) continue;
    (preferSlugs.includes(p.slug) ? preferred : rest).push(p);
  }
  preferred.sort(
    (a, b) => preferSlugs.indexOf(a.slug) - preferSlugs.indexOf(b.slug),
  );
  const tools = [...preferred, ...rest].slice(0, limit);
  if (tools.length === 0) return null;

  return (
    <section
      aria-labelledby="related-tools-heading"
      className="mt-16 border-t border-border/60 pt-10"
    >
      <h2
        id="related-tools-heading"
        className="text-2xl font-bold tracking-tight"
      >
        {title}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((p) => (
          <Link
            key={p.slug}
            to={p.path}
            className="group rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
          >
            <p className="font-semibold group-hover:text-primary">
              {p.shortName} downloader
            </p>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {p.tagline}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/**
 * Pick likely-relevant tool slugs from a blog post title/category so the
 * related-tools block feels topical rather than random.
 */
export function inferRelatedToolSlugs(
  ...texts: (string | null | undefined)[]
): string[] {
  const blob = texts.filter(Boolean).join(" ").toLowerCase();
  const matches: string[] = [];
  const rules: Array<[RegExp, string]> = [
    [/tiktok.*(mp3|audio|sound)/, "tiktok-mp3"],
    [/tiktok/, "tiktok"],
    [/reels?/, "reels"],
    [/instagram|insta\b|ig\b/, "instagram"],
    [/facebook|fb\b/, "facebook"],
    [/twitter|\bx\b/, "twitter"],
    [/pinterest/, "pinterest"],
    [/stor(y|ies)/, "story"],
    [/photo|image|picture/, "photo"],
  ];
  for (const [re, slug] of rules) {
    if (re.test(blob) && !matches.includes(slug)) matches.push(slug);
  }
  return matches;
}