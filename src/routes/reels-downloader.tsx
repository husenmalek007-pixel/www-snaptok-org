import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.reels;

export const Route = createFileRoute("/reels-downloader")({
  head: () => platformHead(platform),
  component: ReelsPage,
});

function ReelsPage() {
  return <PlatformPage platform={platform} />;
}
