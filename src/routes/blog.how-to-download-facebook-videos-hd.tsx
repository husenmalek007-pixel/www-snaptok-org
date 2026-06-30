import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-facebook-videos-hd";
const TITLE = "How to Download Facebook Videos in HD (2026) — SnapTok";
const DESC = "Download Facebook videos and Reels in HD MP4 — free, no app, works on iPhone, Android, Mac and Windows.";
const STEPS = [
  { title: "Copy the Facebook video URL", body: "Tap Share on the Facebook video and choose Copy Link. On desktop, right-click the video and copy the URL." },
  { title: "Open snaptok.org/facebook-video-downloader", body: "Visit the SnapTok Facebook downloader in any browser." },
  { title: "Paste and tap Download HD", body: "Paste the link, choose HD MP4. The video saves in 2-3 seconds." },
];
const FAQS = [
  { q: "How do I download a Facebook video in HD?", a: "Copy the video URL, paste it into snaptok.org/facebook-video-downloader, and tap Download HD. The HD MP4 saves to your device." },
  { q: "Does it work for Facebook Reels?", a: "Yes — Reels, regular videos and Watch clips all download." },
  { q: "Can I download private Facebook videos?", a: "No. Only public Facebook content is supported." },
  { q: "Is a Facebook login required?", a: "No. SnapTok never asks for your Facebook credentials." },
];

export const Route = createFileRoute("/blog/how-to-download-facebook-videos-hd")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to download Facebook videos in HD",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Download Facebook videos HD", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download Facebook videos HD" }]}
      h1="How to download Facebook videos in HD (2026)"
      intro="Facebook doesn't let you save videos from the app. SnapTok works in any browser and returns the original HD MP4 in seconds."
      sections={[
        { h2: "3-step HD download", steps: STEPS },
        { h2: "Supported content", list: [
          "Facebook video posts (HD MP4)",
          "Facebook Reels (vertical HD)",
          "Facebook Watch clips",
          "Public Pages and Groups",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/facebook-video-downloader", label: "Facebook Video Downloader" },
        { to: "/facebook-video-downloader-iphone", label: "Facebook downloader for iPhone" },
        { to: "/facebook-video-downloader-android", label: "Facebook downloader for Android" },
      ]}
    />
  );
}