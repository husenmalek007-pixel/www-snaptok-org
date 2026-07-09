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
    });
  });
