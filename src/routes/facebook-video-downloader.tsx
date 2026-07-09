import { createFileRoute } from "@tanstack/react-router";
import { setStaticEdgeCache } from "@/lib/edge-cache";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.facebook;

export const Route = createFileRoute("/facebook-video-downloader")({
  loader: () => { setStaticEdgeCache(); return null; },
  head: () => platformHead(platform),
  component: FacebookPage,
});

function FacebookPage() {
  return <PlatformPage platform={platform} />;
}
