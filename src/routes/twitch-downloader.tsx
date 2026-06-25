import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.twitch;

export const Route = createFileRoute("/twitch-downloader")({
  head: () => platformHead(platform),
  component: TwitchPage,
});

function TwitchPage() {
  return <PlatformPage platform={platform} />;
}