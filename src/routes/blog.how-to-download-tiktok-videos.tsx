import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/how-to-download-tiktok-videos")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/how-to-save-tiktok-videos", statusCode: 301 });
  },
});
