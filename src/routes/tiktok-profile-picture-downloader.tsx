import { createFileRoute, Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";

const TITLE = "TikTok Profile Picture Downloader — Save HD PFP in Full Size";
const DESCRIPTION =
  "Free TikTok profile picture downloader. Save any TikTok user's profile photo (PFP / DP) in full HD resolution. Paste the @username — no login, no app.";
const URL = "https://www.snaptok.org/tiktok-profile-picture-downloader";

export const Route = createFileRoute("/tiktok-profile-picture-downloader")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok profile picture downloader, tiktok pfp downloader, tiktok dp downloader, tiktok profile pic downloader, tiktok profile photo download hd",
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
              name: "How do I download a TikTok profile picture in HD?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Copy the TikTok profile URL (https://www.tiktok.com/@username) and paste it into the box above. SnapTok fetches the user's full-resolution profile picture so you can save it as a JPG.",
              },
            },
            {
              "@type": "Question",
              name: "Will the user know I downloaded their PFP?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. TikTok does not notify users when someone views or downloads their profile picture. The download happens entirely on your device.",
              },
            },
            {
              "@type": "Question",
              name: "Can I download a TikTok DP without an account?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. SnapTok requires no login, no signup, and no app install. Any public TikTok profile picture can be saved in seconds.",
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
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          TikTok Profile Picture Downloader
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Save any TikTok <strong>profile picture (PFP / DP)</strong> in full HD resolution. Paste
          the profile URL or @username — no login required.
        </p>
      </header>

      <section className="mb-12">
        <DownloaderForm
          placeholder="Paste TikTok profile URL or @username…"
          ctaLabel="Download PFP"
        />
      </section>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature title="Full HD Quality" body="We grab the original-resolution avatar, not the thumbnail." />
        <Feature title="100% Anonymous" body="TikTok never notifies the user. No login, no trace." />
        <Feature title="Works on Any Device" body="iPhone, Android, Mac, Windows — straight from the browser." />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>How to download a TikTok profile picture in HD</h2>
        <ol>
          <li>Open the TikTok profile you want to save.</li>
          <li>Tap the three dots (•••) → <strong>Share profile</strong> → <strong>Copy link</strong>.</li>
          <li>Paste the link above and click <strong>Download PFP</strong>.</li>
          <li>Right-click (or long-press on mobile) the image and choose <strong>Save</strong>.</li>
        </ol>

        <h2>Why use a TikTok PFP downloader?</h2>
        <p>
          TikTok displays profile pictures as tiny thumbnails (around 100×100 px) inside the app.
          The full image stored on TikTok's servers is much larger — usually 720×720 or higher.
          SnapTok pulls the original file so you get a crisp, full-size profile photo instead of a
          blurry screenshot.
        </p>

        <h2>Is downloading a TikTok DP legal?</h2>
        <p>
          Downloading a public profile picture for personal use (saving a friend's photo, checking
          a clearer view of a creator's avatar) is generally fine. Don't republish someone else's
          PFP, impersonate them, or use it commercially without permission. See our{" "}
          <Link to="/dmca">DMCA policy</Link>.
        </p>

        <h2>Related tools</h2>
        <ul>
          <li><Link to="/tiktok-downloader">TikTok Video Downloader</Link></li>
          <li><Link to="/photo-downloader">TikTok Photo Downloader</Link></li>
          <li><Link to="/tiktok-story-downloader">TikTok Story Downloader</Link></li>
          <li><Link to="/tiktok-to-mp3">TikTok to MP3</Link></li>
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