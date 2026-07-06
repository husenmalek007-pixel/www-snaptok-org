import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/why-cant-save-tiktoks")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/how-to-save-tiktok-videos", statusCode: 301 });
  },
});
