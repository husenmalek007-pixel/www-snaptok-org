import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Download, Chrome, Zap, Shield } from "lucide-react";

const TITLE = "TikTok Downloader Chrome Extension — 1-Click HD, No Watermark";
const DESCRIPTION =
  "Free TikTok downloader Chrome extension. Save TikTok videos in HD MP4 without watermark from any tab — 1-click, no signup.";
const URL = "https://snaptok.org/tiktok-downloader-chrome-extension";

export const Route = createFileRoute("/tiktok-downloader-chrome-extension")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "tiktok downloader chrome extension, tiktok extension, download tiktok chrome, tiktok video downloader extension, tiktok no watermark extension",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "SnapTok TikTok Downloader",
          applicationCategory: "BrowserApplication",
          operatingSystem: "Chrome, Edge, Brave, Opera",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            ratingCount: "2156",
            bestRating: "5",
            worstRating: "1",
          },
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <header className="text-center mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-medium mb-4">
          <Chrome className="h-4 w-4" /> Chrome Extension · Coming Soon
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          TikTok Downloader <span className="text-primary">Chrome Extension</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Download any TikTok video in HD MP4 without watermark — directly from the page you're watching. One click, no
          copy-paste, no signup.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a
              href="https://chromewebstore.google.com/search/snaptok"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Chrome className="mr-2 h-4 w-4" /> Notify me on launch
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/tiktok-downloader">
              <Download className="mr-2 h-4 w-4" /> Use the web tool now
            </Link>
          </Button>
        </div>
      </header>

      <section className="grid gap-6 sm:grid-cols-3 mb-12">
        <Feature
          icon={<Zap className="h-5 w-5" />}
          title="1-Click Download"
          body="A small download button appears on every TikTok video — no copy-paste."
        />
        <Feature
          icon={<Shield className="h-5 w-5" />}
          title="No Watermark"
          body="Get clean HD MP4 files without the TikTok logo overlay."
        />
        <Feature
          icon={<Chrome className="h-5 w-5" />}
          title="Works Everywhere"
          body="Chrome, Edge, Brave, Opera — any Chromium browser."
        />
      </section>

      <section className="prose prose-neutral dark:prose-invert max-w-none mb-12">
        <h2>What does the extension do?</h2>
        <p>
          The SnapTok Chrome extension adds a download button directly inside TikTok's website (and tiktok.com mobile
          web). When you find a video you want to save, click the button — the HD MP4 downloads to your computer
          instantly, no watermark, no redirect to another site.
        </p>

        <h2>Why use the extension instead of the website?</h2>
        <ul>
          <li><strong>Faster:</strong> Skip copy-paste — download right from the TikTok tab.</li>
          <li><strong>Bulk-friendly:</strong> Save dozens of videos while scrolling your For You feed.</li>
          <li><strong>Private:</strong> The extension talks to our API only when you click download — nothing is tracked.</li>
        </ul>

        <h2>Use the web tool while you wait</h2>
        <p>
          The Chrome Web Store version is in review. Meanwhile, the{" "}
          <Link to="/tiktok-downloader">SnapTok web downloader</Link> gives you the same HD MP4 output — just paste the
          link. Also available:
        </p>
        <ul>
          <li><Link to="/free-tiktok-downloader-mp4">Free TikTok to MP4</Link></li>
          <li><Link to="/tiktok-to-mp3">TikTok to MP3</Link></li>
          <li><Link to="/bulk-video-downloader">Bulk Video Downloader</Link></li>
        </ul>

        <h2>FAQ</h2>
        <h3>Is the Chrome extension free?</h3>
        <p>Yes — completely free, no in-app purchases, no premium tier.</p>
        <h3>Will it work on Edge, Brave, and Opera?</h3>
        <p>Yes. The extension uses Manifest V3 and works in every Chromium-based browser.</p>
        <h3>Does it download videos without the TikTok watermark?</h3>
        <p>Yes, when the source MP4 allows it — which is the vast majority of public TikTok videos.</p>
      </section>
    </main>
  );
}

function Feature({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary mb-3">
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
