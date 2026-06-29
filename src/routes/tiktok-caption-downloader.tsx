import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG["tiktok-caption"];

export const Route = createFileRoute("/tiktok-caption-downloader")({
  head: () => platformHead(platform),
  component: TiktokCaptionPage,
});

function TiktokCaptionPage() {
  return <PlatformPage platform={platform} />;
}