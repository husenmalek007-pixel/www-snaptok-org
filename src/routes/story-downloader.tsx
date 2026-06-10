import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.story;

export const Route = createFileRoute("/story-downloader")({
  head: () => platformHead(platform),
  component: StoryPage,
});

function StoryPage() {
  return <PlatformPage platform={platform} />;
}
