import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/how-to-download-instagram-reels";
const TITLE = "How to Download Instagram Reels in HD (2026) — SnapTok";
const DESC = "Download any Instagram Reel as HD MP4 — no app, no signup. Works on iPhone, Android, Mac and Windows. Step-by-step guide.";
const STEPS = [
  { title: "Copy the Reel link", body: "Open the Instagram Reel, tap the three-dot menu or paper-plane icon, choose Copy Link." },
  { title: "Open snaptok.org/instagram-downloader", body: "Open the SnapTok Instagram downloader in your browser." },
  { title: "Paste and download HD", body: "Paste the URL, tap Download. The HD MP4 saves directly to your device." },
];
const FAQS = [
  { q: "How do I download an Instagram Reel?", a: "Copy the Reel link from Instagram, paste it into snaptok.org/instagram-downloader, and tap Download. The Reel saves as a clean HD MP4 — no watermark added, no signup." },
  { q: "Can I download Instagram Reels on iPhone?", a: "Yes. Use Safari, paste the Reel link into SnapTok and tap Download. Choose Save to Photos to push it into your camera roll." },
  { q: "Does SnapTok work for private Reels?", a: "No. Only public Instagram content is supported. Private accounts and close-friends Stories are not." },
  { q: "Is there a watermark on downloaded Reels?", a: "No. SnapTok returns the original stream — no SnapTok branding, no Instagram overlay added by us." },
];

export const Route = createFileRoute("/faq/how-to-download-instagram-reels")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "How to download Instagram Reels", url: URL },
    ],
    steps: STEPS, faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "How to download Instagram Reels" }]}
      h1="How to download Instagram Reels"
      intro="Copy the Reel link, paste it into snaptok.org/instagram-downloader, tap Download. The HD MP4 saves to your iPhone, Android, Mac or PC in seconds — no app, no signup."
      sections={[{ h2: "Step-by-step", steps: STEPS }]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/instagram-downloader", label: "Open the Instagram Downloader" },
        { to: "/reels-downloader", label: "Reels Downloader" },
        { to: "/story-downloader", label: "Instagram Story Downloader" },
      ]}
    />
  );
}