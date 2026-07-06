import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/remove-tiktok-watermark")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/how-to-download-tiktok-videos-without-watermark-2026", statusCode: 301 });
  },
});
