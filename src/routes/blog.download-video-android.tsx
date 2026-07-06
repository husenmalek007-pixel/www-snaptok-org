import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/download-video-android")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/download-videos-from-websites", statusCode: 301 });
  },
});
