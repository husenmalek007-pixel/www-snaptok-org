import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/download-tiktok-story-anonymously")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/tiktok-story-downloader-guide", statusCode: 301 });
  },
});
