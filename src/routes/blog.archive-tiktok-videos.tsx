import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/archive-tiktok-videos";
const TITLE = "How to Archive TikTok Videos (Before They're Deleted) — 2026";
const DESC = "Back up TikTok videos before they disappear. Step-by-step archive guide for creators and fans — works on iPhone, Android and desktop.";
const STEPS = [
  { title: "List the videos to archive", body: "Open your profile (or someone else's) and copy each video link, or paste the profile URL into a bulk tool." },
  { title: "Download with SnapTok", body: "Use snaptok.org for single videos or snaptok.org/bulk-video-downloader for whole profiles. All files come back as clean HD MP4." },
  { title: "Store the files safely", body: "Save to an external drive, iCloud, Google Drive, or Dropbox. Add captions or notes so you can find them later." },
];
const FAQS = [
  { q: "Why archive TikTok videos?", a: "Accounts get banned, videos get removed, and TikTok itself has been threatened with bans in multiple countries. Archives protect your content." },
  { q: "Can I archive someone else's videos?", a: "Yes for personal use. Do not reupload without the creator's permission." },
  { q: "Does archiving save the metadata too?", a: "SnapTok saves the MP4 and audio. Captions and comments require manual export — open the post and copy them." },
  { q: "How much storage do I need?", a: "Most TikToks are 5-15 MB. 100 videos ≈ 1 GB; 1,000 videos ≈ 10 GB." },
];

export const Route = createFileRoute("/blog/archive-tiktok-videos")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to archive TikTok videos",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Archive TikTok videos", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Archive TikTok videos" }]}
      h1="How to archive TikTok videos before they're deleted"
      intro="Videos vanish — accounts get banned, takedowns happen, and TikTok itself isn't guaranteed to be around forever. Here's how to build a clean personal archive."
      sections={[
        { h2: "The 3-step method", steps: STEPS },
        { h2: "Recommended folder structure", list: [
          "/TikTok-Archive/@username/YYYY-MM-DD-caption.mp4",
          "/TikTok-Archive/@username/audio/ (MP3 extracts)",
          "/TikTok-Archive/INDEX.csv (link, date, caption)",
        ] },
        { h2: "Don't rely on TikTok's own download", body: <p>The in-app Save Video adds a watermark, re-encodes the file, and skips audio in some regions. Use <a href="/tiktok-downloader" className="text-primary underline">SnapTok</a> for clean source MP4s instead.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/bulk-video-downloader", label: "Bulk TikTok Downloader" },
        { to: "/blog/tiktok-bulk-download-guide", label: "Bulk download guide" },
      ]}
    />
  );
}
