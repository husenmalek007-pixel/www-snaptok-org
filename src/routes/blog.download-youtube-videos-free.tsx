import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-youtube-videos-free";
const TITLE = "How to Download YouTube Videos Free (2026 — HD MP4/MP3)";
const DESC = "Download YouTube videos and Shorts free — HD MP4 or MP3, no app, no signup. Works on iPhone, Android, Mac, Windows. Step-by-step 2026 guide.";

const STEPS = [
  { title: "Copy the YouTube link", body: "On youtube.com or in the YouTube app, tap Share → Copy Link." },
  { title: "Open snaptok.org/youtube-downloader", body: "Open the YouTube downloader in any browser." },
  { title: "Paste and tap Download", body: "Paste the link into the box." },
  { title: "Pick MP4 or MP3", body: "Choose HD MP4 for video or MP3 for audio only. Save to your device." },
];

const FAQS = [
  { q: "Is it legal to download YouTube videos?", a: "Personal offline viewing is generally fine in most jurisdictions, especially for your own uploads or Creative Commons content. Don't redistribute copyrighted material." },
  { q: "Can I download YouTube Shorts?", a: "Yes — paste any Shorts URL into snaptok.org/youtube-downloader, same flow as regular videos." },
  { q: "What about YouTube Premium downloads?", a: "YouTube Premium downloads are encrypted and only play inside the YouTube app. SnapTok downloads a clean MP4 you can keep anywhere." },
  { q: "Maximum quality?", a: "SnapTok returns the highest stream YouTube serves — up to 1080p (and higher for some videos)." },
  { q: "Can I convert to MP3?", a: "Yes — pick the MP3 option on the download page for audio-only files." },
  { q: "Is it free?", a: "Yes. No signup, no daily limit." },
];

export const Route = createFileRoute("/blog/download-youtube-videos-free")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download YouTube Videos Free" }]}
      h1="How to Download YouTube Videos Free in 2026"
      intro="The fastest free way to save a YouTube video is to paste the link into snaptok.org/youtube-downloader — HD MP4 or MP3, no app, no signup, no Premium subscription required."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Formats available", list: [
          "MP4 video — up to 1080p HD",
          "MP3 audio — 128 kbps, perfect for podcasts and music",
          "Shorts — saved as standard MP4",
        ] },
        { h2: "iPhone vs Android vs desktop", body: <p>On iPhone Safari, tap and hold the video → Save to Photos. On Android Chrome, the MP4 auto-saves to Downloads. On Mac or Windows, click Download and the file lands in your Downloads folder.</p> },
        { h2: "Just want the audio?", body: <p>Pick MP3 on the download page, or go directly to <a className="underline" href="/tiktok-to-mp3">snaptok.org/tiktok-to-mp3</a> — it also handles YouTube URLs.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/youtube-downloader", label: "YouTube Downloader" },
        { to: "/youtube-shorts-downloader", label: "YouTube Shorts Downloader" },
        { to: "/blog/download-youtube-videos-iphone", label: "Download YouTube on iPhone" },
        { to: "/blog/download-youtube-videos-android", label: "Download YouTube on Android" },
      ]}
    />
  );
}