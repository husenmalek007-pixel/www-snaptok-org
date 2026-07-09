import { createFileRoute } from "@tanstack/react-router";
import { setStaticEdgeCache } from "@/lib/edge-cache";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.instagram;

export const Route = createFileRoute("/instagram-downloader")({
  loader: () => { setStaticEdgeCache(); return null; },
  head: () => platformHead(platform),
  component: InstagramPage,
});

function InstagramPage() {
  return <PlatformPage platform={platform} />;
}
