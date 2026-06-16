import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "Free TikTok Downloader MP4 — No Watermark, HD, Online";
const DESCRIPTION =
  "Free TikTok downloader to save TikTok videos as MP4 in HD without watermark. No app, no signup, unlimited downloads. Works on mobile and desktop.";
const URL = "https://snaptok.org/free-tiktok-downloader-mp4";

export const Route = createFileRoute("/free-tiktok-downloader-mp4")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "free tiktok downloader mp4, tiktok to mp4, tiktok downloader no watermark, download tiktok hd, tiktok mp4 download online",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is the TikTok MP4 downloader really free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. SnapTok is 100% free with unlimited downloads. No signup, no app install, no hidden fees.",
              },
            },
            {
              "@type": "Question",
              name: "Can I download TikTok videos in MP4 HD without the watermark?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — when the source allows it, we return the HD MP4 file without the TikTok watermark.",
              },
            },
            {
              "@type": "Question",
              name: "Does it work on iPhone and Android?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Paste the TikTok link in any mobile browser and tap Download — the MP4 saves to your gallery.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Free TikTok Downloader MP4</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Save any TikTok video as an <strong>HD MP4 file</strong> — no watermark, no signup, unlimited downloads. Just
          paste the link below.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm placeholder="Paste TikTok video link here…" ctaLabel="Download MP4" />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="HD MP4 Output" body="Best available quality — usually 1080p MP4 ready to play anywhere." />
        <Feature title="No Watermark" body="Clean video without the TikTok logo when the source permits." />
        <Feature title="100% Free" body="No app, no account, no download limit. Works on every device." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok video as MP4 (free)</h2>
        <ol>
          <li>Open the TikTok app or website and tap <strong>Share → Copy link</strong>.</li>
          <li>Paste the link in the box above on this page.</li>
          <li>Click <strong>Download MP4</strong> and choose HD (no watermark) when available.</li>
        </ol>

        <h2>Why this free TikTok to MP4 tool?</h2>
        <p>
          Most "free" TikTok downloaders shove ads, force app installs, or cap downloads. SnapTok stays free because we
          keep the tool minimal — no accounts, no upload limits, no server-side caching of your videos. The MP4 is
          fetched directly from TikTok's CDN and streamed straight to your device.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/tiktok-downloader">TikTok Downloader (all formats)</Link></li>
          <li><Link to="/tiktok-to-mp3">TikTok to MP3</Link></li>
          <li><Link to="/tiktok-story-downloader">TikTok Story Downloader</Link></li>
          <li><Link to="/bulk-video-downloader">Bulk Video Downloader</Link></li>
        </ul>
      </section>
    </main>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
