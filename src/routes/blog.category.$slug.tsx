import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  listCategories,
  listPostsByCategory,
  type CategoryListResult,
  OFF_TOPIC_CATEGORIES,
} from "@/lib/blog.functions";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getCategoryIntro(category: string): string[] {
  const name = category.trim();
  const lower = name.toLowerCase();
  const map: Record<string, string[]> = {
    facebook: [
      `Everything you need to download Facebook videos, Reels and Watch clips in HD — public posts, group videos, page uploads and live replays. Each guide walks through the exact steps for desktop and mobile, including how to grab the share link from inside the Facebook app when the URL bar is hidden.`,
      `These ${name} posts also cover the edge cases people actually hit: private videos you can't download (and the legal alternatives), audio-only MP3 extraction, and how to fix the "this video is unavailable" message when a share link expires.`,
      `Pair these tutorials with the SnapTok Facebook downloader for the fastest path from share link to saved file.`,
    ],
    tiktok: [
      `TikTok-focused tutorials covering the questions every TikTok user eventually Googles: how to save a TikTok without the watermark, how to download a sound as MP3, how to grab a TikTok story before it expires, and how to do it from an iPhone or Android phone without installing a sketchy app.`,
      `These ${name} guides are written against the current TikTok app and are re-tested every few weeks as TikTok ships changes — when something breaks (a share menu moves, a URL format changes), the posts are updated rather than left to rot.`,
      `Every post links back to the matching tool on snaptok.org so you can read the guide, copy a TikTok link, and try it immediately.`,
    ],
    guides: [
      `General social-media downloading guides — the cross-platform stuff that applies whether you're saving from TikTok, Instagram, Facebook, YouTube, Twitter / X, Pinterest or Reddit. Think setup explainers, format comparisons (MP4 vs MOV, MP3 vs M4A), and "which downloader to use when" decision trees.`,
      `These ${name} are written for creators, students, marketers and journalists who need to archive social content reliably. We cover the fundamentals once so the platform-specific posts don't have to repeat them.`,
      `Start here if you're new to snaptok.org — then jump into the tutorials category for step-by-step walkthroughs.`,
    ],
    sports: [
      `Guides for downloading sports highlights, goals, knockouts and match clips from social media — Premier League, Champions League, NBA, F1, UFC, NFL, cricket and beyond. We focus on the legal grey area: how to save the public clips fans repost, not the broadcaster feeds.`,
      `These ${name} posts also explain how to find official highlight reels on club and league accounts (where downloading is generally fine for personal viewing) versus pirated full-match uploads (which we will never link to).`,
      `Pair these guides with the SnapTok TikTok, Instagram and X downloaders to build a personal highlight archive.`,
    ],
    tips: [
      `Short, sharp social media tips and tricks — the kind of one-paragraph improvements that compound over time. Better hashtag selection, faster posting workflows, smarter use of native scheduling tools, and the small UX shortcuts inside each app that most people never discover.`,
      `These ${name} cover TikTok, Instagram, YouTube, X and Reddit. Each one is a single focused idea you can act on in under five minutes — no 3,000-word think-pieces, no "10 ways to do X" filler.`,
      `Bookmark this category and skim it weekly; new tips drop most weeks.`,
    ],
    tutorials: [
      `Step-by-step ${name.toLowerCase()} for saving high-quality video from TikTok, Instagram Reels, YouTube Shorts, Facebook, Twitter / X and Pinterest. Every guide is written and screenshot-tested on the current version of each app so the steps you see actually match what's on your screen.`,
      `If you're new to SnapTok, these tutorials are the fastest way in: how to grab a TikTok without the watermark, how to pull MP3 audio from a video, how to keep original HD quality when reposting between platforms, and how to do it all from an iPhone, Android phone or desktop browser without installing anything.`,
      `Browse the posts below or jump straight to the tool you need from the homepage on snaptok.org — every tutorial links back to the matching downloader so you can read, then immediately try.`,
    ],
    twitter: [
      `Guides for downloading videos from X (formerly Twitter) — single-video tweets, threaded videos, Spaces audio replays and quoted-tweet media. Each post walks through the share-link flow on the X app for iPhone, Android and desktop web, plus the workarounds for "this post is unavailable" errors.`,
      `These ${name} also cover the trickier cases: long-form X video uploads, Community posts, and how to grab the highest available bitrate when X auto-serves a compressed mobile stream.`,
      `Use these tutorials alongside the SnapTok X / Twitter downloader for one-click MP4 saves with no X account required.`,
    ],
    "how-it-works": [
      `Behind-the-scenes explainers on how social media video downloaders actually work — what the share link contains, how platforms serve video (HLS vs DASH vs progressive MP4), why some clips download silent, and what "watermark removal" really means under the hood.`,
      `These ${name} posts are written for the curious — creators, developers and journalists who want to understand the plumbing rather than just push a button. We cover topics like the difference between a TikTok with and without a watermark URL, how Reddit splits audio from video, and why Vimeo gates some uploads.`,
      `If you ever wondered "how does snaptok.org actually do this?" — start here.`,
    ],
    edits: [
      `Short, opinionated breakdowns of viral football edits, transitions and aesthetic clips — what makes them work, how creators source the footage, and how to repost them without losing quality. Useful whether you make edits yourself or just want to understand why certain styles blow up on TikTok and Reels.`,
      `Expect commentary on nostalgia edits, hype edits, slow-mo aesthetic montages, audio-led cuts and meme formats, plus practical notes on resolution, frame rate and watermark removal so the version you save looks as clean as the original.`,
      `New ${lower} drop most weeks during the European football season.`,
    ],
    "hot takes": [
      `Opinion posts on football, creator culture and the platforms creators live on. Hot takes are deliberately argumentative — we pick a side, defend it with evidence, and leave the comments open for you to disagree.`,
      `Topics range from tactical re-evaluations of legendary players, to controversial calls about leagues, managers and rule changes, to predictions about transfers, kit reveals and end-of-season tables. Every post is written by someone who actually watches the games, not aggregated from Twitter threads.`,
      `If you came here from a SnapTok download page looking for something to read while a video saves — this is the section to bookmark.`,
    ],
  };
  return (
    map[lower] ?? [
      `Curated ${name.toLowerCase()} posts from the SnapTok blog covering downloads, edits, creator workflows and the social platforms creators publish on. Every post is written or reviewed by someone who uses these tools daily.`,
      `Use this page as a jumping-off point: skim the post titles below, open the ones that match what you're trying to do, and follow the in-post links back to the matching SnapTok downloader when a guide references one.`,
      `New ${name.toLowerCase()} content is published regularly — bookmark this page or check back from the main blog index.`,
    ]
  );
}

// Plain coercion instead of zod: `validateSearch` is critical route config, so it
// is never code-split — a single zod import here shipped the whole schema library
// in the initial bundle of every page on the site.
// Invalid input (e.g. `?page=abc`) collapses to `undefined` instead of 500'ing.
// Coercion is applied again in `loaderDeps` and in the component because the
// router hands the raw (string) query value to those callbacks.
function toPage(raw: unknown): number | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 1000) return undefined;
  return n;
}

function validatePageSearch(search: Record<string, unknown>): { page?: number } {
  const page = toPage(search.page);
  return page === undefined ? {} : { page };
}

export const Route = createFileRoute("/blog/category/$slug")({
  validateSearch: validatePageSearch,
  loaderDeps: ({ search }) => ({ page: toPage(search.page) }),
  loader: async ({ params, deps }) => {
    // Off-topic football categories (Edits, Hot Takes, Reactions, etc.) are
    // hidden from listCategories(), but a direct hit on /blog/category/hot-takes
    // must still resolve so we can serve a noindex response (Phase 1 of the
    // off-topic cleanup — see src/routes/blog.$slug.tsx for Phase 2).
    const offTopicCategoryName = (() => {
      for (const c of OFF_TOPIC_CATEGORIES) {
        if (slugify(c) === params.slug) return c;
      }
      return null;
    })();
    const cats = await listCategories();
    const match =
      cats.find((c) => slugify(c.category) === params.slug) ??
      (offTopicCategoryName
        ? { category: offTopicCategoryName, count: 0 }
        : undefined);
    if (!match) throw notFound();
    // Clamp out-of-range pages (?page=999) to the last existing page — asking
    // the DB for a range past the row count throws "Requested range not
    // satisfiable" and rendered a 500 on these noindex pages.
    const pageSize = 12;
    const maxPage = Math.max(1, Math.ceil((match.count || 0) / pageSize));
    const page = Math.min(deps.page ?? 1, maxPage);
    const result = await listPostsByCategory({
      data: { category: match.category, page, pageSize },
    });
    return { result, categories: cats, offTopic: offTopicCategoryName !== null };
  },
  head: ({ params, loaderData }) => {
    const data = loaderData as
      | { result: CategoryListResult; categories: { category: string; count: number }[]; offTopic?: boolean }
      | undefined;
    const name = data?.result.category ?? params.slug;
    const total = data?.result.total ?? 0;
    const title = `${name} guides — SnapTok Blog`;
    const description = `Browse ${total} ${name} tutorials and tips for downloading and saving social media content.`;
    const url = `https://www.snaptok.org/blog/category/${params.slug}`;
    const page = data?.result.page ?? 1;
    const offTopic = data?.offTopic ?? false;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        // All category pages are noindex,follow — thin aggregation pages that
        // dilute crawl budget; individual posts remain the indexable canonical.
        { name: "robots", content: "noindex, follow" },
        ...(offTopic || page > 1 ? [] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Couldn't load category</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Category not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">
        ← Back to blog
      </Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { result, categories } = Route.useLoaderData() as {
    result: CategoryListResult;
    categories: { category: string; count: number }[];
  };
  const { slug } = Route.useParams();
  const { page: pageRaw } = Route.useSearch();
  const page = toPage(pageRaw) ?? 1;
  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  const intro = getCategoryIntro(result.category);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="mb-10">
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
          ← All posts
        </Link>
        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-primary">Category</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{result.category}</h1>
        <p className="mt-3 text-muted-foreground">
          {result.total} {result.total === 1 ? "post" : "posts"} in this category.
        </p>
        <div className="mt-6 space-y-3 text-sm text-muted-foreground leading-relaxed max-w-3xl">
          {intro.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {categories.length > 1 && (
        <nav aria-label="Categories" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => {
            const cSlug = c.category
              .toLowerCase()
              .replace(/&/g, "and")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            const active = cSlug === slug;
            return (
              <Link
                key={cSlug}
                to="/blog/category/$slug"
                params={{ slug: cSlug }}
                className={
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors " +
                  (active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground")
                }
              >
                {c.category} ({c.count})
              </Link>
            );
          })}
        </nav>
      )}

      {result.posts.length === 0 ? (
        <p className="text-center text-muted-foreground">No posts in this category yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {result.posts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              {p.category && (
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {p.category}
                </p>
              )}
              <h2 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-primary">
                {p.title}
              </h2>
              {p.excerpt && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
              )}
              {p.published_at && (
                <p className="mt-4 text-xs text-muted-foreground">
                  {new Date(p.published_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex items-center justify-between border-t border-border/60 pt-6"
        >
          {page > 1 ? (
            <Link
              to="/blog/category/$slug"
              params={{ slug }}
              search={page - 1 > 1 ? { page: page - 1 } : {}}
              className="text-sm font-medium text-primary hover:underline"
            >
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              to="/blog/category/$slug"
              params={{ slug }}
              search={{ page: page + 1 }}
              className="text-sm font-medium text-primary hover:underline"
            >
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}