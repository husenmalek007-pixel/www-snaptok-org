import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.linkedin;

export const Route = createFileRoute("/linkedin-video-downloader")({
  head: () => platformHead(platform),
  component: LinkedinPage,
});

function LinkedinPage() {
  return <PlatformPage platform={platform} />;
}