import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-save-tiktok-to-camera-roll";
const TITLE = "How to Save a TikTok to Your Camera Roll (iPhone & Android) — SnapTok";
const DESC = "Save any TikTok video straight to your iPhone Camera Roll or Android Gallery in HD — no watermark, no app, free.";
const STEPS = [
  { title: "Copy the TikTok link", body: "Tap Share on the TikTok video and pick Copy Link." },
  { title: "Open snaptok.org/tiktok-downloader", body: "Open Safari (iPhone) or Chrome (Android) and visit the SnapTok TikTok downloader." },
  { title: "Tap Save to Photos / Gallery", body: "Paste the link, tap Download HD, then Save to Photos on iPhone or let it land in your Gallery on Android." },
];
const FAQS = [
  { q: "How do I get a TikTok into my iPhone Camera Roll?", a: "After downloading via snaptok.org in Safari, tap the share icon on the preview and choose Save to Photos. The MP4 lands in Recents." },
  { q: "Where do downloaded TikToks go on Android?", a: "By default to the Downloads folder; the Gallery app indexes them within a few seconds so they appear in your photo gallery." },
  { q: "Will the camera roll copy have a watermark?", a: "No. SnapTok saves the clean HD MP4 without the TikTok logo." },
  { q: "Do I need to be logged in to TikTok?", a: "No. SnapTok works without any TikTok account." },
];

export const Route = createFileRoute("/blog/how-to-save-tiktok-to-camera-roll")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to save a TikTok to your camera roll",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Save TikTok to camera roll", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Save TikTok to camera roll" }]}
      h1="How to save a TikTok to your camera roll"
      intro="Want the TikTok video in your phone's Photos app or Gallery — not just the browser? Here's the clean way to do it on iPhone and Android."
      sections={[
        { h2: "3-step guide", steps: STEPS },
        { h2: "iPhone vs Android: where the file lands", list: [
          "iPhone: Files app by default → tap Save to Photos to push to Camera Roll",
          "Android: Downloads folder → Gallery indexes automatically",
          "iPad: same as iPhone, full HD",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/tiktok-downloader-iphone", label: "TikTok downloader for iPhone" },
        { to: "/tiktok-downloader-android", label: "TikTok downloader for Android" },
      ]}
    />
  );
}