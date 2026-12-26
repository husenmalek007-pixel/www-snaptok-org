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

Up to 20 links per 10 minutes. For higher volume, contact support via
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