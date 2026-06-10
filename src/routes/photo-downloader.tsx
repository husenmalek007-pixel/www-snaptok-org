import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.photo;

export const Route = createFileRoute("/photo-downloader")({
  head: () => platformHead(platform),
  component: PhotoPage,
});

function PhotoPage() {
  return <PlatformPage platform={platform} />;
}
