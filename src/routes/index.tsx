import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";
import { PLATFORMS } from "@/lib/platforms";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TikTok Downloader Without Watermark — Free HD Video Download | SnapTok" },
      {
        name: "description",
        content:
          "Free TikTok downloader without watermark. Save TikTok, Instagram Reels, Facebook, X (Twitter) & Pinterest videos in HD MP4 — no app, no signup, no login.",
      },
      {
        name: "keywords",
        content:
          "tiktok downloader, tiktok video download, download tiktok without watermark, snaptik alternative, ssstik alternative, instagram reels download, instagram video download, facebook video download, twitter video download, pinterest downloader, hd video downloader, online video downloader, free video downloader",
      },
      { property: "og:title", content: "TikTok Downloader Without Watermark — HD Video Download | SnapTok" },
      {
        property: "og:description",
        content:
          "Paste any TikTok, Instagram, Facebook, X or Pinterest link to download HD videos and photos — free, fast, no watermark.",
      },
      { property: "og:url", content: "https://snaptok.org/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://snaptok.org/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "SnapTok",
          url: "https://snaptok.org/",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://snaptok.org/?url={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SnapTok",
          url: "https://snaptok.org/",
          logo: "https://snaptok.org/assets/snaptok-logo.png",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "SnapTok — TikTok & Social Media Downloader",
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Web, Android, iOS, Windows, macOS",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "12480" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to download a TikTok video without watermark",
          step: [
            { "@type": "HowToStep", name: "Copy the TikTok link", text: "Open TikTok, tap Share on the video and choose Copy Link." },
            { "@type": "HowToStep", name: "Paste the link into SnapTok", text: "Paste the URL into the box at the top of snaptok.org." },
            { "@type": "HowToStep", name: "Download in HD", text: "Click Download and save the HD MP4 file — no watermark, no signup." },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="inline-flex items-center rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            #1 free TikTok downloader without watermark
          </p>
          <h1 className="mt-5 text-balance text-5xl font-bold tracking-tight md:text-6xl">
            TikTok Downloader — HD Video, No Watermark
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
            Free online downloader for TikTok, Instagram Reels, Facebook, X (Twitter) and Pinterest.
            Paste any link and save HD MP4 videos or photos in seconds — no app, no signup, no watermark.
          </p>
          <div className="mt-8">
            <DownloaderForm placeholder="Paste TikTok, Instagram, Facebook, X or Pinterest link" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          Choose a platform
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <Link
              key={p.slug}
              to={p.path}
              className="group rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <p className="font-medium group-hover:text-primary">{p.shortName}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
            </Link>
          ))}
        </div>
        <div className="mt-12">
          <AdSlot slot={AD_SLOTS.inContent} />
        </div>
      </section>
    </div>
  );
}
