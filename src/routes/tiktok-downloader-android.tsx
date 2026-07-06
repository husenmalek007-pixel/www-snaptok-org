import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/tiktok-downloader-android")({
  beforeLoad: () => {
    throw redirect({ to: "/tiktok-downloader", statusCode: 301 });
  },
});
