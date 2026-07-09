import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/how-to-save-tiktok-video";
const TITLE = "How to Save a TikTok Video (2026) — SnapTok";
const DESC = "How to save any TikTok video to your phone in HD without watermark — step-by-step for iPhone and Android. Free, no app required.";
const STEPS = [
  { title: "Copy the TikTok link", body: "Open TikTok, tap Share on the video you want and choose Copy Link. On desktop, right-click the video and pick Copy video address." },
  { title: "Open snaptok.org/tiktok-downloader", body: "In any browser on iPhone, Android, Mac or Windows, open the SnapTok TikTok downloader." },
  { title: "Paste and download", body: "Paste the URL into the box, choose HD MP4 (no watermark) or MP3, then save the file. It goes straight to your camera roll or Files app." },
];
const FAQS = [
  { q: "How do I save a TikTok video?", a: "Copy the TikTok video link, paste it into snaptok.org, and tap Download HD. The file saves as a clean MP4 without the TikTok watermark in under 2 seconds." },
  { q: "Can I save a TikTok video without the watermark?", a: "Yes. SnapTok returns the original HD MP4 file without the TikTok logo overlay whenever the source allows it." },
  { q: "Where does the saved TikTok file go?", a: "On iPhone it lands in Files (or Photos if you tap Save to Photos). On Android it saves to your Downloads folder or Gallery." },
  { q: "Do I need the TikTok app to save a video?", a: "No. SnapTok runs entirely in your browser. You do not need to install the TikTok app or any other download app." },
];

export const Route = createFileRoute("/faq/how-to-save-tiktok-video")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "FAQ", url: "https://www.snaptok.org/faq/how-to-save-tiktok-video" },
      { name: "How to save a TikTok video", url: URL },
    ],
    steps: STEPS,
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "How to save a TikTok video" }]}
      h1="How to save a TikTok video"
      intro="Copy the TikTok video link, paste it into snaptok.org, tap Download HD. The clean MP4 saves to your phone in under two seconds — no watermark, no app, free."
      sections={[
        { h2: "Three-step guide", steps: STEPS },
        { h2: "Where the file lands", list: [
          "iPhone: Files app by default; tap Save to Photos to send it to your camera roll",
          "Android: Downloads folder or Gallery, depending on the browser",
          "Mac / Windows: Downloads folder in your browser",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Open the TikTok Downloader" },
        { to: "/tiktok-to-mp3", label: "TikTok to MP3" },
        { to: "/faq/tiktok-downloader-without-watermark", label: "Best TikTok downloader without watermark" },
      ]}
    />
  );
}