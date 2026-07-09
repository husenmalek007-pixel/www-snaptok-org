import { createFileRoute } from "@tanstack/react-router";

// Public endpoint to trigger IndexNow submissions for snaptok.org.
// Auth: requires `x-indexnow-secret` header to match INDEXNOW_SECRET env var
// (since /api/public/* bypasses Lovable's published-site auth).
//
// Usage:
//   POST /api/public/indexnow            -> submit ALL known URLs (bulk)
//   POST /api/public/indexnow            -> with JSON { urls: ["https://www.snaptok.org/..."] }
//                                          submits just those URLs.
//
// Also accepts GET for a single URL (mirrors IndexNow's GET ping shape):
//   GET /api/public/indexnow?url=https://www.snaptok.org/blog/foo

export const Route = createFileRoute("/api/public/indexnow")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const secret = request.headers.get("x-indexnow-secret");
        if (!secret || secret !== process.env.INDEXNOW_SECRET) {
          return new Response("Unauthorized", { status: 401 });
        }
        const url = new URL(request.url).searchParams.get("url");
        if (!url) return new Response("Missing ?url", { status: 400 });
        const { submitToIndexNow } = await import("@/lib/indexnow.server");
        const result = await submitToIndexNow([url]);
        return Response.json(result, { status: result.ok ? 200 : 502 });
      },
      POST: async ({ request }) => {
        const secret = request.headers.get("x-indexnow-secret");
        if (!secret || secret !== process.env.INDEXNOW_SECRET) {
          return new Response("Unauthorized", { status: 401 });
        }
        const { submitToIndexNow, ALL_KNOWN_URLS } = await import(
          "@/lib/indexnow.server"
        );
        let urls: string[] = [];
        try {
          const body = (await request.json().catch(() => null)) as
            | { urls?: unknown; all?: unknown }
            | null;
          if (body && Array.isArray(body.urls)) {
            urls = body.urls.filter((u): u is string => typeof u === "string");
          }
        } catch {
          // ignore — fall back to all
        }

        // Default: submit every known URL + every published blog post.
        if (urls.length === 0) {
          urls = [...ALL_KNOWN_URLS];
          try {
            const { supabaseAdmin } = await import(
              "@/integrations/supabase/client.server"
            );
            const { data } = await supabaseAdmin
              .from("blog_posts")
              .select("slug")
              .eq("status", "published");
            for (const row of data ?? []) {
              const slug = (row as { slug: string }).slug;
              if (slug) urls.push(`https://www.snaptok.org/blog/${slug}`);
            }
          } catch (e) {
            console.error("[indexnow] failed to list blog posts", e);
          }
        }

        const result = await submitToIndexNow(urls);
        return Response.json(result, { status: result.ok ? 200 : 502 });
      },
    },
  },
});