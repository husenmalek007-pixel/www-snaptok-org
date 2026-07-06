import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/facebook-video-downloader-android")({
  beforeLoad: () => {
    throw redirect({ to: "/facebook-video-downloader", statusCode: 301 });
  },
});
