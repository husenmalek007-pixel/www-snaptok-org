import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://www.snaptok.org";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/feed.xml")({
  server: {
    handlers: {
      GET: async () => {
        const items: string[] = [];
        let latest = new Date().toUTCString();

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { CANNIBAL_REDIRECT_SLUGS, isOffTopicFootball } = await import("@/lib/blog.functions");
          const { data } = await supabaseAdmin
            .from("blog_posts")
            .select("slug,title,excerpt,category,published_at")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(50);

          for (const row of data ?? []) {
            if (CANNIBAL_REDIRECT_SLUGS.has(row.slug)) continue;
            if (isOffTopicFootball(row.category, row.slug)) continue;
            const link = `${BASE_URL}/blog/${row.slug}`;
            const pubDate = row.published_at
              ? new Date(row.published_at).toUTCString()
              : new Date().toUTCString();
            items.push(
              [
                `    <item>`,
                `      <title>${escapeXml(row.title ?? row.slug)}</title>`,
                `      <link>${link}</link>`,
                `      <guid isPermaLink="true">${link}</guid>`,
                `      <description>${escapeXml(row.excerpt ?? "")}</description>`,
                `      <pubDate>${pubDate}</pubDate>`,
              ].join("\n") + `\n    </item>`,
            );
          }
          if (data?.[0]?.published_at) latest = new Date(data[0].published_at).toUTCString();
        } catch {
          // feed stays valid even if DB read fails
        }

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
          `  <channel>`,
          `    <title>SnapTok Blog</title>`,
          `    <link>${BASE_URL}/blog</link>`,
          `    <description>Guides, tips, and tutorials on downloading TikTok, Instagram, Facebook, and more.</description>`,
          `    <language>en</language>`,
          `    <lastBuildDate>${latest}</lastBuildDate>`,
          `    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
          ...items,
          `  </channel>`,
          `</rss>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});