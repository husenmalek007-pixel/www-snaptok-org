import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";
import { PLATFORMS } from "@/lib/platforms";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SnapTok — Free Social Media & Video Downloader" },
      {
        name: "description",
        content:
          "Download videos, Reels, Stories and photos from TikTok, Instagram, Facebook, X and Pinterest in HD — free, fast, no signup.",
      },
      { property: "og:title", content: "SnapTok — Free Social Media & Video Downloader" },
      {
        property: "og:description",
        content:
          "Paste any link from TikTok, Instagram, Facebook, X or Pinterest and save the media in HD.",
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
            One downloader for every social platform
          </p>
          <h1 className="mt-5 text-balance text-5xl font-bold tracking-tight md:text-6xl">
            Save anything from social media.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
            Paste a link from TikTok, Instagram, Facebook, X or Pinterest. Get a clean HD download
            in seconds — no app, no signup, no watermark.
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
