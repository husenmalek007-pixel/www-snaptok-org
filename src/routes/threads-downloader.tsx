import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/PlatformPage";
import { PLATFORMS_BY_SLUG } from "@/lib/platforms";
import { platformHead } from "@/lib/platform-head";

const platform = PLATFORMS_BY_SLUG.threads;

export const Route = createFileRoute("/threads-downloader")({
  head: () => platformHead(platform),
  component: ThreadsPage,
});

function ThreadsPage() {
  return <PlatformPage platform={platform} />;
}