import { createFileRoute, redirect } from "@tanstack/react-router";
import * as React from "react";
import { assertSeoToolsAccess } from "@/lib/seo-outreach.functions";

// Admin-only internal tooling. The heavy UI lives in a lazily-imported chunk so
// anonymous visitors never download the admin bundle, and access is decided by
// a middleware-protected server function (not a client-side check).
const SeoToolsPanel = React.lazy(() => import("@/components/seo-tools/SeoToolsPanel"));

export const Route = createFileRoute("/seo-tools")({
  ssr: false,
  beforeLoad: async () => {
    try {
      await assertSeoToolsAccess();
    } catch {
      throw redirect({ to: "/" });
    }
  },
  component: SeoToolsPage,
  head: () => ({
    meta: [
      { title: "SEO Outreach & Backlink Generator — SnapTok Internal" },
      { name: "description", content: "Internal growth tooling for SnapTok backlink outreach." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function SeoToolsPage() {
  return (
    <React.Suspense
      fallback={
        <main className="container mx-auto max-w-4xl px-4 py-10">
          <p className="text-muted-foreground">Loading…</p>
        </main>
      }
    >
      <SeoToolsPanel />
    </React.Suspense>
  );
}
