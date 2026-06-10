import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.twitter;

export const Route = createFileRoute("/twitter-video-downloader")({
  head: () => platformHead(platform),
  component: TwitterPage,
});

function TwitterPage() {
  return <PlatformPage platform={platform} />;
}
