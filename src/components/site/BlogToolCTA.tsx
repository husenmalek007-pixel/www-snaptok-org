import { Link } from "@tanstack/react-router";

type Topic = "tiktok" | "instagram" | "facebook" | "twitter" | "pinterest" | "generic";

const CTAS: Record<Topic, { to: string; label: string; body: string }> = {
  tiktok: {
    to: "/tiktok-downloader",
    label: "TikTok downloader without watermark",
    body: "Need to save the videos from this guide? Use our free",
  },
  instagram: {
    to: "/instagram-downloader",
    label: "Instagram Reels downloader",
    body: "To save the Reels mentioned below, try our free",
  },
  facebook: {
    to: "/facebook-video-downloader",
    label: "Facebook video downloader",
    body: "Save the Facebook clips in this article with our",
  },
  twitter: {
    to: "/twitter-video-downloader",
    label: "X (Twitter) video downloader",
    body: "Download the tweets and clips from this post with our",
  },
  pinterest: {
    to: "/pinterest-downloader",
    label: "Pinterest video downloader",
    body: "Save any Pin or Pinterest video with our",
  },
  generic: {
    to: "/",
    label: "SnapTok video downloader",
    body: "Save any video from TikTok, Instagram, Facebook, X and Pinterest with our free",
  },
};

function inferTopic(category: string | null | undefined, title: string): Topic {
  const c = `${category ?? ""} ${title}`.toLowerCase();
  if (c.includes("tiktok")) return "tiktok";
  if (c.includes("instagram") || c.includes("reel") || c.includes(" ig ") || c.startsWith("ig ")) return "instagram";
  if (c.includes("facebook")) return "facebook";
  if (c.includes("twitter") || c.includes(" x ") || c.startsWith("x ")) return "twitter";
  if (c.includes("pinterest")) return "pinterest";
  return "generic";
}

export function BlogToolCTA({ category, title }: { category?: string | null; title: string }) {
  const cta = CTAS[inferTopic(category, title)];
  return (
    <aside className="my-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
      <p>
        {cta.body}{" "}
        <Link to={cta.to} className="font-semibold text-primary underline-offset-4 hover:underline">
          {cta.label}
        </Link>
        {" "}— no signup, no app, free.
      </p>
    </aside>
  );
}