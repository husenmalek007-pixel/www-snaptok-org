import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.spotify;

export const Route = createFileRoute("/spotify-downloader")({
  head: () => platformHead(platform),
  component: SpotifyPage,
});

function SpotifyPage() {
  return <PlatformPage platform={platform} />;
}