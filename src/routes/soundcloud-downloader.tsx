import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.soundcloud;

export const Route = createFileRoute("/soundcloud-downloader")({
  head: () => platformHead(platform),
  component: SoundcloudPage,
});

function SoundcloudPage() {
  return <PlatformPage platform={platform} />;
}