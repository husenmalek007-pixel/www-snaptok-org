import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/copy-tiktok-video-link";
const TITLE = "How to Copy a TikTok Video Link (and What Copy Link Does)";
const DESC = "How to copy a TikTok video link on iPhone, Android and desktop — and exactly what 'Copy Link' does. Then use the link to download HD MP4 free.";

const STEPS = [
  { title: "Open the video", body: "Tap the TikTok video in the app, or open it on tiktok.com in your browser." },
  { title: "Tap Share", body: "Tap the arrow icon on the right side of the video to open the share sheet." },
  { title: "Tap Copy Link", body: "Tap Copy Link — the URL is copied to your clipboard. On desktop, just copy from the address bar." },
  { title: "Paste it anywhere", body: "Paste the link into a message, a notes app, or into snaptok.org to download HD MP4 without watermark." },
];

const FAQS = [
  { q: "What does Copy Link do on TikTok?", a: "It copies the video's public URL (something like vm.tiktok.com/ABCxyz/ or tiktok.com/@user/video/123…) to your clipboard so you can share or paste it elsewhere. The creator is not notified." },
  { q: "Does the creator know I copied their TikTok link?", a: "No. Copying a link is fully anonymous — TikTok does not notify the creator." },
  { q: "Why is the Copy Link option missing?", a: "If the creator disabled sharing in their privacy settings, Copy Link is hidden. The video link can still be grabbed from the URL bar on tiktok.com." },
  { q: "How do I download a video after copying the link?", a: "Paste the link into snaptok.org, tap Download, choose HD MP4 — the file saves in 1–2 seconds." },
  { q: "Does Copy Link work on private TikToks?", a: "Yes for followers — they can copy and share the link, though it is only accessible to other followers of that private account." },
];

export const Route = createFileRoute("/blog/copy-tiktok-video-link")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Copy TikTok Video Link" }]}
      h1="How to Copy a TikTok Video Link"
      intro="Copying a TikTok video link takes one tap — and unlocks downloading, sharing and reposting. Here is exactly how Copy Link works in the TikTok app and on the web."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "What Copy Link actually does", body: <p>Copy Link puts the public URL of that TikTok video onto your clipboard. The URL looks like <code>https://vm.tiktok.com/AbCdE/</code> on mobile shares, or <code>https://www.tiktok.com/@username/video/1234567890</code> on desktop. Either format opens the same video and works with snaptok.org.</p> },
        { h2: "Copy on iPhone vs Android vs desktop", list: [
          "iPhone — Share arrow → Copy Link (clipboard auto-clears after 60s in iOS 16+)",
          "Android — Share arrow → Copy Link (stays in clipboard until overwritten)",
          "Desktop — Highlight URL in address bar → Cmd/Ctrl + C",
        ] },
        { h2: "Use the link to download HD MP4", body: <p>Once the link is in your clipboard, head to <a className="underline" href="/">snaptok.org</a>, paste, and tap Download. Pick HD MP4 without watermark — the clean 1080p file saves in under 2 seconds.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/blog/how-to-save-tiktok-videos", label: "How to Save TikTok Videos" },
        { to: "/blog/does-tiktok-notify-downloads", label: "Does TikTok notify downloads?" },
      ]}
    />
  );
}