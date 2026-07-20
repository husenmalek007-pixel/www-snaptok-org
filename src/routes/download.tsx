import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — external backlinks / GSC impressions still hit /download.
// 301 to the canonical TikTok downloader page to preserve link equity.
export const Route = createFileRoute("/download")({
  beforeLoad: () => {
    throw redirect({ to: "/tiktok-downloader", statusCode: 301 });
  },
  component: () => null,
});