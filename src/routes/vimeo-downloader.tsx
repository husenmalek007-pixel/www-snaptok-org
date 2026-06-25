import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.vimeo;

export const Route = createFileRoute("/vimeo-downloader")({
  head: () => platformHead(platform),
  component: VimeoPage,
});

function VimeoPage() {
  return <PlatformPage platform={platform} />;
}