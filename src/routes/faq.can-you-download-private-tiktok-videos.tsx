import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/can-you-download-private-tiktok-videos";
const TITLE = "Can You Download Private TikTok Videos? (Honest 2026 Answer)";
const DESC = "No third-party tool can download private TikTok videos. Here is what actually works, what the scam sites are lying about, and safe alternatives.";
const FAQS = [
  { q: "Can I download a private TikTok video?", a: "No. Private TikTok videos are only visible to approved followers inside the app. No third-party downloader, including SnapTok, can access them — the video URL is not publicly reachable." },
  { q: "What about 'private TikTok downloader' sites?", a: "They are scams. Any site claiming to download private TikToks will ask for your login, install malware, or waste your time on fake captchas — do not trust them." },
  { q: "Can I download a friends-only TikTok?", a: "Only if the creator makes the video public or Friends-only and you are approved. Ask them to share it directly or make it public temporarily." },
  { q: "Can the creator see if I try to download their private video?", a: "You cannot download it, so the question is moot — but even for public downloads TikTok sends no notification." },
  { q: "What is a safe alternative?", a: "For any public TikTok, paste the link into SnapTok and get an HD MP4 with no watermark in 2 seconds — 100% free, no login." },
];

export const Route = createFileRoute("/faq/can-you-download-private-tiktok-videos")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "FAQ", url: "https://www.snaptok.org/faq" },
      { name: "Download private TikTok videos", url: URL },
    ],
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "FAQ", to: "/faq" }, { label: "Private TikTok videos" }]}
      h1="Can you download private TikTok videos?"
      intro="Short answer: no. No third-party tool — including SnapTok — can download a private TikTok video. Private videos live behind TikTok's authenticated API and are only served to the creator's approved followers inside the app."
      sections={[
        { h2: "Why no downloader can access private TikToks", list: [
          "Private videos have no public URL — they never appear in the standard video feed",
          "TikTok's servers reject unauthenticated requests for private content",
          "Even the official TikTok Save button is disabled for private videos when the creator turns downloads off",
        ] },
        { h2: "Avoid these red-flag 'private downloader' scams", list: [
          "Sites asking for your TikTok username and password — never enter them",
          "Extensions demanding full account access",
          "Endless captchas or 'human verification' walls",
          "Downloads that redirect to APK installers or PDF viewers",
        ] },
        { h2: "What you can do instead", list: [
          "Ask the creator to share the video directly through TikTok DM",
          "Ask them to make the video public briefly, then use SnapTok",
          "Screen record on your own device if the creator has approved you as a follower",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Download public TikTok videos" },
        { to: "/is-snaptok-safe", label: "Is SnapTok safe?" },
        { to: "/blog/how-to-download-private-instagram-videos", label: "Private Instagram videos — the same rules apply" },
      ]}
    />
  );
}