import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/how-to-download-tiktok-audio")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/tiktok-to-mp3-converter-free-2026", statusCode: 301 });
  },
});
