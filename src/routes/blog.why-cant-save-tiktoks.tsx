import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/why-cant-save-tiktoks";
const TITLE = "Why Can't I Save TikToks Anymore? (2026 Fix)";
const DESC = "If you can't save TikTok videos anymore — the Save Video button is missing or greyed out — here's why, and the simple workaround that still works in 2026.";

const FAQS = [
  { q: "Why is the Save Video button missing on TikTok?", a: "The creator has disabled downloads in their privacy settings, or the video is on a private account. TikTok hides the in-app Save Video option in both cases." },
  { q: "Can I still save a TikTok if the creator disabled downloads?", a: "Yes. The video is still publicly visible, so you can copy the link and paste it into snaptok.org — the download works the same as for any other video." },
  { q: "Is it legal to save a TikTok with downloads disabled?", a: "Personal offline viewing of a publicly visible video is generally fine. Don't republish without the creator's permission." },
  { q: "Why does TikTok say 'unable to save' on iPhone?", a: "Either downloads are disabled by the creator, your iPhone storage is full, or TikTok needs Photos permission. Workaround: use snaptok.org in Safari instead." },
  { q: "Why is my TikTok save quality blurry?", a: "TikTok's in-app save adds a watermark and re-encodes the file at lower bitrate. snaptok.org returns the original 1080p source with no quality loss." },
];

export const Route = createFileRoute("/blog/why-cant-save-tiktoks")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Why Can't I Save TikToks?" }]}
      h1="Why Can't I Save TikToks Anymore?"
      intro="If the in-app Save Video button is missing, greyed out, or shows an 'unable to save' error — here is exactly why TikTok blocks it, and the 10-second workaround that still gets you a clean HD MP4."
      sections={[
        { h2: "Reason 1 — The creator disabled downloads", body: <p>This is the most common reason. TikTok lets creators turn off downloads in their video privacy settings — when they do, the Save Video option disappears from the share sheet for everyone. The video itself is still publicly viewable, so a web tool like snaptok.org can still fetch it.</p> },
        { h2: "Reason 2 — The account is private", body: <p>Private accounts hide download for non-followers. If you can see the video, you can still grab the link and try snaptok.org.</p> },
        { h2: "Reason 3 — Region or device restriction", body: <p>TikTok occasionally restricts downloads by region or device. Snaptok.org runs server-side, so it ignores in-app restrictions.</p> },
        { h2: "The workaround that still works", body: <p>Tap Share → Copy Link on the TikTok video. Open <a className="underline" href="/">snaptok.org</a> in any browser, paste the link, and tap Download. Pick HD MP4 without watermark — saves to your device in 1–2 seconds.</p> },
        { h2: "Bonus — no watermark, higher quality", list: [
          "TikTok in-app save: 720p MP4 with watermark, re-encoded",
          "snaptok.org: original 1080p MP4 without watermark, no re-encode",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/blog/does-tiktok-notify-downloads", label: "Does TikTok notify downloads?" },
        { to: "/blog/how-to-save-tiktok-videos", label: "How to Save TikTok Videos" },
      ]}
    />
  );
}