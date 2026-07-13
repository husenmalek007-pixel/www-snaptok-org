export interface Guide {
  to: string;
  title: string;
  desc: string;
}

// Curated links to canonical (post-consolidation) blog guides.
// Used for internal linking from home + downloader pages to lift crawl
// priority on the pages that receive redirected link equity.
export const RELATED_GUIDES_BY_PLATFORM: Record<string, Guide[]> = {
  tiktok: [
    {
      to: "/blog/how-to-download-tiktok-videos-without-watermark-2026",
      title: "How to download TikTok videos without watermark (2026)",
      desc: "Step-by-step HD MP4 saves on iPhone, Android and desktop.",
    },
    {
      to: "/blog/best-tiktok-downloader-2026",
      title: "Best TikTok downloader in 2026",
      desc: "Side-by-side ranking of the top free TikTok savers.",
    },
    {
      to: "/blog/how-to-save-tiktok-videos",
      title: "How to save TikTok videos to your camera roll",
      desc: "The fastest way to keep TikToks offline, watermark-free.",
    },
    {
      to: "/blog/tiktok-to-mp3-converter-free-2026",
      title: "TikTok to MP3 — free audio converter guide",
      desc: "Rip the sound from any public TikTok in one click.",
    },
    {
      to: "/blog/tiktok-story-downloader-guide",
      title: "TikTok Story downloader guide",
      desc: "Save Stories anonymously before they expire.",
    },
    {
      to: "/blog/ssstik-alternative-free-tiktok-downloader",
      title: "The best ssstik alternative in 2026",
      desc: "Why creators are switching to SnapTok.",
    },
    {
      to: "/blog/tiktok-caption-copy-guide",
      title: "How to copy any TikTok caption or link",
      desc: "Grab captions, hashtags and share URLs cleanly.",
    },
  ],
  instagram: [
    {
      to: "/blog/download-videos-from-websites",
      title: "How to download videos from any website",
      desc: "The universal playbook — Reels, posts, Stories and more.",
    },
    {
      to: "/blog/how-to-save-tiktok-videos",
      title: "Saving short-form video to your phone",
      desc: "Works for Reels, TikToks and Shorts alike.",
    },
    {
      to: "/blog/tiktok-story-downloader-guide",
      title: "Story downloader guide",
      desc: "Same technique works for Instagram Stories.",
    },
  ],
  facebook: [
    {
      to: "/blog/download-videos-from-websites",
      title: "How to download videos from any website",
      desc: "Covers Facebook videos, Reels and Watch clips.",
    },
    {
      to: "/blog/how-to-save-tiktok-videos",
      title: "Saving short-form video to your phone",
      desc: "The same flow works for Facebook Reels.",
    },
  ],
  twitter: [
    {
      to: "/blog/download-videos-from-websites",
      title: "How to download videos from any website",
      desc: "X (Twitter) videos and GIFs included.",
    },
    {
      to: "/blog/tiktok-caption-copy-guide",
      title: "How to copy captions and links",
      desc: "Works for X posts and quote tweets.",
    },
  ],
  pinterest: [
    {
      to: "/blog/download-videos-from-websites",
      title: "How to download videos from any website",
      desc: "Pinterest pins, idea pins and videos.",
    },
    {
      to: "/blog/download-youtube-videos-free",
      title: "How to download YouTube videos for free",
      desc: "For the Pinterest → YouTube pipeline.",
    },
  ],
  youtube: [
    {
      to: "/blog/download-youtube-videos-free",
      title: "How to download YouTube videos for free",
      desc: "The complete 2026 guide — Shorts, videos and playlists.",
    },
    {
      to: "/blog/download-videos-from-websites",
      title: "How to download videos from any website",
      desc: "The universal method that also works on YouTube.",
    },
    {
      to: "/blog/tiktok-to-mp3-converter-free-2026",
      title: "Video to MP3 — free audio converter",
      desc: "Same trick works for YouTube audio.",
    },
  ],
};

// Featured guides for the home page — one canonical per topic cluster.
export const HOME_FEATURED_GUIDES: Guide[] = [
  {
    to: "/blog/how-to-download-tiktok-videos-without-watermark-2026",
    title: "TikTok without watermark (2026)",
    desc: "The definitive guide to watermark-free HD downloads.",
  },
  {
    to: "/blog/best-tiktok-downloader-2026",
    title: "Best TikTok downloader 2026",
    desc: "Ranked comparison of the top free tools.",
  },
  {
    to: "/blog/how-to-save-tiktok-videos",
    title: "Save TikToks to camera roll",
    desc: "iPhone + Android walkthrough in under 30 seconds.",
  },
  {
    to: "/blog/tiktok-to-mp3-converter-free-2026",
    title: "TikTok to MP3",
    desc: "Convert any public TikTok to a clean MP3.",
  },
  {
    to: "/blog/tiktok-story-downloader-guide",
    title: "TikTok Story downloader",
    desc: "Save expiring Stories anonymously.",
  },
  {
    to: "/blog/ssstik-alternative-free-tiktok-downloader",
    title: "Best ssstik alternative",
    desc: "Faster, cleaner, no popups.",
  },
  {
    to: "/blog/download-youtube-videos-free",
    title: "YouTube video downloader guide",
    desc: "Shorts, standard videos and audio.",
  },
  {
    to: "/blog/download-videos-from-websites",
    title: "Download videos from any website",
    desc: "The universal saver playbook.",
  },
  {
    to: "/blog/tiktok-caption-copy-guide",
    title: "Copy any TikTok caption or link",
    desc: "Grab captions and share URLs cleanly.",
  },
];
