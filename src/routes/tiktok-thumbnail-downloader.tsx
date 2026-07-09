import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "TikTok Thumbnail Downloader — Save Video Cover Images HD";
const DESCRIPTION =
  "Download the thumbnail (cover image) of any TikTok video in HD. Free, no signup. Perfect for content creators and researchers.";
const URL = "https://www.snaptok.org/tiktok-thumbnail-downloader";

export const Route = createFileRoute("/tiktok-thumbnail-downloader")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok thumbnail downloader, tiktok video thumbnail downloader, tiktok cover image, save tiktok thumbnail hd",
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
              name: "What's a TikTok thumbnail?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The thumbnail is the still cover image shown for a TikTok video before it plays — usually the first frame or a creator-selected cover.",
              },
            },
            {
              "@type": "Question",
              name: "Why download a TikTok thumbnail?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Creators use thumbnails for reaction videos, podcast cover art, blog screenshots, competitor analysis, and reupload reference. Researchers archive them as evidence.",
              },
            },
            {
              "@type": "Question",
              name: "What resolution do thumbnails come in?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "TikTok stores cover images at the video's native vertical resolution — typically 720×1280 or higher. SnapTok returns the highest version available.",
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
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">TikTok Thumbnail Downloader</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Grab the <strong>cover image</strong> of any TikTok video in HD. Paste the video link —
          we'll return the full-resolution thumbnail as a JPG.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm placeholder="Paste TikTok video URL…" ctaLabel="Get Thumbnail" />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="HD Cover Image" body="Vertical 720×1280+ JPG — the same file TikTok serves the app." />
        <Feature title="One-Click Save" body="No screenshots, no cropping. Just the clean cover frame." />
        <Feature title="Free & Unlimited" body="No signup, no watermark, no daily cap." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok thumbnail</h2>
        <ol>
          <li>Open the TikTok video and tap <strong>Share → Copy link</strong>.</li>
          <li>Paste the link in the box above.</li>
          <li>Click <strong>Get Thumbnail</strong>, then save the cover JPG to your device.</li>
        </ol>

        <h2>Common uses for TikTok thumbnails</h2>
        <ul>
          <li><strong>Reaction creators</strong> — use the original cover as the chapter image in a YouTube reaction.</li>
          <li><strong>Podcasters</strong> — embed the thumbnail when discussing a viral clip.</li>
          <li><strong>Bloggers & journalists</strong> — illustrate articles about a TikTok trend.</li>
          <li><strong>Competitive research</strong> — analyse which cover styles drive views in your niche.</li>
        </ul>

        <h2>Thumbnail vs. screenshot</h2>
        <p>
          A phone screenshot adds the TikTok UI (username, like count, captions) and is usually
          lower quality. The native thumbnail is a clean image at full vertical resolution — much
          better for reuse.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/tiktok-downloader">TikTok Video Downloader (with cover)</Link></li>
          <li><Link to="/free-tiktok-downloader-mp4">Free TikTok Downloader MP4</Link></li>
          <li><Link to="/photo-downloader">TikTok Photo Downloader</Link></li>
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