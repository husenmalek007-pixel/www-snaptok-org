import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-tiktok-video";
const TITLE = "How to Download TikTok Video (2026 Guide, No Watermark, Free)";
const DESC = "Download any TikTok video in HD MP4 without watermark — free, no app, no signup. Works on iPhone, Android, Mac, Windows. Full step-by-step guide + FAQ.";

const STEPS = [
  { title: "Copy the TikTok video link", body: "On the TikTok app, tap Share → Copy Link. On tiktok.com, copy the URL from the address bar." },
  { title: "Open snaptok.org", body: "Open snaptok.org in any browser on iPhone, Android, Mac, Windows or Chromebook. No app install required." },
  { title: "Paste the link into the box", body: "Paste the TikTok URL into the downloader input on the homepage or on the TikTok Downloader page." },
  { title: "Choose HD MP4 (no watermark)", body: "Tap Download and pick HD MP4 without watermark. MP3 audio and watermarked MP4 are also available." },
  { title: "Save to your device", body: "On iPhone Safari, tap and hold the video → Save to Photos. On Android and desktop, the MP4 saves to your Downloads folder automatically." },
];

const FAQS = [
  { q: "How do I download a TikTok video without the watermark?", a: "Copy the TikTok share link, paste it into snaptok.org, tap Download, and choose HD MP4 without watermark. The clean 1080p MP4 saves to your device in seconds." },
  { q: "Is it free to download TikTok videos?", a: "Yes. SnapTok is 100% free with no signup, no app install, no watermark and no daily download limit." },
  { q: "Can I download TikTok videos on iPhone?", a: "Yes. Open snaptok.org in Safari, paste the TikTok link, tap Download, then tap and hold the video and select Save to Photos to save it to your camera roll." },
  { q: "Can I download TikTok videos on Android?", a: "Yes. Open snaptok.org in Chrome, paste the link and tap Download — the HD MP4 saves to your Downloads folder and appears in Gallery automatically." },
  { q: "Can I download TikTok videos on a PC or Mac?", a: "Yes. Paste the TikTok URL into snaptok.org in any desktop browser and click Download. The MP4 saves to your Downloads folder, ready for CapCut, Premiere or iMovie." },
  { q: "Does downloading a TikTok notify the creator?", a: "No. Downloading a TikTok with SnapTok is completely anonymous — the creator is never notified that you saved the video." },
  { q: "Can I download TikTok videos in HD (1080p)?", a: "Yes. SnapTok returns the highest quality the source offers — usually 1080p HD MP4 — without re-encoding or losing quality." },
  { q: "Can I download only the sound from a TikTok?", a: "Yes. Use the TikTok to MP3 tool to extract just the audio track from any TikTok video as a high-quality MP3 file." },
  { q: "Is it legal to download TikTok videos?", a: "Downloading for personal, offline viewing is generally allowed. Re-uploading or monetizing someone else's TikTok without permission may violate copyright — always credit the original creator." },
];

export const Route = createFileRoute("/blog/how-to-download-tiktok-video")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
      articleHeadline: TITLE,
      steps: STEPS,
      faqs: FAQS,
      breadcrumb: [
        { name: "Home", url: "https://www.snaptok.org/" },
        { name: "Blog", url: "https://www.snaptok.org/blog" },
        { name: TITLE, url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[
        { label: "Home", to: "/" },
        { label: "Blog", to: "/blog" },
        { label: "How to Download TikTok Video" },
      ]}
      h1="How to Download TikTok Video (2026 Guide)"
      intro="Downloading a TikTok video in HD without watermark takes about 10 seconds with snaptok.org — free, no app, no signup. This guide walks through the exact steps on iPhone, Android, Mac and Windows, plus every question people ask before they hit Download."
      showDownloader
      downloaderPlaceholder="Paste any TikTok video link"
      sections={[
        { h2: "The fastest way to download a TikTok video", steps: STEPS },
        {
          h2: "Download TikTok video on iPhone",
          body: (
            <p>
              iPhone Safari does not trigger a file download from a tap, so SnapTok opens the clean MP4 on a new page. Tap and hold the video, choose <strong>Save to Photos</strong>, and the HD file lands in your camera roll instantly. For a full walkthrough see the dedicated <a href="/tiktok-downloader-iphone" className="text-primary underline">TikTok Downloader for iPhone</a> tool.
            </p>
          ),
        },
        {
          h2: "Download TikTok video on Android",
          body: (
            <p>
              On Android, Chrome downloads the MP4 directly — the file appears in your <strong>Downloads</strong> folder and most gallery apps pick it up automatically. Use the <a href="/tiktok-downloader-android" className="text-primary underline">TikTok Downloader for Android</a> page for a one-tap flow.
            </p>
          ),
        },
        {
          h2: "Download TikTok video on PC or Mac",
          body: (
            <p>
              Paste the link into <a href="/tiktok-downloader" className="text-primary underline">snaptok.org</a> in any desktop browser and click Download. The MP4 saves to your Downloads folder — drag it straight into CapCut, Premiere Pro or iMovie to edit.
            </p>
          ),
        },
        {
          h2: "What you can download from a TikTok link",
          list: [
            "HD MP4 video without watermark (up to 1080p)",
            "Original watermarked MP4 (for creator credit)",
            "MP3 audio only — full-quality sound extraction",
            "Photo carousels and slideshow images",
            "Video captions and cover thumbnail",
          ],
        },
        {
          h2: "Related SnapTok tools",
          body: (
            <ul className="list-disc space-y-2 pl-6">
              <li><a href="/tiktok-downloader" className="text-primary underline">TikTok Downloader</a> — main HD, no-watermark tool</li>
              <li><a href="/tiktok-video-downloader-hd" className="text-primary underline">TikTok Video Downloader HD</a> — force 1080p output</li>
              <li><a href="/tiktok-to-mp3" className="text-primary underline">TikTok to MP3</a> — extract audio only</li>
              <li><a href="/tiktok-slideshow-downloader" className="text-primary underline">TikTok Slideshow Downloader</a> — photo carousels</li>
              <li><a href="/tiktok-caption-downloader" className="text-primary underline">TikTok Caption Downloader</a> — copy captions</li>
              <li><a href="/tiktok-thumbnail-downloader" className="text-primary underline">TikTok Thumbnail Downloader</a> — cover image</li>
            </ul>
          ),
        },
        {
          h2: "Tips for higher-quality downloads",
          list: [
            "Always copy the Share link from TikTok (not a screenshot URL) — it contains the video ID SnapTok needs to fetch the source file.",
            "Public videos download in the best quality the creator uploaded. Private accounts cannot be downloaded — that would violate TikTok's privacy rules.",
            "If a video looks lower resolution, the creator uploaded it at that quality. SnapTok never re-encodes or downgrades the source.",
            "For bulk saving, use the Bulk Video Downloader to queue many links at once.",
          ],
        },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader (HD, no watermark)" },
        { to: "/tiktok-downloader-iphone", label: "TikTok Downloader for iPhone" },
        { to: "/tiktok-downloader-android", label: "TikTok Downloader for Android" },
        { to: "/tiktok-to-mp3", label: "TikTok to MP3 Converter" },
        { to: "/tiktok-video-downloader-hd", label: "TikTok Video Downloader HD (1080p)" },
        { to: "/bulk-video-downloader", label: "Bulk TikTok Video Downloader" },
      ]}
    />
  );
}