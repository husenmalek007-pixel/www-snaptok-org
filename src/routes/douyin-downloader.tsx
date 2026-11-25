import { createFileRoute } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const PAGE_URL = "https://www.snaptok.org/douyin-downloader";
const PAGE_TITLE = "Douyin Video Downloader — Save Public Videos | SnapTok";
const PAGE_DESCRIPTION =
  "Paste a public Douyin video link to check for downloadable media. Works with douyin.com and v.douyin.com links when the source is accessible.";

export const Route = createFileRoute("/douyin-downloader")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: DouyinDownloaderPage,
});

function DouyinDownloaderPage() {
  return (
    <main>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
          <p className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Public Douyin video links
          </p>
          <h1 className="mt-5 text-4xl font-bold md:text-5xl">Douyin Video Downloader</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Paste a public Douyin video link to check whether downloadable media is available.
            Links from douyin.com and v.douyin.com are accepted; access can depend on the source.
          </p>
          <div className="mt-8">
            <DownloaderForm placeholder="Paste a Douyin link (douyin.com or v.douyin.com)" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-muted-foreground">
            Only download and reuse videos when you have permission from the creator.
          </p>
        </div>
      </section>
    </main>
  );
}