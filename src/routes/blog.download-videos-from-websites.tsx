import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-videos-from-websites";
const TITLE = "How to Download Videos from Any Website (2026 Guide)";
const DESC = "Download videos from any website — TikTok, Instagram, YouTube, Facebook, X, Reddit, Pinterest, Vimeo, Dailymotion and 100+ more. Free, no app.";

const STEPS = [
  { title: "Copy the video page URL", body: "Open the website and copy the video's page URL from the address bar." },
  { title: "Open snaptok.org", body: "Open snaptok.org in any browser." },
  { title: "Paste the URL", body: "Paste the link into the box at the top of the page." },
  { title: "Tap Download", body: "SnapTok detects the platform and returns the video — pick MP4 or MP3 and save to your device." },
];

const FAQS = [
  { q: "Which websites does SnapTok support?", a: "TikTok, Instagram, YouTube, Facebook, X (Twitter), Pinterest, Reddit, Vimeo, Dailymotion, Twitch, LinkedIn, Snapchat, Threads, SoundCloud, Spotify, Douyin and 100+ more via our universal extractor." },
  { q: "Can I download videos from any website?", a: "Most major social and video sites work. Sites that aggressively DRM-protect their streams (Netflix, Disney+, paid content) do not work — that's intentional." },
  { q: "Do I need an app?", a: "No. SnapTok runs entirely in your browser — no install, no signup." },
  { q: "Is it safe?", a: "Yes. SnapTok never asks for your login, never stores your URLs, and never injects malware. We use HTTPS for every request." },
  { q: "Is it free?", a: "Yes — completely free with no daily limit." },
];

export const Route = createFileRoute("/blog/download-videos-from-websites")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download Videos from Websites" }]}
      h1="How to Download Videos from Any Website"
      intro="One paste-and-download tool for 100+ sites — TikTok, Instagram, YouTube, Facebook, X, Reddit, Pinterest, Vimeo, Dailymotion, Twitch and more. Free, no app, no signup."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Supported platforms", list: [
          "Social — TikTok, Instagram, Facebook, X (Twitter), Pinterest, Snapchat, Threads, LinkedIn, Reddit",
          "Video — YouTube, YouTube Shorts, Vimeo, Dailymotion, Twitch",
          "Audio — SoundCloud, Spotify, MP3 extraction from any video",
          "Other — Douyin, Bilibili, RedGifs and 100+ via universal extractor",
        ] },
        { h2: "Why a single tool beats per-site downloaders", body: <p>One paste-and-go interface, one set of bookmarks, one Save flow on iPhone or Android — no need to learn five different tools or hunt for the right downloader for each site.</p> },
        { h2: "What about social media videos specifically?", body: <p>The big social platforms all have their own optimized SnapTok page — <a className="underline" href="/tiktok-downloader">TikTok</a>, <a className="underline" href="/instagram-downloader">Instagram</a>, <a className="underline" href="/facebook-video-downloader">Facebook</a>, <a className="underline" href="/twitter-video-downloader">X</a>, <a className="underline" href="/pinterest-downloader">Pinterest</a>, <a className="underline" href="/reddit-video-downloader">Reddit</a>.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/", label: "Universal Video Downloader" },
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/youtube-downloader", label: "YouTube Downloader" },
        { to: "/instagram-downloader", label: "Instagram Downloader" },
      ]}
    />
  );
}