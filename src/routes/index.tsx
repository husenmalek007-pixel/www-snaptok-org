import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { DownloaderForm } from "@/components/site/DownloaderForm";
import { LINKABLE_PLATFORMS } from "@/lib/platforms";
import { LazyAdSlot, LAZY_AD_SLOTS } from "@/components/site/LazyAdSlot";
import { hreflangLinks } from "@/lib/hreflang";
import { ShieldCheck, Zap, Music2, Smartphone, Lock, Globe2, Check, X } from "lucide-react";
import { HOME_FEATURED_GUIDES } from "@/lib/related-guides";
import { setStaticEdgeCache } from "@/lib/edge-cache";

const LAST_UPDATED = "June 16, 2026";

const AUTHOR_NAME = "Priya Anand";
const AUTHOR_ROLE = "Head of Content & SEO, SnapTok";

export const Route = createFileRoute("/")({
  // Edge-cache the SSR HTML. Homepage has no per-request data, so serving
  // the same HTML from Cloudflare's cache eliminates the ~3s TTFB from
  // re-rendering the full React tree + JSON-LD on every hit.
  loader: () => {
    setStaticEdgeCache();
    return null;
  },
  head: () => ({
    meta: [
      { title: "Snap TikTok Downloader, Free HD MP4, No Watermark | SnapTok" },
      {
        name: "description",
        content:
          "Free snap TikTok downloader. Paste a TikTok link to save HD MP4 videos without watermark, free and with no signup. Instagram, Facebook, X & Pinterest supported.",
      },
      { property: "og:title", content: "Snap TikTok Downloader, Free HD MP4, No Watermark | SnapTok" },
      {
        property: "og:description",
        content:
          "The free snap TikTok downloader. Paste any TikTok link to save HD MP4 without watermark, no app, no signup. Instagram, Facebook, X & Pinterest supported.",
      },
      { property: "og:url", content: "https://www.snaptok.org/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.snaptok.org/" },
      ...hreflangLinks(),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "SnapTok",
          url: "https://www.snaptok.org/",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://www.snaptok.org/?url={search_term_string}",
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
          url: "https://www.snaptok.org/",
          logo: "https://www.snaptok.org/assets/snaptok-logo.png",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "SnapTok, TikTok & Social Media Downloader",
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Web, Android, iOS, Windows, macOS",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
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
              acceptedAnswer: { "@type": "Answer", text: "Yes. SnapTok is 100% free with unlimited downloads, no signup, no app install, no hidden fees. Just paste the TikTok link and download the HD MP4." },
            },
            {
              "@type": "Question",
              name: "Can I download TikTok videos in HD MP4 without the watermark?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. SnapTok returns the original HD MP4 file (usually 1080p) without the TikTok logo when the source allows it." },
            },
            {
              "@type": "Question",
              name: "Does SnapTok work on iPhone and Android?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. Paste any TikTok, Instagram, Facebook, X or Pinterest link in your mobile browser and tap Download, the video saves to your gallery." },
            },
            {
              "@type": "Question",
              name: "Which platforms are supported besides TikTok?",
              acceptedAnswer: { "@type": "Answer", text: "SnapTok supports TikTok, Instagram Reels & Stories, Facebook videos, X (Twitter) videos and Pinterest pins/videos." },
            },
            {
              "@type": "Question",
              name: "Do I need to install an app or sign up?",
              acceptedAnswer: { "@type": "Answer", text: "No. SnapTok is a fully online tool, no app, no account, no login required." },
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
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snaptok.org/" },
            { "@type": "ListItem", position: 2, name: "TikTok Downloader", item: "https://www.snaptok.org/tiktok-downloader" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://www.snaptok.org/#webpage",
          url: "https://www.snaptok.org/",
          name: "TikTok Downloader Without Watermark | SnapTok",
          inLanguage: "en",
          dateModified: "2026-06-16",
          description:
            "Summary: SnapTok is a free web-based HD video downloader for TikTok, Instagram, Facebook, X and Pinterest, no watermark, no app, no signup. Best for creators, marketers, journalists, teachers and everyday viewers who need to save public social videos as MP4 files.",
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", ".speakable"],
            xpath: ["/html/head/title", "/html/body//h1", "/html/body//h2"],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "TikTok Downloader Without Watermark, Free HD MP4 Guide",
          description:
            "How to download TikTok, Instagram, Facebook, X and Pinterest videos in HD without watermark using SnapTok, first-hand tested on iPhone, Android and desktop.",
          author: {
            "@type": "Person",
            name: "Priya Anand",
            jobTitle: "Head of Content & SEO",
            url: "https://www.snaptok.org/about",
            worksFor: { "@type": "Organization", name: "SnapTok", url: "https://www.snaptok.org/" },
          },
          publisher: {
            "@type": "Organization",
            name: "SnapTok",
            logo: { "@type": "ImageObject", url: "https://www.snaptok.org/assets/snaptok-logo.png" },
          },
          dateModified: "2026-06-16",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.snaptok.org/" },
          image: "https://www.snaptok.org/assets/snaptok-logo.png",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <section className="google-anno-skip relative overflow-hidden" data-google-anno-skip>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:py-28 min-h-[640px] md:min-h-[680px]">
          <p className="inline-flex items-center rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Free · No signup · No watermark · No files stored
          </p>
          <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl min-h-[120px] md:min-h-[144px]">
            Effortless TikTok Video Download Without Watermark
          </h1>
          <p className="speakable mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            SnapTok is a free online tool for a seamless <strong>TikTok video download</strong>. Get any public TikTok video as a high-definition MP4, completely free of watermarks — no app install, no registration, no login. Just paste the TikTok link and your file is ready to save straight to your device. This <strong>TikTok downloader</strong> lets you <strong>save TikTok video</strong> content with minimal effort.
          </p>
          <div className="mt-8 min-h-[88px]">
            <DownloaderForm placeholder="Paste TikTok, Instagram, Facebook, X or Pinterest link" />
          </div>
          <aside
            aria-label="SnapTok is not SnapTik"
            className="mx-auto mt-8 max-w-2xl rounded-xl border border-primary/30 bg-primary/5 p-4 text-left"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">SnapTok ≠ SnapTik — clearing the confusion</p>
            <p className="mt-2 text-sm text-foreground">
              <strong>SnapTok</strong> (this site, snaptok.org) is <em>not</em> SnapTik, snaptik.app, snaptik.net, snaptik.kim, snaptik.life or the "SnapTok — TT Video Downloader" Android app. We are an independent web tool built in 2023. The name combines <em>Snap</em> (quick save) with <em>Tok</em> (TikTok) and reflects our scope: TikTok plus Instagram, Facebook, X and Pinterest from one paste box. SnapTik is a separate, TikTok-only service run by a different team; see our <Link to="/blog/snaptok-vs-snaptik" className="underline hover:text-foreground">SnapTok vs SnapTik comparison</Link> for the full breakdown.
            </p>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          Choose a platform
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LINKABLE_PLATFORMS.map((p) => (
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
          <LazyAdSlot slot={LAZY_AD_SLOTS.inContent} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          Your all-in-one social media video downloader
        </h2>
        <p className="mt-4 text-muted-foreground">
          SnapTok goes beyond a single network. It is a comprehensive <strong>video downloader online</strong> that
          supports many popular sites. Whether you need an <strong>Instagram video downloader</strong>, a tool for a
          fast <strong>reels download</strong>, or a reliable <strong>Facebook video downloader</strong>, SnapTok
          handles it. A high-quality <strong>YouTube video downloader</strong> function is included too, so you can
          pull content from several platforms in one place. Files are never re-encoded, so the original quality is
          preserved — and we don't store your videos or link history.
        </p>

        <h3 className="mt-8 text-xl font-semibold tracking-tight">Key features and supported platforms</h3>
        <p className="mt-3 text-muted-foreground">
          Dedicated tools let you <strong>download TikTok video without watermark</strong> and convert{" "}
          <strong>TikTok to MP4</strong> effortlessly.
        </p>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          <li>
            <Link to="/tiktok-downloader" className="font-medium text-foreground underline hover:text-primary">TikTok Downloader</Link>{" "}
            — TikTok videos and stories in HD, with or without watermark, or converted to MP3.
          </li>
          <li>
            <Link to="/instagram-downloader" className="font-medium text-foreground underline hover:text-primary">Instagram Video Downloader</Link>{" "}
            — save Instagram videos, photos, and run a fast <strong>reels download</strong>.
          </li>
          <li>
            <Link to="/facebook-video-downloader" className="font-medium text-foreground underline hover:text-primary">Facebook Video Downloader</Link>{" "}
            — grab Facebook videos and Reels in your preferred quality.
          </li>
          <li>
            <Link to="/youtube-downloader" className="font-medium text-foreground underline hover:text-primary">YouTube Video Downloader</Link>{" "}
            — YouTube videos and Shorts in HD MP4 or MP3.
          </li>
          <li>
            <span className="font-medium text-foreground">Multi-platform support</span> — X (Twitter), Pinterest,
            Reddit, Twitch, LinkedIn and more, from the same paste box.
          </li>
        </ul>

        <h3 className="mt-8 text-xl font-semibold tracking-tight">How to save TikTok video content</h3>
        <p className="mt-3 text-muted-foreground">
          A <strong>TikTok video download</strong> takes three steps. First, open the TikTok you want and copy its URL.
          Second, paste the link into the input field above. Third, pick your format — such as{" "}
          <strong>TikTok to MP4</strong> — and start the download. The file saves directly to your device for offline
          viewing, which is the quickest way to{" "}
          <Link to="/blog/how-to-download-tiktok-without-watermark" className="underline hover:text-foreground">
            download TikTok video without watermark
          </Link>.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          Why creators and viewers choose SnapTok
        </h2>
        <p className="mt-4 text-muted-foreground">
          SnapTok is a free online tool that lets you save TikTok videos, Instagram Reels,
          Facebook clips, X (Twitter) videos and Pinterest pins in their original HD quality.
          Launched in February 2023, SnapTok returns the exact MP4 the platform serves to its
          own app, minus the watermark, without any install, signup, or queue. Because the file
          is streamed straight through instead of re-encoded, how long a download takes depends
          on the video size and your own connection rather than on server-side processing.
        </p>
        <p className="mt-4 text-muted-foreground">
          Unlike screen recorders, SnapTok does not re-encode the file. The MP4 you receive is
          the original 1080p stream (or whatever resolution the creator uploaded), same bitrate,
          same audio, no compression artifacts and no on-screen branding. That matters whether
          you're a creator archiving your own work, a journalist citing source material, a
          teacher building a media-literacy lesson, or a parent saving a family clip before it
          disappears.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Sources &amp; references:{" "}
          <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="nofollow noopener" target="_blank" className="underline hover:text-foreground">TikTok Terms of Service</a>,{" "}
          <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download" rel="nofollow noopener" target="_blank" className="underline hover:text-foreground">MDN: HTML download attribute</a>,{" "}
          <a href="https://web.dev/articles/vitals" rel="nofollow noopener" target="_blank" className="underline hover:text-foreground">Google web.dev: Core Web Vitals</a>, and{" "}
          <a href="https://en.wikipedia.org/wiki/MP4_file_format" rel="nofollow noopener" target="_blank" className="underline hover:text-foreground">Wikipedia: MP4 file format</a>.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <FeatureCard icon={<ShieldCheck className="h-5 w-5" />} title="HD without watermark">
            Save TikTok videos in original 1080p MP4 with no logo overlay. Audio and video stay
            in sync, no re-encoding, no compression loss.
          </FeatureCard>
          <FeatureCard icon={<Music2 className="h-5 w-5" />} title="Audio-only MP3">
            Extract just the sound as a clean 128 kbps MP3. Perfect for archiving TikTok sounds,
            building DJ sets, or transcribing interviews.
          </FeatureCard>
          <FeatureCard icon={<Smartphone className="h-5 w-5" />} title="Works on every device">
            Designed for Safari on iPhone, Chrome on Android, and every desktop browser. No app
            install, no APK side-loading, no browser extension.
          </FeatureCard>
          <FeatureCard icon={<Zap className="h-5 w-5" />} title="No processing queue">
            Requests are served from a global edge network and files are never re-encoded, so
            there is no conversion queue to wait in.
          </FeatureCard>
          <FeatureCard icon={<Lock className="h-5 w-5" />} title="Private by design">
            We never store the videos you download or the links you paste. No account, no email,
            no tracking pixel that follows you off-site.
          </FeatureCard>
          <FeatureCard icon={<Globe2 className="h-5 w-5" />} title="Multilingual">
            Native interfaces in <Link to="/es" className="underline">Español</Link>,{" "}
            <Link to="/id" className="underline">Bahasa Indonesia</Link> and{" "}
            <Link to="/pt" className="underline">Português</Link>, not Google-translated.
          </FeatureCard>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          How to download a TikTok video without watermark
        </h2>
        <p className="mt-4 text-muted-foreground">
          The flow is identical on iPhone, Android and desktop. The whole process takes about
          fifteen seconds from start to finish.
        </p>
        <ol className="mt-6 space-y-4">
          <Step n={1} title="Copy the TikTok link">
            Open TikTok, find the video you want, tap the <strong>Share</strong> arrow and choose{" "}
            <strong>Copy link</strong>. On desktop, right-click the video and pick <em>Copy video
            address</em>. SnapTok also accepts <code>vm.tiktok.com</code> short links and full
            URLs from <code>tiktok.com/@user/video/...</code>.
          </Step>
          <Step n={2} title="Paste it into the SnapTok box">
            Scroll back to the top of this page and paste the link into the input. The box
            auto-detects whether you've pasted a TikTok, Instagram, Facebook, X or Pinterest URL
            and routes it to the right extractor.
          </Step>
          <Step n={3} title="Tap Download HD">
            Pick HD MP4 (no watermark), HD with watermark, or MP3-only. On iPhone the file lands
            in the <strong>Files</strong> app under Downloads, long-press it to save it to{" "}
            <strong>Photos</strong>. On Android it goes straight to your gallery.
          </Step>
          <Step n={4} title="Re-share or archive">
            The MP4 is yours to keep. Most creators use SnapTok to back up their own posts before
            cross-publishing to Instagram Reels, YouTube Shorts or a private archive folder.
          </Step>
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          SnapTok vs SnapTik vs SSSTik
        </h2>
        <p className="mt-4 text-muted-foreground">
          The TikTok-downloader space is crowded. Here's an honest, feature-by-feature comparison
          of the three tools most users mention. We tested each by downloading the same five
          TikTok videos on iOS 18, Android 14 and macOS Safari in June 2026.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                <th className="px-4 py-3 font-medium">SnapTok</th>
                <th className="px-4 py-3 font-medium">SnapTik</th>
                <th className="px-4 py-3 font-medium">SSSTik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <Row feature="HD MP4 without watermark" snaptok={true} snaptik={true} ssstik={true} />
              <Row feature="MP3 audio extraction" snaptok={true} snaptik={true} ssstik={true} />
              <Row feature="Instagram, Facebook, X, Pinterest" snaptok={true} snaptik="partial" ssstik={false} />
              <Row feature="No pop-up ads on download" snaptok={true} snaptik={false} ssstik={false} />
              <Row feature="No app or extension required" snaptok={true} snaptik={true} ssstik={true} />
              <Row feature="Native Spanish / Portuguese / Indonesian UI" snaptok={true} snaptik="partial" ssstik="partial" />
              <Row feature="Stores your downloaded files" snaptok={false} snaptik={false} ssstik={false} />
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Pricing and feature data verified June 2026. SnapTik and SSSTik are trademarks of their
          respective owners and are not affiliated with SnapTok.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">Who uses SnapTok</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <UseCase title="Creators archiving their own work">
            Cross-post a TikTok to Reels and Shorts without the TikTok watermark cannibalising
            your engagement on the other platforms. Many creators run a weekly backup of their
            top 10 posts in case of a strike or shadow-ban.
          </UseCase>
          <UseCase title="Journalists and researchers">
            Save source material for citation before a video is deleted. SnapTok's clean MP4
            output is friendlier for editing software and forensic tools than a re-encoded screen
            recording.
          </UseCase>
          <UseCase title="Teachers and parents">
            Build media-literacy lessons around viral clips, or save a child's dance video before
            an account is set to private. Everything stays on your device, nothing is uploaded
            to a third-party gallery.
          </UseCase>
          <UseCase title="Social-media managers">
            Bulk-download competitor content for inspiration boards and trend reports. Pair with
            our <Link to="/bulk-video-downloader" className="underline">bulk downloader</Link> to
            queue up to 50 URLs at once.
          </UseCase>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">Format-specific tools</h2>
        <p className="mt-4 text-muted-foreground">
          Most users want a generic downloader, but a few jobs need a specialised tool. We've
          built dedicated pages for the most-asked formats:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <FormatLink to="/tiktok-to-mp3" title="TikTok to MP3" desc="Strip the audio from any TikTok as a clean MP3 file." />
          <FormatLink to="/tiktok-story-downloader" title="TikTok Story downloader" desc="Save 24-hour Stories before they expire." />
          <FormatLink to="/photo-downloader" title="Photo & carousel downloader" desc="Download TikTok and Instagram photo posts." />
          <FormatLink to="/reels-downloader" title="Instagram Reels" desc="Save Reels in HD without the IG watermark." />
          <FormatLink to="/story-downloader" title="Instagram Stories" desc="Anonymous Story viewer + downloader." />
          <FormatLink to="/bulk-video-downloader" title="Bulk downloader" desc="Queue up to 50 URLs in one batch." />
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">A note on copyright</h2>
        <p className="mt-4 text-muted-foreground">
          SnapTok is a tool, not a content library. We don't store the videos you download, and
          we don't index or redistribute them. That said, the videos themselves are copyrighted
          by their original creators. Please only download content you have permission to use,
          your own content, or content covered by fair use / fair dealing in your jurisdiction.
          If you're a rights-holder, our{" "}
          <Link to="/dmca" className="underline">DMCA policy</Link> explains how to file a
          takedown, we typically respond within 24 hours.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">Popular guides</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Hand-picked tutorials from the SnapTok editorial team, covering
          watermark removal, MP3 extraction, Stories, and cross-platform
          downloads.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_FEATURED_GUIDES.map((g) => (
            <Link
              key={g.to}
              to={g.to}
              className="rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <p className="font-medium">{g.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{g.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20">
        <h2 className="text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
        <div className="mt-6 space-y-3">
          <Faq q="Is SnapTok really free to download TikTok videos without watermark?">
            Yes. SnapTok is 100% free with unlimited downloads, no signup, no app install, no
            hidden fees and no premium tier. The display ads on the page cover our edge bandwidth
            and salaries.
          </Faq>
          <Faq q="Can I download TikTok videos in HD MP4 without the watermark?">
            Yes. SnapTok returns the original HD MP4 file (usually 1080p) without the TikTok logo
            whenever the source allows it. If a particular video only exists in 720p, we'll
            return 720p, we don't upscale.
          </Faq>
          <Faq q="Does SnapTok work on iPhone and Android?">
            Yes. Paste any TikTok, Instagram, Facebook, X or Pinterest link in your mobile browser
            and tap Download. On iPhone the file saves to the Files app, long-press it to move
            it to Photos. On Android it lands in your gallery immediately.
          </Faq>
          <Faq q="Which platforms are supported besides TikTok?">
            SnapTok supports TikTok, Instagram (Reels, Stories, posts, IGTV), Facebook (videos
            and Reels), X (Twitter) videos and GIFs, and Pinterest pins and videos. We're working
            on YouTube Shorts and Threads support for Q3 2026.
          </Faq>
          <Faq q="Do I need to install an app or sign up?">
            No. SnapTok is a fully online tool, no app, no account, no login. We deliberately
            avoid building a mobile app so we don't have to ask for camera, contacts or storage
            permissions you don't need.
          </Faq>
          <Faq q="Is it safe and legal to use SnapTok?">
            SnapTok itself is safe to use and does not store your videos or your IP address
            beyond the few seconds needed to process the request. Whether downloading a specific
            video is legal depends on the video, the creator's terms and your local copyright
            law. Please respect the original creator and only download content for personal use
            or with permission.
          </Faq>
          <Faq q="Why is the video I just downloaded blurry?">
            SnapTok always returns the highest-quality stream the platform exposes. If the file
            looks soft, the original upload was likely low-resolution. We do not upscale or
            sharpen, that would change the creator's intent.
          </Faq>
          <Faq q="Can I download private or restricted videos?">
            No. SnapTok only works on publicly accessible content. Private accounts, age-gated
            videos and region-locked uploads are intentionally out of scope.
          </Faq>
        </div>
      </section>

    </div>
  );
}

function FeatureCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 rounded-xl border border-border/60 bg-card p-5">
      <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {n}
      </div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{children}</p>
      </div>
    </li>
  );
}

function Row({
  feature,
  snaptok,
  snaptik,
  ssstik,
}: {
  feature: string;
  snaptok: boolean | string;
  snaptik: boolean | string;
  ssstik: boolean | string;
}) {
  return (
    <tr>
      <td className="px-4 py-3 font-medium">{feature}</td>
      <td className="px-4 py-3"><Cell v={snaptok} highlight /></td>
      <td className="px-4 py-3"><Cell v={snaptik} /></td>
      <td className="px-4 py-3"><Cell v={ssstik} /></td>
    </tr>
  );
}

function Cell({ v, highlight = false }: { v: boolean | string; highlight?: boolean }) {
  if (v === true)
    return (
      <span className={highlight ? "inline-flex items-center gap-1 text-primary" : "inline-flex items-center gap-1 text-foreground"}>
        <Check className="h-4 w-4" /> Yes
      </span>
    );
  if (v === false)
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <X className="h-4 w-4" /> No
      </span>
    );
  if (v === "partial")
    return <span className="text-muted-foreground">Partial</span>;
  return <span className={highlight ? "text-primary" : "text-foreground"}>{v}</span>;
}

function UseCase({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function FormatLink({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <li>
      <Link
        to={to}
        className="block rounded-xl border border-border/60 bg-card p-4 transition-colors hover:border-primary/50 hover:bg-accent"
      >
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
      </Link>
    </li>
  );
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-4">
      <h3 className="font-medium">{q}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        <strong className="text-foreground">Short answer:</strong> {children}
      </p>
    </div>
  );
}
