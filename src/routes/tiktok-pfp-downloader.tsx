import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "TikTok PFP Downloader — Save Profile Pictures in HD (Free)";
const DESCRIPTION =
  "Download any TikTok PFP in full HD. Free TikTok profile picture saver — no login, no app, works on iPhone, Android and desktop.";
const URL = "https://www.snaptok.org/tiktok-pfp-downloader";

export const Route = createFileRoute("/tiktok-pfp-downloader")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok pfp downloader, tiktok dp downloader, tiktok pic downloader, tiktok profile picture hd, save tiktok pfp",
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
              name: "What is a TikTok PFP?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "PFP stands for 'profile picture' — the avatar shown on a TikTok user's profile. Some users also call it a DP (display picture).",
              },
            },
            {
              "@type": "Question",
              name: "Can I download someone's TikTok PFP without them knowing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. TikTok does not send any notification when a profile picture is viewed or downloaded.",
              },
            },
            {
              "@type": "Question",
              name: "Is the SnapTok PFP downloader free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — 100% free, unlimited downloads, no signup, no app.",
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
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">TikTok PFP Downloader</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          The fastest way to save a TikTok <strong>PFP</strong> in full HD. Paste a profile link or
          @username — we'll grab the original-size avatar.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm placeholder="Paste TikTok profile link…" ctaLabel="Get PFP" />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="Original Resolution" body="Full-size avatar from TikTok's servers — not a blurry app thumbnail." />
        <Feature title="No Login Needed" body="Skip the TikTok app entirely. Works in any browser." />
        <Feature title="Free Forever" body="Unlimited downloads, no signup, no watermark." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok PFP</h2>
        <ol>
          <li>Open the TikTok profile on the app or website.</li>
          <li>Tap <strong>Share → Copy link</strong> on the profile page.</li>
          <li>Paste the link in the box above and click <strong>Get PFP</strong>.</li>
          <li>Save the full-resolution image to your device.</li>
        </ol>

        <h2>Why PFPs look blurry inside TikTok</h2>
        <p>
          TikTok serves avatars as small <code>100×100</code> thumbnails for speed. The original
          file is stored at much higher resolution but isn't directly downloadable from the app.
          Our PFP downloader requests the source URL so you get the sharpest version available.
        </p>

        <h2>PFP, DP, avatar — same thing?</h2>
        <p>
          Yes. <strong>PFP</strong> (profile picture), <strong>DP</strong> (display picture), and
          <em> avatar</em> all refer to the round image at the top of a TikTok profile. This tool
          works for all of them.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/tiktok-profile-picture-downloader">TikTok Profile Picture Downloader (full guide)</Link></li>
          <li><Link to="/tiktok-downloader">TikTok Video Downloader</Link></li>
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