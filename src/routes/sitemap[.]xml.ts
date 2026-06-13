import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://snaptok.org";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/tiktok-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/instagram-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/facebook-video-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/twitter-video-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/pinterest-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/reels-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/story-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/photo-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-to-mp3", changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-story-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/bulk-video-downloader", changefreq: "weekly", priority: "0.9" },
          { path: "/es", changefreq: "weekly", priority: "0.8" },
          { path: "/id", changefreq: "weekly", priority: "0.8" },
          { path: "/pt", changefreq: "weekly", priority: "0.8" },
          { path: "/blog", changefreq: "daily", priority: "0.8" },
          { path: "/partners", changefreq: "monthly", priority: "0.5" },
        ];

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data } = await supabaseAdmin
            .from("blog_posts")
            .select("slug")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(500);
          for (const row of data ?? []) {
            entries.push({ path: `/blog/${row.slug}`, changefreq: "monthly", priority: "0.7" });
          }
        } catch {
          // sitemap stays valid even if DB read fails
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});