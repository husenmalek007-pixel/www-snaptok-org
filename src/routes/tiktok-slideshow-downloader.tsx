import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "TikTok Slideshow Downloader — Save Photo Slides + Music";
const DESCRIPTION =
  "Free TikTok slideshow downloader. Save every image from a TikTok photo slideshow in HD, plus the background song. No watermark, no signup.";
const URL = "https://www.snaptok.org/tiktok-slideshow-downloader";

export const Route = createFileRoute("/tiktok-slideshow-downloader")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok slideshow downloader, tiktok slide downloader, tiktok photo slideshow download, tiktok carousel downloader, tiktok image slideshow saver",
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
              name: "What is a TikTok slideshow?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A TikTok slideshow (sometimes called a photo carousel or 'Photo Mode') is a post made of multiple still images that auto-advance with background music — instead of a single video.",
              },
            },
            {
              "@type": "Question",
              name: "Does this downloader save every image in the slideshow?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. SnapTok extracts every slide as a separate full-resolution JPG, plus the original audio track as MP3.",
              },
            },
            {
              "@type": "Question",
              name: "Are the images watermark-free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — TikTok slideshow images are typically delivered without an overlay, so you get clean JPGs ready to reuse.",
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
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">TikTok Slideshow Downloader</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Save every image from a TikTok <strong>photo slideshow</strong> in HD — plus the
          background song as MP3. No watermark, no signup.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm placeholder="Paste TikTok slideshow link…" ctaLabel="Download Slides" />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="Every Slide, Full HD" body="Each image is saved as a separate high-resolution JPG." />
        <Feature title="Audio Included" body="Background music is extracted to MP3 in one click." />
        <Feature title="No Watermark" body="Clean image files — perfect for reposting, mood boards, prints." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok slideshow</h2>
        <ol>
          <li>Open the slideshow post in the TikTok app or web.</li>
          <li>Tap <strong>Share → Copy link</strong>.</li>
          <li>Paste the link in the box above and click <strong>Download Slides</strong>.</li>
          <li>You'll get download buttons for each image and one for the audio track.</li>
        </ol>

        <h2>Why people download TikTok slideshows</h2>
        <ul>
          <li><strong>Mood boards & references</strong> — fashion, interiors, recipes.</li>
          <li><strong>Reposting to Instagram or Pinterest</strong> with clean source images.</li>
          <li><strong>Saving educational carousels</strong> for offline reading.</li>
          <li><strong>Archiving favourite creators</strong> in case posts get deleted.</li>
        </ul>

        <h2>Slideshow vs. video posts</h2>
        <p>
          TikTok slideshows (Photo Mode) became huge in 2023–2026 because they're easier to make
          and often get more reach than short videos. They require a different download flow than
          regular MP4s — that's why a dedicated slideshow downloader matters.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/photo-downloader">TikTok Photo Downloader</Link></li>
          <li><Link to="/tiktok-to-mp3">TikTok to MP3 (audio only)</Link></li>
          <li><Link to="/tiktok-downloader">TikTok Video Downloader</Link></li>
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