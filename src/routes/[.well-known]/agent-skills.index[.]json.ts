import { createFileRoute } from "@tanstack/react-router";

const ORIGIN = "https://www.snaptok.org";

export const Route = createFileRoute("/.well-known/agent-skills/index.json")({
  server: {
    handlers: {
      GET: () => {
        const body = {
          $schema:
            "https://raw.githubusercontent.com/cloudflare/agent-skills-discovery-rfc/main/schema/index.schema.json",
          version: "0.2.0",
          skills: [
            {
              name: "snaptok-mcp",
              type: "mcp",
              description:
                "SnapTok MCP server: list supported social platforms and extract direct download links for video/audio/image.",
              url: `${ORIGIN}/mcp`,
            },
            {
              name: "snaptok-mcp-card",
              type: "mcp-server-card",
              description: "MCP Server Card describing SnapTok's MCP endpoint and capabilities.",
              url: `${ORIGIN}/.well-known/mcp/server-card.json`,
            },
          ],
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