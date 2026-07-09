import { createFileRoute } from "@tanstack/react-router";

const ORIGIN = "https://www.snaptok.org";

export const Route = createFileRoute("/.well-known/api-catalog")({
  server: {
    handlers: {
      GET: () => {
        const body = {
          linkset: [
            {
              anchor: `${ORIGIN}/mcp`,
              "service-doc": [
                { href: `${ORIGIN}/auth.md`, type: "text/markdown" },
              ],
              "service-desc": [
                {
                  href: `${ORIGIN}/.well-known/mcp/server-card.json`,
                  type: "application/json",
                },
              ],
              "service-meta": [
                {
                  href: `${ORIGIN}/.well-known/oauth-protected-resource`,
                  type: "application/json",
                },
              ],
            },
          ],
        };
        return new Response(JSON.stringify(body, null, 2), {
          headers: {
            "Content-Type": "application/linkset+json; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});