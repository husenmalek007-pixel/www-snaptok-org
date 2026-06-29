import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG["tiktok-hd"];

export const Route = createFileRoute("/tiktok-video-downloader-hd")({
  head: () => platformHead(platform),
  component: TiktokHdPage,
});

function TiktokHdPage() {
  return <PlatformPage platform={platform} />;
}