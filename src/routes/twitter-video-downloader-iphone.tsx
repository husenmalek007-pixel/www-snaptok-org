import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/twitter-video-downloader-iphone")({
  beforeLoad: () => {
    throw redirect({ to: "/twitter-video-downloader", statusCode: 301 });
  },
});
