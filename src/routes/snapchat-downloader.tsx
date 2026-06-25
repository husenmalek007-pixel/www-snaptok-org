import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.snapchat;

export const Route = createFileRoute("/snapchat-downloader")({
  head: () => platformHead(platform),
  component: SnapchatPage,
});

function SnapchatPage() {
  return <PlatformPage platform={platform} />;
}