import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-tiktok-by-username";
const TITLE = "Download TikTok Videos by Username (2026) — Including Old Posts";
const DESC = "Download every TikTok video from a username, including old and archived posts. Free step-by-step guide using SnapTok bulk downloader — no login, no app.";
const STEPS = [
  { title: "Open the creator's profile", body: "In the TikTok app or on tiktok.com, go to @username. Tap the share arrow next to their handle → Copy profile link." },
  { title: "Paste the profile URL into the bulk downloader", body: "Open snaptok.org/bulk-video-downloader and paste the @username profile link." },
  { title: "Choose which videos to download", body: "The tool loads the full public post history. Filter by date, tick 'oldest first' to grab old posts, then download all as a ZIP." },
];
const FAQS = [
  { q: "Can I download every TikTok from a user in one click?", a: "Yes, for public profiles. SnapTok's bulk downloader lists every public video on a @username and lets you download them individually or as a ZIP. Private accounts are not supported." },
  { q: "How do I download OLD TikTok videos by username?", a: "Sort the results by 'Oldest first' in the bulk downloader. Every public post — even from 2019 — is still reachable through TikTok's public API as long as the creator has not deleted it." },
  { q: "What if the creator deleted the video?", a: "Deleted videos are gone from TikTok's servers. No third-party tool can recover them. Archive.org sometimes has a cached preview if the URL was submitted." },
  { q: "Can I download videos from a private TikTok account?", a: "No. Private accounts require follower approval; their videos are never served publicly, so no downloader can access them." },
  { q: "Is there a limit to how many videos I can download?", a: "SnapTok caps a single bulk job at 200 videos to protect TikTok's rate limits. For larger archives, run the job in batches sorted by date." },
  { q: "Will videos come with the TikTok watermark?", a: "No — SnapTok pulls the clean master file, so each video is watermark-free HD MP4." },
];

export const Route = createFileRoute("/blog/download-tiktok-by-username")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Download TikTok videos by username (including old posts)",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Download TikTok by username", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download TikTok by username" }]}
      h1="How to download TikTok videos by username (and grab old posts)"
      intro="Whether you're archiving your own account or saving a creator's full library — including videos from years ago — this is the fastest free way to download every public TikTok on a @username, watermark-free."
      sections={[
        { h2: "3-step username download", steps: STEPS },
        { h2: "How to specifically grab OLD TikTok videos", body: "TikTok hides older posts several scrolls deep, and the mobile app rate-limits scroll-back. A bulk downloader hits the paginated public API directly, so it can pull posts from any date the creator has kept public. Sort by 'Oldest first' to start from their very first upload." },
        { h2: "Common use cases", list: [
          "Backing up your own TikTok before deleting the account",
          "Archiving a friend's or family member's videos",
          "Saving a creator's tutorials for offline viewing",
          "Compiling reference footage for a video edit",
          "Preserving old viral posts before creators clear their profile",
        ] },
        { h2: "What you can NOT do", list: [
          "Download from private accounts",
          "Recover videos the creator has deleted",
          "Bypass region blocks on the creator's country",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/bulk-video-downloader", label: "Bulk TikTok downloader" },
        { to: "/tiktok-profile-downloader", label: "TikTok profile downloader" },
        { to: "/tiktok-downloader", label: "TikTok downloader" },
        { to: "/blog/archive-tiktok-videos", label: "How to archive TikTok videos" },
      ]}
    />
  );
}