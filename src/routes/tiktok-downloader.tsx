import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";
import { setStaticEdgeCache } from "@/lib/edge-cache";

const platform = PLATFORMS_BY_SLUG.tiktok;

export const Route = createFileRoute("/tiktok-downloader")({
  loader: () => {
    setStaticEdgeCache();
    return null;
  },
  head: () => platformHead(platform),
  component: TiktokPage,
});

function TiktokPage() {
  return <PlatformPage platform={platform} />;
}
