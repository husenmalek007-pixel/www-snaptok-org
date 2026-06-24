import { createFileRoute, Link } from "@tanstack/react-router";
import {
  listPublishedPosts,
  OFF_TOPIC_CATEGORIES,
  type BlogPostSummary,
} from "@/lib/blog.functions";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";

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
      { property: "og:url", content: "https://snaptok.org/blog" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://snaptok.org/blog" }],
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

      <div className="mb-10">
        <AdSlot slot={AD_SLOTS.blogTop} />
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">No posts published yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const readMin = Math.max(3, Math.ceil(((p.excerpt?.length ?? 400) + 600) / 200));
            return (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-white transition-colors hover:border-primary/50"
              >
                {p.cover_url && (
                  <img
                    src={p.cover_url}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="h-40 w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-5">
                  {p.category && !OFF_TOPIC_CATEGORIES.has(p.category) && (
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      {p.category}
                    </p>
                  )}
                  <h2 className="mt-2 text-[15px] font-medium leading-snug text-foreground group-hover:text-primary">
                    {p.title}
                  </h2>
                  {p.excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {p.excerpt}
                    </p>
                  )}
                  <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted-foreground">
                    {p.published_at && (
                      <span>
                        {new Date(p.published_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                    {p.published_at && <span aria-hidden>·</span>}
                    <span>{readMin} min read</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
