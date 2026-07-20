import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — GSC shows impressions on /help. Route to FAQ.
export const Route = createFileRoute("/help")({
  beforeLoad: () => {
    throw redirect({ to: "/faq", statusCode: 301 });
  },
  component: () => null,
});