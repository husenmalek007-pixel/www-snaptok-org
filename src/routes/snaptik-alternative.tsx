import { createFileRoute, redirect } from "@tanstack/react-router";

// Consolidated into the longer, better-linked blog version to stop cannibalization.
export const Route = createFileRoute("/snaptik-alternative")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/snaptik-alternative", statusCode: 301 });
  },
});
