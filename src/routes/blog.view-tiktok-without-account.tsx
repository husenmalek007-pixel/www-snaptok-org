import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/view-tiktok-without-account";
const TITLE = "How to View TikTok Without an Account (2026)";
const DESC = "Watch TikTok videos and profiles without signing up. Free, anonymous, works on iPhone, Android and desktop — full 2026 guide.";
const STEPS = [
  { title: "Open tiktok.com in your browser", body: "Skip the app. The TikTok website lets you browse any public profile without a login." },
  { title: "Search a username or paste a video URL", body: "Use the search bar or paste a tiktok.com/@user/video/... link directly." },
  { title: "To save what you watch, use SnapTok", body: "Paste any TikTok URL into snaptok.org for a clean HD MP4 — no account, no watermark." },
];
const FAQS = [
  { q: "Can I view TikTok without making an account?", a: "Yes. The web version (tiktok.com) lets anyone watch public videos and profiles without signing up." },
  { q: "Will the creator know I viewed?", a: "No. TikTok only tracks story views for logged-in accounts. Regular video views are anonymous." },
  { q: "Can I see private profiles without an account?", a: "No. Private accounts are gated by TikTok's auth — no website or tool can bypass that." },
  { q: "Can I download videos without an account?", a: "Yes. Tools like SnapTok work entirely with the public URL — no TikTok login required." },
];

export const Route = createFileRoute("/blog/view-tiktok-without-account")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to view TikTok without an account",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "View TikTok without account", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "View TikTok without account" }]}
      h1="How to view TikTok without an account"
      intro="You don't need a TikTok account to watch TikTok. Here's how to browse any public profile, video, or trend anonymously — and save what you like."
      sections={[
        { h2: "The 3-step method", steps: STEPS },
        { h2: "What you can do without an account", list: [
          "Watch any public video",
          "Browse public profiles and follower counts",
          "Search hashtags and trends",
          "Download videos via SnapTok",
        ] },
        { h2: "What requires an account", list: [
          "Liking, commenting, following",
          "Viewing private profiles",
          "Watching stories (auto-marks the viewer list)",
          "Direct messaging",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/blog/download-tiktok-story-anonymously", label: "View TikTok stories anonymously" },
      ]}
    />
  );
}
