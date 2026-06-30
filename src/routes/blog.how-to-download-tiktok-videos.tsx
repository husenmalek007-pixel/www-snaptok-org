import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-tiktok-videos";
const TITLE = "How to Download TikTok Videos from a Link (2026 Guide)";
const DESC = "Download any TikTok video from its link — free, HD MP4, no watermark, no app. Works on iPhone, Android, Mac, PC. Updated for 2026.";

const STEPS = [
  { title: "Copy the TikTok video link", body: "Tap Share → Copy Link on the TikTok app, or copy the URL from tiktok.com." },
  { title: "Go to snaptok.org", body: "Open snaptok.org in any browser." },
  { title: "Paste the link", body: "Paste the link into the box at the top of the page." },
  { title: "Tap Download → HD MP4", body: "Pick HD MP4 without watermark and save the file to your device." },
];

const FAQS = [
  { q: "How do I download a TikTok video from a link?", a: "Paste the link into snaptok.org and tap Download. Select HD MP4 without watermark — the file saves to your device in 1–2 seconds." },
  { q: "Can I download TikTok videos for free?", a: "Yes. snaptok.org is free with no signup, no daily limit and no app install." },
  { q: "What format do downloaded TikToks save as?", a: "MP4 video (the standard TikTok format) or MP3 audio — your choice on the download page." },
  { q: "What is the maximum quality?", a: "SnapTok returns the highest quality TikTok stores — usually 1080p HD — with no re-encoding or compression." },
  { q: "Can I download TikTok videos in bulk?", a: "Yes. Use snaptok.org/bulk-video-downloader and paste up to 20 links at once." },
];

export const Route = createFileRoute("/blog/how-to-download-tiktok-videos")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "How to Download TikTok Videos" }]}
      h1="How to Download TikTok Videos from a Link"
      intro="The fastest way to download a TikTok video from a link is to paste the URL into snaptok.org and pick HD MP4 without watermark. Here is the complete 2026 guide for iPhone, Android and desktop."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Where to find the TikTok video link", body: <p>In the TikTok app, tap the Share arrow on the right side of any video, then tap Copy Link. On tiktok.com, just copy the URL from your browser's address bar. Both formats work in snaptok.org.</p> },
        { h2: "Quality and format options", list: [
          "HD MP4 no watermark — clean 1080p file",
          "HD MP4 with watermark — original TikTok branding",
          "MP3 audio — 128 kbps audio extracted from the video",
        ] },
        { h2: "Bulk downloads", body: <p>If you need to save many videos at once, use <a className="underline" href="/bulk-video-downloader">snaptok.org/bulk-video-downloader</a> — paste up to 20 links in one go.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/bulk-video-downloader", label: "Bulk Downloader" },
        { to: "/tiktok-to-mp4", label: "TikTok to MP4" },
        { to: "/tiktok-video-downloader-hd", label: "TikTok Downloader HD" },
      ]}
    />
  );
}