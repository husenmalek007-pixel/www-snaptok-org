import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/how-to-download-tiktok-slideshow";
const TITLE = "How to Download a TikTok Photo Slideshow (2026) — SnapTok";
const DESC = "Save any TikTok photo slideshow as separate JPGs plus the audio MP3 — free, HD, no watermark, no app. Works on iPhone, Android and PC.";
const STEPS = [
  { title: "Copy the slideshow link", body: "Open the TikTok slideshow, tap Share, then Copy Link." },
  { title: "Open snaptok.org/tiktok-slideshow-downloader", body: "In any browser on iPhone, Android or desktop." },
  { title: "Download images + sound", body: "Paste the link, tap Download. Each photo is saved as a JPG and the background sound as an MP3." },
];
const FAQS = [
  { q: "How do I download a TikTok photo slideshow?", a: "Paste the slideshow link into snaptok.org/tiktok-slideshow-downloader. Each image saves as a separate JPG and the background music saves as an MP3 — free and no watermark." },
  { q: "Are the images HD?", a: "Yes. SnapTok returns the original resolution as uploaded, typically 1080x1920 or higher." },
  { q: "Can I also get the music?", a: "Yes. The audio is delivered separately as a 320 kbps MP3 alongside the JPGs." },
  { q: "Do I need an app?", a: "No. Everything runs in your browser — iPhone Safari, Android Chrome, Mac and Windows all work." },
  { q: "Does it work for slideshows with music restrictions?", a: "Images always work. The audio depends on regional licensing; if the sound is blocked, only the JPGs will download." },
];

export const Route = createFileRoute("/faq/how-to-download-tiktok-slideshow")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "FAQ", url: "https://www.snaptok.org/faq" },
      { name: "Download TikTok slideshow", url: URL },
    ],
    steps: STEPS,
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "FAQ", to: "/faq" }, { label: "Download TikTok slideshow" }]}
      h1="How to download a TikTok photo slideshow"
      intro="TikTok slideshows are photo posts with background music. SnapTok returns each image as an HD JPG and the sound as a 320 kbps MP3 — free, no app, no watermark."
      sections={[
        { h2: "Three-step guide", steps: STEPS },
        { h2: "What you get", list: [
          "Each slide as a separate JPG at original resolution",
          "Background sound as a 320 kbps MP3",
          "No TikTok watermark or logo overlay",
          "Zero signup, zero limit, works in-browser",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-slideshow-downloader", label: "Open the Slideshow Downloader" },
        { to: "/tiktok-to-mp3", label: "TikTok to MP3" },
        { to: "/photo-downloader", label: "Photo Downloader" },
      ]}
    />
  );
}