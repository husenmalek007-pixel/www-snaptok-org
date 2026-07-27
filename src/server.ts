import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function applyPageCacheHeaders(_request: Request, response: Response) {
  // HTML responses reference hashed JS/CSS chunks that change on every deploy.
  // Caching the HTML at the edge causes the first post-deploy hit to load
  // stale HTML pointing at chunk names that no longer exist, producing an
  // unstyled/broken page until a manual refresh. Keep HTML uncached; static
  // assets under /assets/* are already immutable-hashed and cached separately.
  return response;
}

// Baseline security headers applied to every response. Addresses Lighthouse
// findings: HSTS, COOP, XFO/frame-ancestors, and an enforcing CSP.
function applySecurityHeaders(response: Response) {
  const headers = new Headers(response.headers);

  if (!headers.has("Strict-Transport-Security")) {
    headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  if (!headers.has("Cross-Origin-Opener-Policy")) {
    headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  }
  if (!headers.has("X-Frame-Options")) {
    headers.set("X-Frame-Options", "SAMEORIGIN");
  }
  if (!headers.has("X-Content-Type-Options")) {
    headers.set("X-Content-Type-Options", "nosniff");
  }
  if (!headers.has("Referrer-Policy")) {
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  }
  if (!headers.has("Content-Security-Policy")) {
    // Enforcing CSP with explicitly enumerated third-party origins.
    // No `https:` wildcard on script/connect/frame, and no 'unsafe-eval'.
    const GOOGLE_SCRIPTS = [
      "https://www.googletagmanager.com",
      "https://www.google-analytics.com",
      "https://pagead2.googlesyndication.com",
      "https://tpc.googlesyndication.com",
      "https://partner.googleadservices.com",
      "https://googleads.g.doubleclick.net",
      "https://adservice.google.com",
      "https://fundingchoicesmessages.google.com",
      "https://ep2.adtrafficquality.google",
    ].join(" ");
    const CONNECT = [
      "https://*.supabase.co",
      "wss://*.supabase.co",
      "https://www.google-analytics.com",
      "https://region1.google-analytics.com",
      "https://analytics.google.com",
      "https://stats.g.doubleclick.net",
      "https://www.googletagmanager.com",
      "https://pagead2.googlesyndication.com",
      "https://googleads.g.doubleclick.net",
      "https://ep1.adtrafficquality.google",
      "https://ep2.adtrafficquality.google",
      "https://csi.gstatic.com",
    ].join(" ");
    const FRAMES = [
      "https://googleads.g.doubleclick.net",
      "https://tpc.googlesyndication.com",
      "https://www.googletagmanager.com",
      "https://ep2.adtrafficquality.google",
      "https://www.google.com",
    ].join(" ");
    headers.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-ancestors 'self'",
        "form-action 'self'",
        "img-src 'self' data: blob: https:",
        "font-src 'self' data: https:",
        "style-src 'self' 'unsafe-inline' https:",
        `script-src 'self' 'unsafe-inline' ${GOOGLE_SCRIPTS}`,
        `script-src-elem 'self' 'unsafe-inline' ${GOOGLE_SCRIPTS}`,
        `connect-src 'self' ${CONNECT}`,
        `frame-src 'self' ${FRAMES}`,
        "media-src 'self' blob: https:",
        "worker-src 'self' blob:",
        "upgrade-insecure-requests",
      ].join("; "),
    );
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      const cached = applyPageCacheHeaders(request, normalized);
      return applySecurityHeaders(cached);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
