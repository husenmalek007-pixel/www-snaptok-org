import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/tiktok-caption-copy-guide";
const TITLE = "How to Copy TikTok Captions — 3 Methods That Work in 2026";
const DESC = "TikTok blocks text selection in captions. Here are 3 reliable methods to copy any TikTok caption — including hashtags and emojis — in 2026.";
const STEPS = [
  { title: "Open the TikTok video", body: "Tap the video in the TikTok app or open it in a browser at tiktok.com." },
  { title: "Tap Share → Copy Link", body: "This copies the video URL — the easiest way to get to the caption text." },
  { title: "Open snaptok.org and paste the link", body: "SnapTok's video info panel displays the full caption with hashtags, ready to copy with one tap." },
];
const FAQS = [
  { q: "Why can't I copy TikTok captions directly?", a: "TikTok intentionally disables text selection in the app to keep you engaged and prevent caption scraping. The desktop website allows partial copying but breaks on long captions." },
  { q: "How do I copy a TikTok caption with hashtags?", a: "Paste the TikTok URL into snaptok.org. The full caption — including every hashtag and emoji — shows in the video info panel, ready to copy in one tap." },
  { q: "Can I copy captions from someone else's TikTok?", a: "Yes — captions are public metadata. Just make sure you credit the original creator if you reuse the text in your own content." },
  { q: "Does this work on iPhone?", a: "Yes. snaptok.org works in Safari. Tap and hold the caption text to use the standard iOS copy menu." },
  { q: "What about copying TikTok comments?", a: "Comments can be copied directly in the TikTok app by long-pressing them. Only the caption is blocked." },
];

export const Route = createFileRoute("/blog/tiktok-caption-copy-guide")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: TITLE,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Copy TikTok caption guide", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Copy TikTok caption" }]}
      h1="How to copy TikTok captions — 3 methods that work in 2026"
      intro="TikTok blocks copy-paste on captions inside the app. Here are three reliable workarounds that get you the full caption — hashtags, emojis, line breaks — in seconds."
      sections={[
        { h2: "Why TikTok blocks caption copying", body: <p>TikTok disables long-press text selection on captions in its mobile app to maximise engagement (you stay watching instead of copying) and to make caption scraping harder. The desktop site allows selection but trips up on long captions, hashtag clusters, and special characters.</p> },
        { h2: "Method 1 — SnapTok video info (recommended)", steps: STEPS },
        { h2: "Method 2 — Desktop browser", list: [
          "Open tiktok.com on a desktop browser",
          "Navigate to the video — the caption appears below it",
          "Click and drag to select the text, then Ctrl+C / Cmd+C",
          "Works best for short captions; long ones often break on selection",
        ] },
        { h2: "Method 3 — Screenshot OCR", body: <p>If methods 1 and 2 fail, take a screenshot of the caption and run it through any OCR tool (Apple's built-in Live Text, Google Lens, etc.). Accuracy is high for plain text but emojis often come through as boxes.</p> },
        { h2: "Common use cases", list: [
          "Reposting credit lines on Instagram or Twitter/X",
          "Hashtag research (copying hashtag clusters from top-performing videos)",
          "Translation (paste into a translator app)",
          "Saving caption inspiration for your own content",
          "Building a swipe file of viral hooks",
        ] },
        { h2: "Why SnapTok is the easiest method", body: <p>SnapTok parses the caption directly from TikTok's public video metadata — same source as the official API. You get the exact text TikTok stores, including every hashtag, mention, and emoji, with proper line breaks preserved. One tap, full caption, zero OCR errors.</p> },
        { h2: "Ethics of copying captions", body: <p>Captions are public, but the creator wrote them. Always credit when reposting word-for-word, and consider rewording for your own context rather than copying verbatim. Hashtag research is fair game and a standard creator practice.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Video Downloader" },
        { to: "/tiktok-profile-downloader", label: "TikTok Profile Downloader" },
      ]}
    />
  );
}