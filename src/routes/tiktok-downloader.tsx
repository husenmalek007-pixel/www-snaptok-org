import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.tiktok;

export const Route = createFileRoute("/tiktok-downloader")({
  head: () => platformHead(platform),
  component: TiktokPage,
});

function TiktokPage() {
  return <PlatformPage platform={platform} />;
}
