import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://snaptok.org";
const STATIC_LASTMOD = "2026-06-15";

// Category slugs intentionally excluded from sitemap (low value / no inbound links)
const EXCLUDED_CATEGORY_SLUGS = new Set(["how-it-works", "sports"]);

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
          { path: "/youtube-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/reddit-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/soundcloud-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/spotify-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/twitch-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/linkedin-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/snapchat-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/vimeo-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/threads-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/dailymotion-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/tiktok-to-mp4", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-video-downloader-hd", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-caption-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/es", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/id", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/pt", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/vn", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/th", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/de", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/vn/tiktok-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/vn/to-mp3", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/vn/story-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/th/tiktok-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/th/to-mp3", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/th/story-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/de/tiktok-wasserzeichen-entfernen", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/de/zu-mp3", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/de/story-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/blog", lastmod: STATIC_LASTMOD, changefreq: "daily", priority: "0.8" },
          { path: "/tiktok-profile-picture-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-pfp-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-thumbnail-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-slideshow-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/tiktok-profile-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/youtube-shorts-downloader", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/tiktok-downloader-iphone", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/tiktok-downloader-android", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/instagram-downloader-iphone", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/instagram-downloader-android", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/facebook-video-downloader-iphone", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/facebook-video-downloader-android", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/twitter-video-downloader-iphone", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/twitter-video-downloader-android", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/pinterest-video-downloader-iphone", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/pinterest-video-downloader-android", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.7" },
          { path: "/is-snaptok-safe", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/research/tiktok-downloader-speed-test-2026", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/faq/how-to-save-tiktok-video", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/faq/how-to-download-instagram-reels", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/faq/tiktok-downloader-without-watermark", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/faq/is-it-legal-to-download-tiktok", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/faq/best-free-video-downloader", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/snaptik-alternative", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ssstik-alternative", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ssstik-alternative-free-tiktok-downloader", lastmod: "2026-06-27", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/savett-alternative", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/snaptok-vs-snaptik", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/snaptok-vs-ssstik", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-download-tiktok-without-watermark", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/how-to-download-instagram-reels-on-pc", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-save-tiktok-to-camera-roll", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/download-tiktok-sound-as-mp3", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-download-facebook-videos-hd", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-download-twitter-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-download-pinterest-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-download-private-instagram-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/does-tiktok-notify-downloads", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-to-mp3-converter-free-2026", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-audio-downloader-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-story-downloader-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/download-tiktok-sound-mp3", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-saver-best-tools", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/tiktok-mp3-download-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/douyin-downloader-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/tiktok-video-download-hd-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/tiktok-caption-copy-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/tiktok-story-download-anonymous", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          // Batch 2 — high-volume informational blog posts
          { path: "/blog/how-to-save-tiktok-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/how-to-download-tiktok-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/why-cant-save-tiktoks", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/copy-tiktok-video-link", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/how-to-save-instagram-reels", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/save-instagram-stories", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/who-viewed-instagram-story", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-facebook-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-youtube-videos-free", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-youtube-videos-iphone", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-youtube-videos-android", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/download-video-iphone", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-video-android", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-videos-from-websites", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          // Batch 3 — watermark, audio, stories, comparisons, Douyin
          { path: "/blog/remove-tiktok-watermark", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/what-is-tiktok-watermark", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/how-to-download-tiktok-audio", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/download-tiktok-story-anonymously", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-vs-instagram-reels", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/is-ssstik-safe", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/what-is-douyin", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/douyin-vs-tiktok", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          // Batch 4 — TikTok utility + Spanish/Portuguese blog
          { path: "/blog/view-tiktok-without-account", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/tiktok-bulk-download-guide", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/archive-tiktok-videos", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
          { path: "/blog/es/descargar-videos-tiktok", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/es/descargar-tiktok-sin-marca-agua", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/blog/es/descargar-videos-instagram", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/pt/baixar-video-tiktok", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog/best-tiktok-downloader-2026", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.9" },
          { path: "/blog/how-to-download-tiktok-videos-without-watermark-2026", lastmod: "2026-07-02", changefreq: "monthly", priority: "0.8" },
          { path: "/dmca", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/terms", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/contact", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.4" },
          { path: "/privacy", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/about", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/seo-tools", lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
        ];

        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { CANNIBAL_REDIRECT_SLUGS, isOffTopicFootball, OFF_TOPIC_CATEGORIES } = await import("@/lib/blog.functions");
          const { data } = await supabaseAdmin
            .from("blog_posts")
            .select("slug,category,published_at")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(500);
          for (const row of data ?? []) {
            if (CANNIBAL_REDIRECT_SLUGS.has(row.slug)) continue;
            if (isOffTopicFootball(row.category, row.slug)) continue;
            entries.push({ path: `/blog/${row.slug}`, lastmod: row.published_at?.slice(0, 10), changefreq: "monthly", priority: "0.7" });
          }

          const { data: catRows } = await supabaseAdmin
            .from("blog_posts")
            .select("category,published_at")
            .eq("status", "published")
            .not("category", "is", null);
          const catMap = new Map<string, string>();
          for (const row of catRows ?? []) {
            const name = (row as { category: string | null }).category;
            if (!name) continue;
            if (OFF_TOPIC_CATEGORIES.has(name)) continue;
            const slug = name
              .toLowerCase()
              .replace(/&/g, "and")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            if (!slug) continue;
            const lastmod = (row as { published_at: string | null }).published_at?.slice(0, 10) ?? STATIC_LASTMOD;
            const prev = catMap.get(slug);
            if (!prev || lastmod > prev) catMap.set(slug, lastmod);
          }
          for (const [slug, lastmod] of catMap) {
            if (EXCLUDED_CATEGORY_SLUGS.has(slug)) continue;
            entries.push({ path: `/blog/category/${slug}`, lastmod, changefreq: "weekly", priority: "0.6" });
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