import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://snaptok.org";
const STATIC_LASTMOD = "2026-06-15";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "1.0" },
          { path: "/tiktok-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/instagram-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/facebook-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/twitter-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/pinterest-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/reels-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/story-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/photo-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-to-mp3", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-story-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/bulk-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/es", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/id", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/pt", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/blog", lastmod: STATIC_LASTMOD, changefreq: "daily", priority: "0.8" },
          { path: "/free-tiktok-downloader-mp4", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-downloader-chrome-extension", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/dmca", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/terms", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/contact", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.4" },
          { path: "/privacy", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
        ];

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data } = await supabaseAdmin
            .from("blog_posts")
            .select("slug,published_at")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(500);
          for (const row of data ?? []) {
            entries.push({ path: `/blog/${row.slug}`, lastmod: row.published_at?.slice(0, 10), changefreq: "monthly", priority: "0.7" });
          }
        } catch {
          // sitemap stays valid even if DB read fails
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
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