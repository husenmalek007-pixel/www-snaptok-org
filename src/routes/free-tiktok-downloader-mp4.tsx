import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/free-tiktok-downloader-mp4")({
  beforeLoad: () => {
    throw redirect({ to: "/tiktok-downloader", statusCode: 301 });
  },
});
