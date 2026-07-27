import { createFileRoute, redirect } from "@tanstack/react-router";

// Consolidated into the longer blog version to stop cannibalization.
export const Route = createFileRoute("/ssstik-alternative")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/ssstik-alternative-free-tiktok-downloader", statusCode: 301 });
  },
});
