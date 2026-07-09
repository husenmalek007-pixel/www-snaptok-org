import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-twitter-videos";
const TITLE = "How to Download X (Twitter) Videos in HD — SnapTok 2026";
const DESC = "Save any public X (Twitter) video or GIF in HD MP4 — free, no app, works on iPhone, Android and PC.";
const STEPS = [
  { title: "Copy the tweet link", body: "Tap Share on the tweet and choose Copy Link. On desktop, copy the URL from the address bar." },
  { title: "Open snaptok.org/twitter-video-downloader", body: "Visit the SnapTok X video downloader in any browser." },
  { title: "Paste and tap Download HD", body: "Paste the tweet URL. Pick HD MP4 and the video saves to your device." },
];
const FAQS = [
  { q: "How do I save a Twitter / X video?", a: "Copy the tweet URL, paste it into snaptok.org/twitter-video-downloader, tap Download HD. The MP4 saves to your phone or computer." },
  { q: "Does it download X GIFs?", a: "Yes — X serves GIFs as MP4 internally, and SnapTok grabs them in HD." },
  { q: "Do I need an X account?", a: "No. Public tweets do not require any login." },
  { q: "What resolutions are available?", a: "Whatever X served on the original tweet — usually 720p or 1080p MP4." },
];

export const Route = createFileRoute("/blog/how-to-download-twitter-videos")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to download X / Twitter videos",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Download Twitter videos", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download X (Twitter) videos" }]}
      h1="How to download X (Twitter) videos in HD"
      intro="X doesn't offer a Save Video button. SnapTok grabs the HD MP4 in 2 seconds — works for tweets, replies and GIFs."
      sections={[
        { h2: "3-step guide", steps: STEPS },
        { h2: "What works", list: [
          "Tweet videos (HD MP4)",
          "Reply videos and quote-tweet videos",
          "X GIFs (served as MP4)",
          "Spaces audio is NOT supported (live audio only)",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/twitter-video-downloader", label: "X Video Downloader" },
        { to: "/twitter-video-downloader-iphone", label: "X downloader for iPhone" },
        { to: "/twitter-video-downloader-android", label: "X downloader for Android" },
      ]}
    />
  );
}