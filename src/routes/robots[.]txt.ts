import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// Canonical host (always use apex over lovable preview / www to avoid duplicate
// sitemap submissions across hostnames).
const CANONICAL_ORIGIN = "https://snaptok.org";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = [
          "User-agent: *",
          "Allow: /",
          "",
          "# Allow Google ad crawlers (AdSense, Google Ads)",
          "User-agent: Mediapartners-Google",
          "Allow: /",
          "",
          "User-agent: AdsBot-Google",
          "Allow: /",
          "",
          "User-agent: AdsBot-Google-Mobile",
          "Allow: /",
          "",
          "User-agent: Googlebot",
          "Allow: /",
          "",
          "User-agent: Googlebot-Image",
          "Allow: /",
          "",
          `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
          "",
        ].join("\n");

        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
