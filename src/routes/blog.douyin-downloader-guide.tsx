import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/douyin-downloader-guide";
const TITLE = "Douyin Downloader — How to Download Douyin Videos Free (2026)";
const DESC = "Download Douyin videos in HD without an account. This 2026 guide explains the easiest way to save Douyin (Chinese TikTok) videos from outside China.";
const STEPS = [
  { title: "Get the Douyin video link", body: "In the Douyin app tap Share → 复制链接 (Copy Link), or open the video on douyin.com in a browser and copy the URL." },
  { title: "Open snaptok.org", body: "SnapTok's universal extractor accepts Douyin (douyin.com / v.douyin.com) links." },
  { title: "Paste and tap Download HD", body: "The video saves in MP4 format at original resolution — usually 1080p — without watermark." },
];
const FAQS = [
  { q: "What is Douyin?", a: "Douyin is the Chinese version of TikTok, also owned by ByteDance. Same parent company, separate apps and content libraries." },
  { q: "Can I download Douyin videos outside of China?", a: "Yes. Web extractors like SnapTok work globally — you don't need a VPN or a Chinese phone number to download Douyin content." },
  { q: "Do I need a Douyin account?", a: "No. SnapTok works with the public video URL — no login, no signup required." },
  { q: "What quality do I get?", a: "Douyin uploads at up to 1080p. SnapTok serves the original resolution Douyin's player streams — typically watermark-free in MP4 format." },
  { q: "Why does the Douyin app block downloads in some regions?", a: "Douyin restricts certain content geographically. A third-party extractor that fetches via the public web URL bypasses that restriction without violating account terms." },
];

export const Route = createFileRoute("/blog/douyin-downloader-guide")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: TITLE,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Douyin downloader guide", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Douyin downloader" }]}
      h1="Douyin downloader — save Douyin videos free in HD"
      intro="Douyin (抖音) is the original Chinese TikTok with a totally separate content library. This guide shows the fastest way to download Douyin videos worldwide — no app, no VPN, no account."
      sections={[
        { h2: "Douyin vs TikTok — what's the difference?", body: <p>Douyin and TikTok are both owned by ByteDance, but they're separate apps with separate libraries. Douyin operates inside mainland China, has its own creators, e-commerce integrations, and longer video format. Most TikTok downloaders don't support Douyin URLs — SnapTok's universal extractor does.</p> },
        { h2: "Step by step guide", steps: STEPS },
        { h2: "Supported Douyin URL formats", list: [
          "https://www.douyin.com/video/xxxxxxxx",
          "https://v.douyin.com/xxxxxx (short share links)",
          "Long links with utm parameters (auto-cleaned)",
        ] },
        { h2: "Why use a Douyin downloader?", list: [
          "Save Douyin-exclusive viral videos for archive or reference",
          "Re-share Douyin content to YouTube Shorts or Instagram Reels (with credit)",
          "Translate and subtitle Chinese-language content offline",
          "Build research collections for trend tracking",
        ] },
        { h2: "Quality and watermark", body: <p>Douyin embeds a small watermark with the user's Douyin ID in the bottom corner. SnapTok serves the source MP4 — for most videos this is the clean upload without watermark. A small subset of videos have the watermark baked into the encode at upload time and cannot be removed by any tool.</p> },
        { h2: "Troubleshooting", body: <p>If a link fails, paste the URL into an incognito browser first. Some Douyin content is geo-restricted at the URL level — if it doesn't load in your browser, no extractor can fetch it. Try copying the link again from the Douyin app's share menu rather than from a screenshot OCR.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Video Downloader" },
        { to: "/", label: "All-in-one Video Downloader" },
        { to: "/blog/tiktok-saver-best-tools", label: "Best TikTok Saver Tools" },
      ]}
    />
  );
}