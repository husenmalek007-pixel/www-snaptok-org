import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-youtube-videos-iphone";
const TITLE = "How to Download YouTube Videos on iPhone (2026 — No App)";
const DESC = "Download YouTube videos to iPhone — HD MP4, no app, no jailbreak, no YouTube Premium. Works in Safari in 2026. Step-by-step guide.";

const STEPS = [
  { title: "Open YouTube and copy the link", body: "In the YouTube app, tap Share → Copy Link. Or open the video on safari and copy from the address bar." },
  { title: "Open Safari and go to snaptok.org/youtube-downloader", body: "Safari is required for the Save to Photos step." },
  { title: "Paste and tap Download", body: "Paste the YouTube link and tap Download. Pick HD MP4." },
  { title: "Tap and hold → Save to Photos", body: "When the video appears, press and hold on the video preview and choose Save to Photos. The MP4 lands in your camera roll." },
];

const FAQS = [
  { q: "Do I need an app to download YouTube on iPhone?", a: "No. snaptok.org/youtube-downloader works directly in Safari — no app, no jailbreak, no YouTube Premium subscription." },
  { q: "Why doesn't Save to Files work?", a: "It does — choose Save to Files in Safari's download prompt instead of Save to Photos. Files goes to your iCloud Drive or On My iPhone." },
  { q: "Can I download YouTube Shorts on iPhone?", a: "Yes — paste the Shorts URL the same way. They save as standard MP4 in your camera roll." },
  { q: "Will the YouTube creator know I downloaded their video?", a: "No. Downloads via SnapTok are anonymous — no notification, no view counted." },
  { q: "Can I download long YouTube videos (over 1 hour)?", a: "Yes — the file size will be larger, but there is no length limit on SnapTok." },
];

export const Route = createFileRoute("/blog/download-youtube-videos-iphone")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download YouTube on iPhone" }]}
      h1="How to Download YouTube Videos on iPhone"
      intro="iPhone Safari + snaptok.org/youtube-downloader = HD MP4 in your camera roll in 30 seconds. No app, no Premium, no jailbreak."
      sections={[
        { h2: "Step-by-step (Safari)", steps: STEPS },
        { h2: "Save to Photos vs Save to Files", list: [
          "Save to Photos — file lands in camera roll, visible in Photos app",
          "Save to Files — file lands in iCloud Drive or On My iPhone",
        ] },
        { h2: "What if the Download button doesn't trigger Save?", body: <p>iPhone Safari opens the MP4 in a new tab. Just tap and hold on the video, then choose Save to Photos. That's the standard iOS behaviour for direct media files.</p> },
        { h2: "Audio only on iPhone", body: <p>Pick the MP3 option on the download page — Safari will prompt to Save to Files. Open in Apple Music or any podcast app.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/youtube-downloader", label: "YouTube Downloader" },
        { to: "/tiktok-downloader-iphone", label: "TikTok Downloader for iPhone" },
        { to: "/blog/download-youtube-videos-free", label: "Download YouTube Free" },
      ]}
    />
  );
}