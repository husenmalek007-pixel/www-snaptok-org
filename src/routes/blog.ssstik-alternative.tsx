import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/ssstik-alternative")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/ssstik-alternative-free-tiktok-downloader", statusCode: 301 });
  },
});
