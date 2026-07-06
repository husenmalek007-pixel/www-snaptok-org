import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/tiktok-video-downloader-hd")({
  beforeLoad: () => {
    throw redirect({ to: "/tiktok-downloader", statusCode: 301 });
  },
});
