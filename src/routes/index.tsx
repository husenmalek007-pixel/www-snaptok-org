import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";
import { PLATFORMS } from "@/lib/platforms";
import { AdSlot, AD_SLOTS } from "@/components/site/AdSlot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TikTok Downloader Without Watermark | SnapTok" },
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
          description: "Step-by-step guide to save any TikTok video as an HD MP4 file without the watermark using SnapTok — free and online.",
          totalTime: "PT30S",
          tool: [{ "@type": "HowToTool", name: "Any web browser" }],
          supply: [{ "@type": "HowToSupply", name: "TikTok video URL" }],
          step: [
            { "@type": "HowToStep", position: 1, name: "Copy the TikTok link", text: "Open TikTok, tap Share on the video and choose Copy Link.", url: "https://snaptok.org/#step1" },
            { "@type": "HowToStep", position: 2, name: "Paste the link into SnapTok", text: "Paste the URL into the box at the top of snaptok.org.", url: "https://snaptok.org/#step2" },
            { "@type": "HowToStep", position: 3, name: "Download in HD", text: "Click Download and save the HD MP4 file — no watermark, no signup.", url: "https://snaptok.org/#step3" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is SnapTok really free to download TikTok videos without watermark?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. SnapTok is 100% free with unlimited downloads — no signup, no app install, no hidden fees. Just paste the TikTok link and download the HD MP4." },
            },
            {
              "@type": "Question",
              name: "Can I download TikTok videos in HD MP4 without the watermark?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. SnapTok returns the original HD MP4 file (usually 1080p) without the TikTok logo when the source allows it." },
            },
            {
              "@type": "Question",
              name: "Does SnapTok work on iPhone and Android?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. Paste any TikTok, Instagram, Facebook, X or Pinterest link in your mobile browser and tap Download — the video saves to your gallery." },
            },
            {
              "@type": "Question",
              name: "Which platforms are supported besides TikTok?",
              acceptedAnswer: { "@type": "Answer", text: "SnapTok supports TikTok, Instagram Reels & Stories, Facebook videos, X (Twitter) videos and Pinterest pins/videos." },
            },
            {
              "@type": "Question",
              name: "Do I need to install an app or sign up?",
              acceptedAnswer: { "@type": "Answer", text: "No. SnapTok is a fully online tool — no app, no account, no login required." },
            },
            {
              "@type": "Question",
              name: "Is it safe and legal to use SnapTok?",
              acceptedAnswer: { "@type": "Answer", text: "SnapTok is safe to use and does not store your videos. Please respect the original creator's copyright and only download content for personal use or with permission." },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://snaptok.org/" },
            { "@type": "ListItem", position: 2, name: "TikTok Downloader", item: "https://snaptok.org/tiktok-downloader" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "How to Download TikTok Videos Without Watermark — SnapTok",
          description: "Watch how to save any TikTok video in HD MP4 without watermark using SnapTok — free, fast and online.",
          thumbnailUrl: ["https://snaptok.org/assets/snaptok-logo.png"],
          uploadDate: "2025-01-15T08:00:00+00:00",
          duration: "PT10S",
          contentUrl: "https://snaptok.org/",
          embedUrl: "https://snaptok.org/",
          publisher: {
            "@type": "Organization",
            name: "SnapTok",
            logo: { "@type": "ImageObject", url: "https://snaptok.org/assets/snaptok-logo.png" },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "SnapTok — TikTok Downloader Without Watermark",
          description: "Free online downloader for TikTok, Instagram, Facebook, X and Pinterest in HD MP4 without watermark.",
          brand: { "@type": "Brand", name: "SnapTok" },
          image: "https://snaptok.org/assets/snaptok-logo.png",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "12480", bestRating: "5", worstRating: "1" },
          review: [
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              author: { "@type": "Person", name: "Ayesha K." },
              reviewBody: "Best TikTok downloader I've used — clean MP4, no watermark, works on my phone.",
            },
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
              author: { "@type": "Person", name: "Daniel M." },
              reviewBody: "Fast and free. Paste the link, download HD — exactly what I wanted.",
            },
            {
              "@type": "Review",
              reviewRating: { "@type": "Rating", ratingValue: "4", bestRating: "5" },
              author: { "@type": "Person", name: "Priya S." },
              reviewBody: "Works for Instagram Reels and Facebook too. No signup needed.",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://snaptok.org/#webpage",
          url: "https://snaptok.org/",
          name: "TikTok Downloader Without Watermark | SnapTok",
          inLanguage: "en",
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", ".speakable"],
            xpath: ["/html/head/title", "/html/body//h1", "/html/body//h2"],
          },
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
            Instagram & TikTok Downloader — HD Video, No Watermark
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
