import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Slugs that 301-redirect to a tool page (see src/routes/blog.$slug.tsx).
// Exclude from any public listing so we don't surface dead links.
export const CANNIBAL_REDIRECT_SLUGS: ReadonlySet<string> = new Set([
  "how-to-download-tiktok-videos-without-watermark",
  "how-to-download-trending-tiktok-videos-without-watermark-2026",
  "download-instagram-reels-without-watermark",
  "how-to-download-instagram-videos-without-watermark",
  "instagram-downloader-hd-no-watermark-guide",
  "can-i-download-instagram-reels-complete-guide",
  // Duplicate-content consolidations (blog→blog canonicals)
  "download-tiktok-sound-as-mp3",
  "download-tiktok-sounds-as-mp3-tutorial",
  "ssstik-alternative-free-tiktok-downloader",
  "tiktok-story-download-anonymous",
  "download-tiktok-story-anonymously",
]);

// Off-topic football opinion/meme/reaction posts dilute the site's
// "video downloader" topical focus. Posts in these categories 301-redirect
// to the homepage and are hidden from listings/sitemap.
// Exception: slugs starting with "download-" or "save-" or containing
// "download" are download-intent and stay live (see isOffTopicFootball).
export const OFF_TOPIC_CATEGORIES: ReadonlySet<string> = new Set([
  "Edits",
  "Hot Takes",
  "News & Transfers",
  "News & Trends",
  "Nostalgia",
  "Reactions",
  "Tactical",
]);

export function isOffTopicFootball(
  category: string | null | undefined,
  slug: string,
): boolean {
  if (!category || !OFF_TOPIC_CATEGORIES.has(category)) return false;
  // Keep posts with download/save intent even if mis-categorised.
  if (/(^|-)(download|save)(-|$)/.test(slug)) return false;
  return true;
}

export type BlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  /** Optional aliases some callers use for the cover image. */
  image?: string | null;
  cover?: string | null;
  category: string | null;
  published_at: string | null;
};

export type BlogPostFull = BlogPostSummary & {
  content_md: string;
};

export const listPublishedPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<BlogPostSummary[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("slug,title,excerpt,cover_url,category,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    return ((data ?? []) as BlogPostSummary[]).filter(
      (p) =>
        !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
        !isOffTopicFootball(p.category, p.slug),
    );
  },
);

export const getPostBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) =>
    z.object({ slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/) }).parse(input),
  )
  .handler(async ({ data }): Promise<BlogPostFull | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("blog_posts")
      .select("slug,title,excerpt,cover_url,category,published_at,content_md")
      .eq("status", "published")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return (row as BlogPostFull) ?? null;
  });

export const getRelatedPosts = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string; category?: string | null }) =>
    z
      .object({
        slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/),
        category: z.string().min(1).max(100).nullish(),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<BlogPostSummary[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const base = supabaseAdmin
      .from("blog_posts")
      .select("slug,title,excerpt,cover_url,category,published_at")
      .eq("status", "published")
      .neq("slug", data.slug)
      .order("published_at", { ascending: false });

    if (data.category) {
      const { data: same, error } = await base.eq("category", data.category).limit(6);
      if (error) throw new Error(error.message);
      const sameFiltered = (same ?? []).filter(
        (p) =>
          !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
          !isOffTopicFootball(p.category, p.slug),
      );
      if (sameFiltered.length >= 6) return sameFiltered as BlogPostSummary[];
      const need = 6 - sameFiltered.length;
      const excludeSlugs = [data.slug, ...sameFiltered.map((p) => p.slug)];
      const { supabaseAdmin: admin2 } = await import("@/integrations/supabase/client.server");
      const { data: fill, error: e2 } = await admin2
        .from("blog_posts")
        .select("slug,title,excerpt,cover_url,category,published_at")
        .eq("status", "published")
        .not("slug", "in", `(${excludeSlugs.map((s) => `"${s}"`).join(",")})`)
        .order("published_at", { ascending: false })
        .limit(need);
      if (e2) throw new Error(e2.message);
      return [
        ...sameFiltered,
        ...((fill ?? []) as BlogPostSummary[]).filter(
          (p) =>
            !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
            !isOffTopicFootball(p.category, p.slug),
        ),
      ] as BlogPostSummary[];
    }

    const { data: rows, error } = await base.limit(6);
    if (error) throw new Error(error.message);
    return ((rows ?? []) as BlogPostSummary[]).filter(
      (p) =>
        !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
        !isOffTopicFootball(p.category, p.slug),
    );
  });

export type CategoryListResult = {
  posts: BlogPostSummary[];
  total: number;
  page: number;
  pageSize: number;
  category: string;
};

export const listPostsByCategory = createServerFn({ method: "GET" })
  .inputValidator((input: { category: string; page?: number; pageSize?: number }) =>
    z
      .object({
        category: z.string().min(1).max(100),
        page: z.number().int().min(1).max(1000).optional().default(1),
        pageSize: z.number().int().min(1).max(50).optional().default(12),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<CategoryListResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const from = (data.page - 1) * data.pageSize;
    const to = from + data.pageSize - 1;
    const { data: rows, count, error } = await supabaseAdmin
      .from("blog_posts")
      .select("slug,title,excerpt,cover_url,category,published_at", { count: "exact" })
      .eq("status", "published")
      .ilike("category", data.category)
      .order("published_at", { ascending: false })
      .range(from, to);
    if (error) throw new Error(error.message);
    const filtered = ((rows ?? []) as BlogPostSummary[]).filter(
      (p) =>
        !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
        !isOffTopicFootball(p.category, p.slug),
    );
    return {
      posts: filtered,
      total: Math.max(0, (count ?? 0) - ((rows?.length ?? 0) - filtered.length)),
      page: data.page,
      pageSize: data.pageSize,
      category: data.category,
    };
  });

export const listCategories = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ category: string; count: number }[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("category")
      .eq("status", "published")
      .not("category", "is", null);
    if (error) throw new Error(error.message);
    const counts = new Map<string, number>();
    for (const row of data ?? []) {
      const c = (row as { category: string | null }).category;
      if (!c) continue;
      if (OFF_TOPIC_CATEGORIES.has(c)) continue;
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
  },
);

export const getAdjacentPosts = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) =>
    z.object({ slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/) }).parse(input),
  )
  .handler(
    async ({ data }): Promise<{ prev: BlogPostSummary | null; next: BlogPostSummary | null }> => {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: rows, error } = await supabaseAdmin
        .from("blog_posts")
        .select("slug,title,excerpt,cover_url,category,published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      const all = ((rows ?? []) as BlogPostSummary[]).filter(
        (p) =>
          !CANNIBAL_REDIRECT_SLUGS.has(p.slug) &&
          !isOffTopicFootball(p.category, p.slug),
      );
      const i = all.findIndex((p) => p.slug === data.slug);
      if (i === -1) return { prev: null, next: null };
      // "next" = newer (earlier in DESC list), "prev" = older
      return {
        next: i > 0 ? all[i - 1] : null,
        prev: i < all.length - 1 ? all[i + 1] : null,
      };
    },
  );