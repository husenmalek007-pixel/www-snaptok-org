import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type BlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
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
    return (data ?? []) as BlogPostSummary[];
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
      const { data: same, error } = await base.eq("category", data.category).limit(3);
      if (error) throw new Error(error.message);
      if (same && same.length >= 3) return same as BlogPostSummary[];
      const need = 3 - (same?.length ?? 0);
      const excludeSlugs = [data.slug, ...(same ?? []).map((p) => p.slug)];
      const { supabaseAdmin: admin2 } = await import("@/integrations/supabase/client.server");
      const { data: fill, error: e2 } = await admin2
        .from("blog_posts")
        .select("slug,title,excerpt,cover_url,category,published_at")
        .eq("status", "published")
        .not("slug", "in", `(${excludeSlugs.map((s) => `"${s}"`).join(",")})`)
        .order("published_at", { ascending: false })
        .limit(need);
      if (e2) throw new Error(e2.message);
      return [...(same ?? []), ...(fill ?? [])] as BlogPostSummary[];
    }

    const { data: rows, error } = await base.limit(3);
    if (error) throw new Error(error.message);
    return (rows ?? []) as BlogPostSummary[];
  });