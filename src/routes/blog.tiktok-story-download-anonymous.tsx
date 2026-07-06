import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/tiktok-story-download-anonymous")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/tiktok-story-downloader-guide", statusCode: 301 });
  },
});
