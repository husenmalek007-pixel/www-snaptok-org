import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import {
  getPostBySlug,
  getRelatedPosts,
  getAdjacentPosts,
  type BlogPostFull,
  type BlogPostSummary,
  isOffTopicFootball,
  OFF_TOPIC_CATEGORIES,
} from "@/lib/blog.functions";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";
import { linkifySnaptok } from "@/lib/linkify-snaptok";
import { BlogToolCTA } from "@/components/site/BlogToolCTA";
import { ReadingProgress } from "@/components/site/ReadingProgress";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import {
  RelatedTools,
  inferRelatedToolSlugs,
} from "@/components/site/RelatedTools";

// Cannibalisation consolidation: blog posts whose intent overlaps a tool/money
// page get 301-redirected to that page. Keeps one canonical target per intent
// and avoids Google ranking blog posts over tool pages for converting queries.
const CANNIBAL_REDIRECTS: Record<string, string> = {
  "how-to-download-tiktok-videos-without-watermark": "/tiktok-downloader",
  "how-to-download-trending-tiktok-videos-without-watermark-2026": "/tiktok-downloader",
  "download-instagram-reels-without-watermark": "/instagram-downloader",
  "how-to-download-instagram-videos-without-watermark": "/instagram-downloader",
  "instagram-downloader-hd-no-watermark-guide": "/instagram-downloader",
  "can-i-download-instagram-reels-complete-guide": "/instagram-downloader",
  // Duplicate-content consolidations (blog→blog canonicals)
  "download-tiktok-sound-as-mp3": "/blog/tiktok-mp3-download-guide",
  "download-tiktok-sounds-as-mp3-tutorial": "/blog/tiktok-mp3-download-guide",
  "ssstik-alternative-free-tiktok-downloader": "/blog/ssstik-alternative",
  "tiktok-story-download-anonymous": "/blog/tiktok-story-downloader-guide",
  "download-tiktok-story-anonymously": "/blog/tiktok-story-downloader-guide",
};

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const redirectTo = CANNIBAL_REDIRECTS[params.slug];
    if (redirectTo) {
      throw redirect({ to: redirectTo, statusCode: 301 });
    }
    const post = await getPostBySlug({ data: { slug: params.slug } });
    if (!post) throw notFound();
    // Off-topic football opinion/meme/reaction posts dilute topical focus.
    // Phase 1 (now): render with noindex,follow so Google deindexes them while
    //   organic traffic naturally bleeds out. Internal listings/sitemap
    //   already exclude them (see src/lib/blog.functions.ts).
    // Phase 2 (in 2–4 weeks): flip `OFF_TOPIC_REDIRECT_ENABLED` to true to
    //   swap noindex for a 301 to "/".
    const offTopic = isOffTopicFootball(post.category, post.slug);
    const OFF_TOPIC_REDIRECT_ENABLED = false;
    if (offTopic && OFF_TOPIC_REDIRECT_ENABLED) {
      throw redirect({ to: "/", statusCode: 301 });
    }
    const [related, adjacent] = await Promise.all([
      getRelatedPosts({ data: { slug: post.slug, category: post.category } }),
      getAdjacentPosts({ data: { slug: post.slug } }),
    ]);
    return { post, related, offTopic, adjacent };
  },
  head: ({ loaderData }) => {
    const data = loaderData as
      | { post: BlogPostFull; offTopic?: boolean }
      | undefined;
    const post = data?.post;
    if (!post) {
      return { meta: [{ title: "Post not found — SnapTok" }] };
    }
    const offTopic = data?.offTopic ?? false;
    const url = `https://www.snaptok.org/blog/${post.slug}`;
    const SUFFIX = " — SnapTok";
    const MAX = 60;
    // Rule: append brand suffix only if it fits within MAX. Otherwise drop
    // the suffix so the full title stays intact (og:title already carries brand).
    const metaTitle =
      post.title.length + SUFFIX.length <= MAX
        ? `${post.title}${SUFFIX}`
        : post.title.length <= MAX
          ? post.title
          : `${post.title.slice(0, MAX - 1).trimEnd()}…`;
    const ogImage = post.cover_url
      ? (post.cover_url.startsWith("http")
          ? post.cover_url
          : `https://www.snaptok.org${post.cover_url}`)
      : "https://www.snaptok.org/assets/snaptok-og-default.jpg";
    return {
      meta: [
        { title: metaTitle },
        { name: "description", content: post.excerpt ?? post.title },
        ...(offTopic ? [{ name: "robots", content: "noindex, follow" }] : []),
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt ?? post.title },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: post.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.excerpt ?? post.title },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: offTopic ? [] : [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.published_at,
            dateModified: post.published_at,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: {
              "@type": "Organization",
              name: "SnapTok editorial team",
              url: "https://www.snaptok.org/about",
            },
            publisher: {
              "@type": "Organization",
              name: "SnapTok",
              logo: {
                "@type": "ImageObject",
                url: "https://www.snaptok.org/assets/snaptok-logo.png",
              },
            },
            image: [ogImage],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snaptok.org/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.snaptok.org/blog" },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Couldn't load post</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Post not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">
        ← Back to blog
      </Link>
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post, related, adjacent } = Route.useLoaderData() as {
    post: BlogPostFull;
    related: BlogPostSummary[];
    adjacent: { prev: BlogPostSummary | null; next: BlogPostSummary | null };
  };
  const relatedToolSlugs = inferRelatedToolSlugs(post.title, post.category, post.excerpt);
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <ReadingProgress />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title },
        ]}
      />
      <header className="mt-6">
        {post.category && !OFF_TOPIC_CATEGORIES.has(post.category) && (
          <Link
            to="/blog/category/$slug"
            params={{
              slug: post.category
                .toLowerCase()
                .replace(/&/g, "and")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
            }}
            className="text-xs font-medium uppercase tracking-wider text-primary hover:underline"
          >
            {post.category}
          </Link>
        )}
        <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        {post.published_at && (
          <p className="mt-4 text-sm text-muted-foreground">
            {new Date(post.published_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
      </header>
      {post.cover_url && (
        <img
          src={post.cover_url}
          alt={post.title}
          width={1536}
          height={896}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="mt-8 aspect-[16/9] w-full rounded-xl border border-border/60 object-cover"
        />
      )}
      <BlogToolCTA category={post.category} title={post.title} />
      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-a:text-primary">
        <ReactMarkdown
          components={{
            h1: ({ children, ...rest }) => <h2 {...rest}>{children}</h2>,
            a: ({ href, children, ...rest }) => {
              const isSnaptok =
                typeof href === "string" && /(^|\/\/)snaptok\.org/i.test(href);
              return (
                <a
                  href={href}
                  {...rest}
                  {...(isSnaptok ? { rel: "dofollow" } : {})}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {linkifySnaptok(post.content_md)}
        </ReactMarkdown>
      </div>

      <div className="mt-10">
        <AdSlot slot={AD_SLOTS.blogInArticle} />
      </div>

      {(adjacent.prev || adjacent.next) && (
        <nav
          aria-label="Post navigation"
          className="mt-16 grid gap-4 border-t border-border/60 pt-10 sm:grid-cols-2"
        >
          {adjacent.prev ? (
            <Link
              to="/blog/$slug"
              params={{ slug: adjacent.prev.slug }}
              className="group flex flex-col rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                ← Previous
              </span>
              <span className="mt-2 text-base font-semibold leading-snug tracking-tight group-hover:text-primary">
                {adjacent.prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next ? (
            <Link
              to="/blog/$slug"
              params={{ slug: adjacent.next.slug }}
              className="group flex flex-col rounded-xl border border-border/60 bg-card p-5 text-right transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Next →
              </span>
              <span className="mt-2 text-base font-semibold leading-snug tracking-tight group-hover:text-primary">
                {adjacent.next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section className="mt-16 border-t border-border/60 pt-10">
          <h2 className="text-2xl font-bold tracking-tight">Related guides</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            More tutorials for downloading football content and social videos.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                {p.category && !OFF_TOPIC_CATEGORIES.has(p.category) && (
                  <p className="text-[11px] font-medium uppercase tracking-wider text-primary">
                    {p.category}
                  </p>
                )}
                <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight group-hover:text-primary">
                  {p.title}
                </h3>
                {p.excerpt && (
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      <RelatedTools preferSlugs={relatedToolSlugs} limit={6} />

      <div className="mt-12">
        <AdSlot slot={AD_SLOTS.blogBottom} size="leaderboard" />
      </div>
    </article>
  );
}