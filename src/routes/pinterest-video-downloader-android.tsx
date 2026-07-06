import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pinterest-video-downloader-android")({
  beforeLoad: () => {
    throw redirect({ to: "/pinterest-downloader", statusCode: 301 });
  },
});
