import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/download-youtube-videos-android")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/download-youtube-videos-free", statusCode: 301 });
  },
});
