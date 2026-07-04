import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ThirdPartyScripts } from "@/components/site/ThirdPartyScripts";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: (ctx: { match?: { pathname?: string } }) => {
    const raw = ctx?.match?.pathname || "/";
    // strip locale prefix to get the canonical path
    const stripped = raw.replace(/^\/(es|pt|id|vn|th|de)(?=\/|$)/, "") || "/";
    const path = stripped === "/" ? "" : stripped.replace(/\/$/, "");
    const BASE = "https://snaptok.org";
    return ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "SnapTok" },
      { name: "google-site-verification", content: "pY8GJK8EXCiGncIuL2txtJcX9ZY9Mu42wT56rOuZUec" },
      { name: "google-site-verification", content: "jrUEXFvOoZmhPLfCQwkOCgTTaFtU3Nj-l79ALr7tVLs" },
      { property: "og:site_name", content: "SnapTok" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@SnapTok" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c12849aa-4d8c-42d3-abdb-a3f78025143d" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/c12849aa-4d8c-42d3-abdb-a3f78025143d" },
    ],
    links: [
      // Full CSS is loaded synchronously via <link rel="stylesheet"> in RootShell
      // to prevent FOUC (flash of unstyled links) on initial paint.
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/favicon.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "SnapTok Blog",
        href: "https://snaptok.org/feed.xml",
      },
      // hreflang — locale landing pages. Per-page hreflang lives on each
      // localized route's head() when a translation exists.
      { rel: "alternate", hrefLang: "en", href: `${BASE}${path || "/"}` },
      { rel: "alternate", hrefLang: "es", href: `${BASE}/es${path}` },
      { rel: "alternate", hrefLang: "pt-br", href: `${BASE}/pt${path}` },
      { rel: "alternate", hrefLang: "id", href: `${BASE}/id${path}` },
      { rel: "alternate", hrefLang: "vi", href: `${BASE}/vn${path}` },
      { rel: "alternate", hrefLang: "th", href: `${BASE}/th${path}` },
      { rel: "alternate", hrefLang: "de", href: `${BASE}/de${path}` },
      { rel: "alternate", hrefLang: "x-default", href: `${BASE}${path || "/"}` },
    ],
    scripts: [],
    });
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const localeMatch = pathname.match(/^\/(es|pt|id|vn|th|de)(?=\/|$)/);
  const localeMap: Record<string, string> = {
    es: "es",
    pt: "pt-BR",
    id: "id",
    vn: "vi",
    th: "th",
    de: "de",
  };
  const htmlLang = localeMatch ? localeMap[localeMatch[1]] : "en";
  const criticalCss = `
    *,::before,::after{box-sizing:border-box;border-width:0;border-style:solid}
    @font-face{font-family:"fallback-sans";src:local("Arial");size-adjust:107%;ascent-override:90%;descent-override:22%;line-gap-override:0%}
    :root{--foreground:#0b1220}
    html{-webkit-text-size-adjust:100%;font-family:"fallback-sans",ui-sans-serif,system-ui,sans-serif;line-height:1.5}
    body{margin:0;background:#fff;color:#0b1220;font-family:inherit;line-height:inherit}
    a{color:inherit;text-decoration:none}
    .min-h-screen{min-height:100vh}.flex{display:flex}.flex-col{flex-direction:column}.flex-1{flex:1 1 0%}
    header.sticky{position:sticky;top:0;z-index:40;border-bottom:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.8);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
    .mx-auto{margin-left:auto;margin-right:auto}.max-w-6xl{max-width:72rem}
    .h-16{height:4rem}.px-4{padding-left:1rem;padding-right:1rem}
    .items-center{align-items:center}.justify-between{justify-content:space-between}
    h1{font-size:2.25rem;line-height:2.5rem;font-weight:700;margin:0}
    .text-center{text-align:center}
    button,.btn-primary{cursor:pointer;border-radius:.375rem;font-weight:500;font-size:.875rem}
    .bg-primary{background:#0b1220;color:#fff;padding:.5rem 1rem}
    img{display:block;max-width:100%;height:auto}
  `;
  return (
    <html lang={htmlLang}>
      <head>
        <HeadContent />
        {/* Warm connections to third-party origins used above-the-fold on mobile. */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
        {/* Non-blocking CSS: preload, then a tiny inline script promotes it
            to a real stylesheet. A JSX `onLoad="..."` string is stripped by
            React during SSR, so we must inject the swap script ourselves. */}
        <link rel="preload" as="style" href={appCss} />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(){var h=${JSON.stringify(appCss)},l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l)}();`,
          }}
        />
        <noscript>
          <link rel="stylesheet" href={appCss} />
        </noscript>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W8HVQ7RF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="google-anno-skip flex-1" data-google-anno-skip>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <SiteFooter />
        <ThirdPartyScripts />
      </div>
    </QueryClientProvider>
  );
}
