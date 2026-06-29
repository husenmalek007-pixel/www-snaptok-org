import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG["tiktok-mp4"];

export const Route = createFileRoute("/tiktok-to-mp4")({
  head: () => platformHead(platform),
  component: TiktokMp4Page,
});

function TiktokMp4Page() {
  return <PlatformPage platform={platform} />;
}