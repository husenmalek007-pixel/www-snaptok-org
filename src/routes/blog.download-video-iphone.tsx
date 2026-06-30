import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-video-iphone";
const TITLE = "How to Download Video on iPhone (2026 — Any Site)";
const DESC = "Download any video on iPhone — TikTok, Instagram, YouTube, Facebook, X, Pinterest, Reddit. Free, no app, no jailbreak. 2026 Safari guide.";

const STEPS = [
  { title: "Copy the video link", body: "On TikTok, Instagram, YouTube, Facebook, X, Pinterest or Reddit, tap Share → Copy Link." },
  { title: "Open Safari and go to snaptok.org", body: "Safari handles the Save to Photos prompt natively on iOS." },
  { title: "Paste the link", body: "Paste the link into the box at the top of the page." },
  { title: "Tap Download → tap and hold → Save to Photos", body: "When the video preview appears, press and hold and choose Save to Photos. The MP4 lands in your camera roll." },
];

const FAQS = [
  { q: "Can I download any video on iPhone without an app?", a: "Yes. snaptok.org works in Safari for TikTok, Instagram, YouTube, Facebook, X, Pinterest, Reddit and 100+ other sites." },
  { q: "Why does the video open in a new tab instead of downloading?", a: "iOS Safari blocks automatic downloads of media — that's a system policy. After it opens, tap and hold and choose Save to Photos. Takes one extra tap." },
  { q: "Save to Files vs Save to Photos — what's the difference?", a: "Save to Photos goes to your camera roll. Save to Files goes to iCloud Drive or On My iPhone. Both work fine." },
  { q: "Does this work in Chrome on iPhone?", a: "Chrome on iPhone uses Safari's engine, so yes — but Safari gives a cleaner Save prompt." },
  { q: "Is it free?", a: "Yes. No signup, no daily limit, no app install." },
];

export const Route = createFileRoute("/blog/download-video-iphone")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download Video on iPhone" }]}
      h1="How to Download Video on iPhone in 2026"
      intro="iOS Safari blocks one-tap media downloads — but the workaround is simple. snaptok.org returns the MP4, you tap and hold, choose Save to Photos. Works for any major video site, no app needed."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Works for", list: [
          "TikTok — HD MP4 without watermark",
          "Instagram — Reels, Stories, Photos, Carousels",
          "YouTube — videos and Shorts in HD or MP3",
          "Facebook — videos and Reels",
          "X (Twitter) — videos and GIFs",
          "Pinterest — videos and Idea Pins",
          "Reddit — v.redd.it videos with sound",
        ] },
        { h2: "Why iOS needs tap-and-hold", body: <p>Apple does not let websites trigger silent downloads of media on iOS. After the MP4 opens in a new tab, the OS lets you press and hold to expose Save to Photos. One extra tap, same result.</p> },
        { h2: "Tools for each platform", body: <p>Each platform has a dedicated downloader — <a className="underline" href="/tiktok-downloader-iphone">TikTok iPhone</a>, <a className="underline" href="/instagram-downloader-iphone">Instagram iPhone</a>, <a className="underline" href="/facebook-video-downloader-iphone">Facebook iPhone</a> — all share the same Safari flow.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader-iphone", label: "TikTok Downloader iPhone" },
        { to: "/instagram-downloader-iphone", label: "Instagram Downloader iPhone" },
        { to: "/facebook-video-downloader-iphone", label: "Facebook Downloader iPhone" },
      ]}
    />
  );
}