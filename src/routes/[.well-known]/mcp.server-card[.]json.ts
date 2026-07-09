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
*** Add File: src/routes/[.well-known]/agent-skills.index[.]json.ts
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
*** Add File: src/routes/auth[.]md.ts
import { createFileRoute } from "@tanstack/react-router";

const ORIGIN = "https://www.snaptok.org";

export const Route = createFileRoute("/auth.md")({
  server: {
    handlers: {
      GET: () => {
        const body = `# SnapTok — Agent Authentication

SnapTok's public MCP server does not require authentication. Any AI agent
can connect and call the tools listed in the server card.

## Endpoints

- MCP endpoint: ${ORIGIN}/mcp
- MCP Server Card: ${ORIGIN}/.well-known/mcp/server-card.json
- OAuth Protected Resource metadata: ${ORIGIN}/.well-known/oauth-protected-resource
- API catalog: ${ORIGIN}/.well-known/api-catalog
- Agent skills index: ${ORIGIN}/.well-known/agent-skills/index.json

## Registration

No registration required. Add the MCP endpoint above directly to your agent
or assistant (ChatGPT, Claude, Cursor, etc.).

## Rate limits

Fair-use rate limits apply. For higher volume, contact support via
${ORIGIN}/contact.
`;
        return new Response(body, {
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});