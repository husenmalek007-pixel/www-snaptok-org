import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// Canonical host: use www (the apex 302-redirects to www at the CDN edge).
// Pointing directly at the 200-serving hostname avoids GSC "Unknown error"
// when it tries to fetch the sitemap through a redirect.
const CANONICAL_ORIGIN = "https://www.snaptok.org";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = [
          "User-agent: *",
          "Allow: /",
          "",
          "# Content Signals (contentsignals.org) — AI usage preferences",
          "Content-Signal: search=yes, ai-input=yes, ai-train=no",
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
          "User-agent: bingbot",
          "Allow: /",
          "",
          "# AI training crawlers — blocked per Content-Signal ai-train=no",
          "User-agent: Meta-ExternalAgent",
          "Disallow: /",
          "",
          "User-agent: GPTBot",
          "Disallow: /",
          "",
          "User-agent: ClaudeBot",
          "Disallow: /",
          "",
          "User-agent: CCBot",
          "Disallow: /",
          "",
          "User-agent: Google-Extended",
          "Disallow: /",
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
