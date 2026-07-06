import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/copy-tiktok-video-link")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/tiktok-caption-copy-guide", statusCode: 301 });
  },
});
