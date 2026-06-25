import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.dailymotion;

export const Route = createFileRoute("/dailymotion-downloader")({
  head: () => platformHead(platform),
  component: DailymotionPage,
});

function DailymotionPage() {
  return <PlatformPage platform={platform} />;
}