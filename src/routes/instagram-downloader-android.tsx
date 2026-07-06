import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/instagram-downloader-android")({
  beforeLoad: () => {
    throw redirect({ to: "/instagram-downloader", statusCode: 301 });
  },
});
