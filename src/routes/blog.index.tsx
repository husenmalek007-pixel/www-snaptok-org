import { createFileRoute, Link } from "@tanstack/react-router";
import { PLATFORMS } from "@/lib/platforms";
import {
  listPublishedPosts,
  OFF_TOPIC_CATEGORIES,
  type BlogPostSummary,
} from "@/lib/blog.functions";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";
import { siteUrl } from "@/lib/site-url";

const FEATURED_CATEGORIES: { slug: string; label: string }[] = [
  { slug: "instagram", label: "Instagram" },
  { slug: "tiktok", label: "TikTok" },
  { slug: "facebook", label: "Facebook" },
  { slug: "guides", label: "Guides" },
  { slug: "tips", label: "Tips" },
  { slug: "tutorials", label: "Tutorials" },
];

const CATEGORY_COLORS: Record<string, string> = {
  instagram: "text-sky-600",
  tiktok: "text-pink-600",
  sports: "text-red-600",
  football: "text-red-600",
  guides: "text-emerald-600",
  facebook: "text-blue-700",
  twitter: "text-slate-700",
  x: "text-slate-700",
  pinterest: "text-rose-600",
  youtube: "text-red-600",
};

function categoryColor(category: string): string {
  return CATEGORY_COLORS[category.toLowerCase()] ?? "text-emerald-600";
}

function readTimeFor(p: BlogPostSummary): number {
  return Math.max(3, Math.ceil(((p.excerpt?.length ?? 400) + 600) / 200));
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — SnapTok | Guides for downloading TikTok, Reels & more" },
      {
        name: "description",
        content:
          "Tutorials and tips for downloading videos, Reels, Stories and photos from TikTok, Instagram, Facebook, X and Pinterest in HD.",
      },
      { property: "og:title", content: "SnapTok Blog — Download guides & tutorials" },
      {
        property: "og:description",
        content:
          "How-to guides for saving social media content from TikTok, Instagram, Facebook, X and Pinterest.",
      },
      { property: "og:url", content: siteUrl("/blog") },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: siteUrl("/blog") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Blog", item: siteUrl("/blog") },
              ],
            },
            {
              "@type": "CollectionPage",
              "@id": siteUrl("/blog"),
              url: siteUrl("/blog"),
              name: "SnapTok Blog",
              description:
                "Tutorials and tips for downloading videos, Reels, Stories and photos from TikTok, Instagram, Facebook, X and Pinterest in HD.",
              inLanguage: "en",
              isPartOf: { "@type": "WebSite", name: "SnapTok", url: siteUrl("/") },
              about: { "@type": "Thing", name: "Social media video downloading" },
            },
          ],
        }),
      },
    ],
  }),
  loader: () => listPublishedPosts(),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Couldn't load posts</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => <div className="px-4 py-16 text-center">No posts yet.</div>,
  component: BlogIndex,
});

function BlogIndex() {
  const posts = Route.useLoaderData() as BlogPostSummary[];
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="mb-12 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">SnapTok Blog</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Guides for downloading social media
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Step-by-step tutorials for saving TikToks, Reels, Stories, football highlights and more.
        </p>
      </header>

      <nav aria-label="Browse by category" className="mb-8 flex flex-wrap justify-center gap-2">
        {FEATURED_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to="/blog/category/$slug"
            params={{ slug: c.slug }}
            className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
          >
            {c.label}
          </Link>
        ))}
      </nav>

      <section aria-label="Downloader tools" className="mb-10">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Popular downloaders
          </h2>
          <Link to="/" className="text-xs text-primary hover:underline">See all tools →</Link>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <li key={p.slug}>
              <Link
                to={p.path}
                className="block rounded-xl border border-border/60 bg-white px-4 py-3 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                <p className="text-sm font-semibold">{p.shortName}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{p.tagline}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mb-10">
        <AdSlot slot={AD_SLOTS.blogTop} size="leaderboard" />
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">No posts published yet.</p>
      ) : (
        <>
          {(() => {
            const [featured, ...rest] = posts;
            const fRead = readTimeFor(featured);
            const fCatVisible =
              featured.category && !OFF_TOPIC_CATEGORIES.has(featured.category);
            return (
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="group mb-8 grid overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-foreground/40 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
              >
                {featured.cover_url && (
                  <img
                    src={featured.cover_url}
                    alt={featured.title}
                    loading="eager"
                    decoding="async"
                    className="h-56 w-full object-cover md:h-full md:max-h-[420px]"
                  />
                )}
                <div className="flex flex-col justify-center p-6 md:p-10">
                  {fCatVisible && (
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${categoryColor(featured.category!)}`}
                    >
                      {featured.category}
                    </p>
                  )}
                  <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground group-hover:text-foreground md:text-3xl">
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2 md:text-base">
                      {featured.excerpt}
                    </p>
                  )}
                  <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                    {featured.published_at && (
                      <>
                        <span>{formatDate(featured.published_at)}</span>
                        <span aria-hidden>·</span>
                      </>
                    )}
                    <span>{fRead} min read</span>
                  </div>
                </div>
              </Link>
            );
          })()}

          <div className="grid gap-6 sm:grid-cols-2">
            {posts.slice(1).map((p) => {
              const readMin = readTimeFor(p);
              const catVisible = p.category && !OFF_TOPIC_CATEGORIES.has(p.category);
              return (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-foreground/40"
                >
                  {p.cover_url && (
                    <img
                      src={p.cover_url}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      className="h-[200px] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {catVisible && (
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${categoryColor(p.category!)}`}
                      >
                        {p.category}
                      </p>
                    )}
                    <h3 className="mt-2 text-[17px] font-bold leading-snug tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    {p.excerpt && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                        {p.excerpt}
                      </p>
                    )}
                    <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted-foreground">
                      {p.published_at && (
                        <>
                          <span>{formatDate(p.published_at)}</span>
                          <span aria-hidden>·</span>
                        </>
                      )}
                      <span>{readMin} min read</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
