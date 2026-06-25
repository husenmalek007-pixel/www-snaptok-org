import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.reddit;

export const Route = createFileRoute("/reddit-video-downloader")({
  head: () => platformHead(platform),
  component: RedditPage,
});

function RedditPage() {
  return <PlatformPage platform={platform} />;
}