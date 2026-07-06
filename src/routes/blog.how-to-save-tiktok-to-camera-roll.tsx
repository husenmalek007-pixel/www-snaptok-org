import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/how-to-save-tiktok-to-camera-roll")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/how-to-save-tiktok-videos", statusCode: 301 });
  },
});
