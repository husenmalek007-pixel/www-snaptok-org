import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-pinterest-videos";
const TITLE = "How to Download Pinterest Videos & Idea Pins — SnapTok 2026";
const DESC = "Save Pinterest videos, Idea Pins and full-resolution images in HD — free, no app, works on every device.";
const STEPS = [
  { title: "Copy the Pin link", body: "Tap Share on the Pin and choose Copy Link." },
  { title: "Open snaptok.org/pinterest-downloader", body: "Visit the SnapTok Pinterest downloader in any browser." },
  { title: "Paste and Download", body: "Paste the Pin URL, tap Download. Videos save as MP4, images save at original resolution." },
];
const FAQS = [
  { q: "How do I download a Pinterest video?", a: "Copy the Pin link, paste into snaptok.org/pinterest-downloader and tap Download. The MP4 saves in seconds." },
  { q: "Does it work for Idea Pins?", a: "Yes — both video Idea Pins and image Idea Pins are supported." },
  { q: "Can I save Pinterest images full-resolution?", a: "Yes. SnapTok grabs the original-resolution image, not the thumbnail." },
  { q: "Do I need a Pinterest account?", a: "No. Public Pins do not require login." },
];

export const Route = createFileRoute("/blog/how-to-download-pinterest-videos")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to download Pinterest videos",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Download Pinterest videos", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download Pinterest videos" }]}
      h1="How to download Pinterest videos and Idea Pins"
      intro="SnapTok saves Pinterest videos, Idea Pins and full-resolution images in one tap — free, no app, no signup."
      sections={[
        { h2: "3-step guide", steps: STEPS },
        { h2: "Supported Pin types", list: [
          "Video Pins (MP4)",
          "Video Idea Pins (multi-page)",
          "Image Idea Pins",
          "Standard image Pins (original resolution)",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/pinterest-downloader", label: "Pinterest Downloader" },
        { to: "/pinterest-video-downloader-iphone", label: "Pinterest for iPhone" },
        { to: "/pinterest-video-downloader-android", label: "Pinterest for Android" },
      ]}
    />
  );
}