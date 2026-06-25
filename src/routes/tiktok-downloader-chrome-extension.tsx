import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/tiktok-downloader-chrome-extension")({
  beforeLoad: () => {
    throw redirect({ to: "/tiktok-downloader", statusCode: 301 });
  },
});
