import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-save-tiktok-videos";
const TITLE = "How to Save TikTok Videos in 2026 (Free, No Watermark)";
const DESC = "Save TikTok videos to your phone or PC in HD without watermark. Free, no app, works on iPhone, Android, Mac and Windows. Step-by-step 2026 guide.";

const STEPS = [
  { title: "Open the TikTok video", body: "On the TikTok app or tiktok.com, find the video you want to save." },
  { title: "Tap Share → Copy Link", body: "Tap the arrow icon and select Copy Link. On desktop, copy the URL from the address bar." },
  { title: "Open snaptok.org", body: "Open snaptok.org in any browser — Safari, Chrome, Firefox, Edge — on phone or PC." },
  { title: "Paste and tap Download", body: "Paste the TikTok link into the box and tap Download. Choose HD MP4 without watermark and save to your device." },
];

const FAQS = [
  { q: "How do I save a TikTok video to my camera roll?", a: "Copy the TikTok link, paste it into snaptok.org, tap Download, select HD MP4 without watermark, then tap Save to Photos (iPhone) or Save to Gallery (Android)." },
  { q: "Can I save TikTok videos without the watermark?", a: "Yes. snaptok.org removes the TikTok watermark by default and returns the clean 1080p MP4." },
  { q: "Is it free to save TikTok videos?", a: "Yes. SnapTok is 100% free with no signup, no app install and no daily limit." },
  { q: "Does saving a TikTok notify the creator?", a: "No. Downloading a TikTok with SnapTok is anonymous — the creator is not notified." },
  { q: "Can I save TikTok videos on iPhone?", a: "Yes. Use Safari on iPhone, paste the link into snaptok.org, tap Download, then tap and hold the video → Save to Photos." },
  { q: "Can I save TikTok videos on Android?", a: "Yes. Open snaptok.org in Chrome, paste the link, tap Download — the MP4 saves to your Downloads or Gallery automatically." },
];

export const Route = createFileRoute("/blog/how-to-save-tiktok-videos")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "How to Save TikTok Videos" }]}
      h1="How to Save TikTok Videos in 2026"
      intro="Saving a TikTok video to your phone or PC takes about 10 seconds with snaptok.org — free, no app, no watermark. Here is the exact step-by-step process that works on iPhone, Android, Mac, Windows and Chromebook."
      sections={[
        { h2: "The fastest way to save a TikTok", steps: STEPS },
        { h2: "Save TikTok on iPhone (Safari)", body: <p>iPhone Safari does not allow direct file downloads from a tap, so SnapTok shows the video on a new page — tap and hold the video and choose Save to Photos. The clean MP4 lands in your camera roll in seconds.</p> },
        { h2: "Save TikTok on Android (Chrome)", body: <p>On Android, tapping Download triggers Chrome's native download — the MP4 lands in your Downloads folder, and most gallery apps pick it up automatically.</p> },
        { h2: "Save TikTok on Mac or Windows", body: <p>Paste the link into snaptok.org in any desktop browser, click Download, and the MP4 saves to your Downloads folder. Drag it into iMovie, Premiere or CapCut to edit.</p> },
        { h2: "What you can save", list: [
          "HD MP4 video without watermark (1080p when available)",
          "MP4 with original TikTok watermark (if you need it for credit)",
          "MP3 audio only — perfect for saving TikTok sounds",
          "Photo carousels and slideshow images",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/tiktok-downloader-iphone", label: "TikTok Downloader for iPhone" },
        { to: "/tiktok-downloader-android", label: "TikTok Downloader for Android" },
        { to: "/tiktok-to-mp3", label: "TikTok to MP3" },
      ]}
    />
  );
}