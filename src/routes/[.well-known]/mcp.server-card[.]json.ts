import { createFileRoute } from "@tanstack/react-router";

const ORIGIN = "https://www.snaptok.org";

export const Route = createFileRoute("/.well-known/mcp/server-card.json")({
  server: {
    handlers: {
      GET: () => {
        const body = {
          $schema:
            "https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/schema/server-card.schema.json",
          serverInfo: { name: "snaptok-mcp", version: "0.1.0", title: "SnapTok" },
          transport: { type: "http", endpoint: `${ORIGIN}/mcp` },
          capabilities: { tools: { listChanged: false } },
          documentation: `${ORIGIN}/auth.md`,
          instructions:
            "SnapTok tools. Use list_platforms to see supported platforms, then call extract_media with a public post URL to get direct download links.",
        };
        return new Response(JSON.stringify(body, null, 2), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});