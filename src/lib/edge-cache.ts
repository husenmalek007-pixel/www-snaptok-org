import { createIsomorphicFn } from "@tanstack/react-start";

/**
 * Sets an aggressive edge cache for fully-static SSR pages.
 * s-maxage=1d, SWR=7d → first hit per POP renders SSR (~3s TTFB),
 * every subsequent hit for a week is served from Cloudflare's cache (~50ms TTFB).
 */
export const setStaticEdgeCache = createIsomorphicFn()
  .client(() => {})
  .server(() => {
    return import("@tanstack/react-start/server").then(({ setResponseHeader }) => {
      setResponseHeader(
        "cache-control",
        "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
      );
      // RFC 8288 Link headers — advertise agent-discovery resources so
      // AI crawlers can find the API catalog, MCP server card, skills
      // index, and OAuth metadata without parsing HTML.
      setResponseHeader(
        "link",
        [
          '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
          '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
          '</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"',
          '</.well-known/oauth-protected-resource>; rel="oauth-protected-resource"; type="application/json"',
          '</auth.md>; rel="auth-md"; type="text/markdown"',
          '</mcp>; rel="mcp"',
        ].join(", "),
      );
    });
  });
