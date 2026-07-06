import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/snaptok-vs-ssstik")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/ssstik-alternative-free-tiktok-downloader", statusCode: 301 });
  },
});
