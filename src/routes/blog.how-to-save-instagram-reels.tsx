import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-save-instagram-reels";
const TITLE = "How to Save Instagram Reels in 2026 (Free, HD MP4)";
const DESC = "Save and download Instagram Reels to your phone or PC — free, HD MP4, no app, no signup. Step-by-step guide for iPhone, Android and desktop.";

const STEPS = [
  { title: "Open the Reel", body: "In the Instagram app or on instagram.com, find the Reel you want to save." },
  { title: "Copy the Reel link", body: "Tap the paper-plane icon → Copy Link. On desktop, click the three dots → Copy Link." },
  { title: "Open snaptok.org/reels-downloader", body: "Open SnapTok's Reels downloader in any browser." },
  { title: "Paste and download HD MP4", body: "Paste the link and tap Download. Select HD MP4 — the file saves to your device." },
];

const FAQS = [
  { q: "How do I save an Instagram Reel without the app?", a: "Copy the Reel link, paste it into snaptok.org/reels-downloader, and tap Download. No app or login needed." },
  { q: "Can I save Reels in HD?", a: "Yes. SnapTok returns the highest quality Instagram stores — usually 1080p MP4." },
  { q: "Does Instagram notify when you save a Reel?", a: "No. Downloading a Reel via SnapTok is fully anonymous." },
  { q: "Can I save Reels from private accounts?", a: "Only if you follow the account and can view the Reel — SnapTok cannot bypass Instagram's private-account protection." },
  { q: "Can I save Reels with sound?", a: "Yes. All Reel downloads include the original audio track." },
  { q: "Can I save Reels on iPhone?", a: "Yes. Use Safari to open snaptok.org/reels-downloader, paste the link, tap Download, then tap and hold the video → Save to Photos." },
];

export const Route = createFileRoute("/blog/how-to-save-instagram-reels")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "How to Save Instagram Reels" }]}
      h1="How to Save Instagram Reels in 2026"
      intro="Saving an Instagram Reel takes 10 seconds with snaptok.org/reels-downloader — free, HD MP4, no app and no login. Works on iPhone, Android, Mac and Windows."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Save Reels on iPhone", body: <p>iPhone Safari needs a tap-and-hold to save — after pressing Download, hold on the video preview and choose Save to Photos. The Reel lands in your camera roll.</p> },
        { h2: "Save Reels on Android", body: <p>On Chrome for Android, tap Download and the MP4 lands in your Downloads folder. Open it in Google Photos to share.</p> },
        { h2: "Save Reels on desktop", body: <p>Click Download in any desktop browser and the MP4 saves to your Downloads folder — drag straight into CapCut, Premiere or DaVinci Resolve.</p> },
        { h2: "Reel audio only", body: <p>Need just the music? Paste the Reel link into <a className="underline" href="/tiktok-to-mp3">snaptok.org/tiktok-to-mp3</a> — it handles Reel audio too.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/reels-downloader", label: "Reels Downloader" },
        { to: "/instagram-downloader", label: "Instagram Downloader" },
        { to: "/story-downloader", label: "Story Downloader" },
      ]}
    />
  );
}