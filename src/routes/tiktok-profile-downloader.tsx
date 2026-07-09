import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "TikTok Profile Downloader — Save All Videos by Username";
const DESCRIPTION =
  "Download an entire TikTok profile in bulk: all videos, photos and the profile picture. Paste a @username — no login, no app, free.";
const URL = "https://www.snaptok.org/tiktok-profile-downloader";

export const Route = createFileRoute("/tiktok-profile-downloader")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok profile downloader, tiktok username downloader, tiktok account downloader, tiktok bulk video downloader, download all tiktok videos from user",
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
              name: "Can I download all videos from a TikTok profile?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Paste the profile URL or @username and SnapTok will list every public video, photo slideshow and the profile picture so you can download them in bulk.",
              },
            },
            {
              "@type": "Question",
              name: "Does it work with private TikTok accounts?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Only public profiles are supported. Private accounts require permission from the owner — that's a TikTok policy, not a tool limitation.",
              },
            },
            {
              "@type": "Question",
              name: "Will the creator know I downloaded their videos?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. TikTok does not notify creators when their public videos are saved through external downloaders.",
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
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">TikTok Profile Downloader</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Bulk-download an entire TikTok profile by <strong>@username</strong> — every video,
          photo slideshow, and the profile picture. No login, no app.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm
          placeholder="Paste profile URL or @username…"
          ctaLabel="Load Profile"
        />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="Bulk by Username" body="One link, every public post — videos, photos, audio, avatar." />
        <Feature title="HD, No Watermark" body="Videos return as clean MP4s wherever the source allows it." />
        <Feature title="Browser-Only" body="Nothing to install. Runs on iPhone, Android, Mac, Windows." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok profile</h2>
        <ol>
          <li>Open the TikTok profile in any browser.</li>
          <li>Copy either the URL (<code>https://www.tiktok.com/@username</code>) or just the @username.</li>
          <li>Paste it above and click <strong>Load Profile</strong>.</li>
          <li>Use the per-video download buttons, or our <Link to="/bulk-video-downloader">bulk video downloader</Link> for batched MP4s.</li>
        </ol>

        <h2>What you can download from a TikTok profile</h2>
        <ul>
          <li><strong>All public videos</strong> in HD MP4, with or without watermark.</li>
          <li><strong>Photo slideshows</strong> as individual HD JPGs plus background MP3.</li>
          <li>The <Link to="/tiktok-profile-picture-downloader">profile picture</Link> in original resolution.</li>
          <li>Each video's <Link to="/tiktok-thumbnail-downloader">thumbnail / cover image</Link>.</li>
          <li>Audio tracks via <Link to="/tiktok-to-mp3">TikTok to MP3</Link>.</li>
        </ul>

        <h2>Legal & ethical notes</h2>
        <p>
          Bulk downloads are fine for personal archives, offline viewing, or backing up your own
          account. Don't reupload another creator's catalogue without permission, monetize it, or
          use it to spam-repost. Respect each creator's rights — see our{" "}
          <Link to="/dmca">DMCA policy</Link> for takedown requests.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/bulk-video-downloader">Bulk Video Downloader</Link></li>
          <li><Link to="/tiktok-downloader">TikTok Video Downloader</Link></li>
          <li><Link to="/tiktok-story-downloader">TikTok Story Downloader</Link></li>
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