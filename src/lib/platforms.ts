export type PlatformSlug =
  | "tiktok"
  | "instagram"
  | "facebook"
  | "twitter"
  | "pinterest"
  | "reels"
  | "story"
  | "photo";

export interface PlatformConfig {
  slug: PlatformSlug;
  path: string;
  brand: string;
  name: string;
  shortName: string;
  tagline: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  urlExample: string;
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const PLATFORMS: PlatformConfig[] = [
  {
    slug: "tiktok",
    path: "/tiktok-downloader",
    brand: "TikTok",
    name: "TikTok Downloader",
    shortName: "TikTok",
    tagline: "Download TikTok videos in HD — no watermark, no app, free.",
    title: "TikTok Downloader — HD, No Watermark | SnapTok",
    ogTitle: "TikTok Downloader — HD, No Watermark",
    description:
      "Free online TikTok downloader. Paste any TikTok URL and save videos in HD MP4 or extract MP3 audio — fast, watermark-free, no signup.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    features: [
      { title: "HD, no watermark", body: "Save TikTok videos in original HD MP4 quality without the TikTok logo." },
      { title: "MP3 audio", body: "Extract just the audio from any TikTok clip as a clean MP3 file." },
      { title: "Any device", body: "Works on iPhone, Android, Mac, Windows — no app, no extension." },
      { title: "Unlimited & free", body: "No daily caps, no account, no email required. Always free." },
    ],
    steps: [
      { title: "Copy the TikTok link", body: "Open TikTok, tap Share on any video and choose Copy Link." },
      { title: "Paste it here", body: "Paste the URL into the box at the top of this page." },
      { title: "Download", body: "Pick HD video or MP3 audio and save to your device." },
    ],
    faqs: [
      { q: "Is the TikTok downloader free?", a: "Yes. SnapTok is 100% free, with no signup or download limit." },
      { q: "Will videos have the TikTok watermark?", a: "No. Downloads are saved in clean HD MP4 without the watermark overlay." },
      { q: "Can I download private TikTok videos?", a: "No. Only public videos you have the right to download are supported." },
      { q: "Does it work on iPhone?", a: "Yes. Use Safari, paste the link and save the file to Files or Photos." },
    ],
  },
  {
    slug: "instagram",
    path: "/instagram-downloader",
    brand: "Instagram",
    name: "Instagram Downloader",
    shortName: "Instagram",
    tagline: "Download Instagram videos, Reels, photos and IGTV in HD.",
    title: "Instagram Downloader — Reels, Videos & Photos | SnapTok",
    ogTitle: "Instagram Downloader — Reels & Photos",
    description:
      "Free Instagram downloader for videos, Reels, IGTV and photos. Paste any Instagram URL and save in original HD quality — no login required.",
    urlExample: "https://www.instagram.com/p/AbCdEfGhIj/",
    features: [
      { title: "Reels, posts & IGTV", body: "Save any public Instagram video — Reels, feed posts or IGTV — in HD." },
      { title: "Photos in full size", body: "Download single photos or all images from a carousel post at original resolution." },
      { title: "No login needed", body: "We never ask for your Instagram username or password." },
      { title: "Fast & private", body: "Files stream directly from Instagram's CDN to your device." },
    ],
    steps: [
      { title: "Copy the Instagram URL", body: "Tap the three dots on a post or Reel and choose Copy Link." },
      { title: "Paste it above", body: "Drop the link into the input field on this page." },
      { title: "Save the file", body: "Click Download to save the video or photo to your device." },
    ],
    faqs: [
      { q: "Can I download Instagram Reels?", a: "Yes. Paste any public Reel URL to download it as HD MP4." },
      { q: "Do I need to log in to Instagram?", a: "No. We only support public posts, so no login is ever required." },
      { q: "Can I download Stories?", a: "Yes — use our dedicated Story Downloader for Instagram Stories." },
      { q: "Is there a download limit?", a: "No. The Instagram downloader is free and unlimited." },
    ],
  },
  {
    slug: "facebook",
    path: "/facebook-video-downloader",
    brand: "Facebook",
    name: "Facebook Video Downloader",
    shortName: "Facebook",
    tagline: "Download Facebook videos and Reels in HD or SD quality.",
    title: "Facebook Video Downloader — Save FB Videos in HD | SnapTok",
    description:
      "Download Facebook videos, Reels and watch clips in HD or SD. Paste any public Facebook video URL and save the MP4 to your device.",
    urlExample: "https://www.facebook.com/watch/?v=1234567890",
    features: [
      { title: "HD & SD options", body: "Choose between HD MP4 and a smaller SD file depending on your connection." },
      { title: "Reels supported", body: "Works with Facebook Reels, Watch videos and standard feed videos." },
      { title: "No software", body: "Everything runs in the browser — nothing to install." },
      { title: "Works on mobile", body: "Save videos directly on iPhone, Android or tablet." },
    ],
    steps: [
      { title: "Open the Facebook video", body: "Find the video on Facebook and tap the share icon." },
      { title: "Copy the link", body: "Choose Copy Link from the share menu." },
      { title: "Paste & download", body: "Paste it here, pick a quality and save the MP4." },
    ],
    faqs: [
      { q: "Can I download private Facebook videos?", a: "No. Only public videos you have permission to download are supported." },
      { q: "Does it work with Facebook Reels?", a: "Yes. Paste a Reels link the same way as a regular Facebook video." },
      { q: "What format are downloads in?", a: "All Facebook video downloads are saved as standard MP4 files." },
      { q: "Is signup required?", a: "No. The Facebook downloader is free and works without an account." },
    ],
  },
  {
    slug: "twitter",
    path: "/twitter-video-downloader",
    brand: "X / Twitter",
    name: "X (Twitter) Video Downloader",
    shortName: "X / Twitter",
    tagline: "Download videos and GIFs from X (formerly Twitter) in seconds.",
    title: "X (Twitter) Video Downloader — HD MP4 | SnapTok",
    description:
      "Free X / Twitter video downloader. Paste any tweet URL to save videos and GIFs as HD MP4 — no signup, works on any device.",
    urlExample: "https://x.com/username/status/1234567890",
    features: [
      { title: "Videos & GIFs", body: "Save both native tweet videos and GIFs as MP4 files." },
      { title: "Original quality", body: "Downloads keep the highest bitrate the tweet was uploaded with." },
      { title: "Works with x.com & twitter.com", body: "Both URL formats are accepted automatically." },
      { title: "No watermark", body: "Files are saved exactly as the original — no overlay added." },
    ],
    steps: [
      { title: "Open the tweet", body: "Find the tweet that contains the video or GIF you want to save." },
      { title: "Copy the tweet link", body: "Tap the share icon and choose Copy link to Tweet." },
      { title: "Paste & save", body: "Paste the link above and click Download." },
    ],
    faqs: [
      { q: "Does it work with the new x.com URLs?", a: "Yes. Both x.com and twitter.com links are supported." },
      { q: "Can I download tweet GIFs?", a: "Yes. GIFs are saved as MP4 — the same format X uses internally." },
      { q: "Are private tweets supported?", a: "No. Only videos from public tweets can be downloaded." },
      { q: "Is there a quality choice?", a: "We surface the highest quality variant the tweet exposes." },
    ],
  },
  {
    slug: "pinterest",
    path: "/pinterest-downloader",
    brand: "Pinterest",
    name: "Pinterest Downloader",
    shortName: "Pinterest",
    tagline: "Download Pinterest videos, Idea Pins and images in full quality.",
    title: "Pinterest Downloader — Save Pins, Videos & Idea Pins | SnapTok",
    ogTitle: "Pinterest Downloader — Pins & Idea Pins",
    description:
      "Save Pinterest videos, Idea Pins and pin images in original quality. Paste any Pinterest URL — no login, no Pinterest app needed.",
    urlExample: "https://www.pinterest.com/pin/1234567890/",
    features: [
      { title: "Pins & Idea Pins", body: "Download both classic video pins and multi-page Idea Pins." },
      { title: "Full-size images", body: "Saves pin images at the largest resolution Pinterest exposes." },
      { title: "No Pinterest account", body: "You don't need to log in or follow anyone to use it." },
      { title: "Mobile-friendly", body: "Works in any mobile browser, including iOS Safari." },
    ],
    steps: [
      { title: "Open the Pin", body: "Tap any Pin on Pinterest to open its detail view." },
      { title: "Copy the link", body: "Tap the share icon and choose Copy link." },
      { title: "Paste & download", body: "Paste the URL above and save the file." },
    ],
    faqs: [
      { q: "Can I download Pinterest Idea Pins?", a: "Yes. Each page of an Idea Pin can be downloaded individually." },
      { q: "Does it save images at full resolution?", a: "Yes — we always pick the largest variant Pinterest serves." },
      { q: "Is there a Pinterest video downloader app?", a: "No app needed — this site works in any browser." },
      { q: "Do I need a Pinterest account?", a: "No. Public Pins can be downloaded without logging in." },
    ],
  },
  {
    slug: "reels",
    path: "/reels-downloader",
    brand: "Reels",
    name: "Reels Downloader",
    shortName: "Reels",
    tagline: "Download Instagram & Facebook Reels in HD MP4.",
    title: "Reels Downloader — Instagram & Facebook Reels | SnapTok",
    ogTitle: "Reels Downloader — Instagram & Facebook",
    description:
      "Free Reels downloader for Instagram and Facebook. Paste any public Reel URL to save it as HD MP4 — no signup, works on any device.",
    urlExample: "https://www.instagram.com/reel/AbCdEfGhIj/",
    features: [
      { title: "Instagram & Facebook", body: "One tool for both Instagram Reels and Facebook Reels." },
      { title: "HD MP4", body: "Saved at the highest quality the platform makes available." },
      { title: "Audio only", body: "Optionally extract just the Reel's audio as an MP3." },
      { title: "No app required", body: "Works in any browser, on any device, with no install." },
    ],
    steps: [
      { title: "Copy the Reel link", body: "Open the Reel and tap Share → Copy Link." },
      { title: "Paste it here", body: "Drop the URL into the input on this page." },
      { title: "Download", body: "Pick MP4 video or MP3 audio and save it." },
    ],
    faqs: [
      { q: "Does it work for both Instagram and Facebook Reels?", a: "Yes. The same input handles both URL formats." },
      { q: "Can I save the Reel audio only?", a: "Yes. Choose the MP3 option after the Reel loads." },
      { q: "Are private Reels supported?", a: "No. Only public Reels can be downloaded." },
      { q: "Is there a watermark?", a: "Files are saved as the platform serves them, with no extra overlay added." },
    ],
  },
  {
    slug: "story",
    path: "/story-downloader",
    brand: "Stories",
    name: "Story Downloader",
    shortName: "Stories",
    tagline: "Download Instagram and Facebook Stories anonymously.",
    title: "Story Downloader — Instagram & FB Stories | SnapTok",
    description:
      "Anonymous Story downloader for Instagram and Facebook. Paste a public profile or Story URL to save Stories and Highlights as MP4 or JPG.",
    urlExample: "https://www.instagram.com/stories/username/",
    features: [
      { title: "Anonymous viewing", body: "Save Stories without the account owner seeing you in the viewer list." },
      { title: "Stories & Highlights", body: "Works with both 24-hour Stories and saved Highlights." },
      { title: "Video or image", body: "Picks the right format automatically — MP4 for video, JPG for photos." },
      { title: "No login", body: "We never ask for your Instagram or Facebook credentials." },
    ],
    steps: [
      { title: "Find the public profile", body: "Open the public profile whose Stories you want to save." },
      { title: "Copy the profile or Story link", body: "Use the profile URL or a direct Story link." },
      { title: "Paste & download", body: "Paste the link above and save each Story to your device." },
    ],
    faqs: [
      { q: "Can the account owner see I viewed their Story?", a: "No. SnapTok pulls Stories anonymously without registering a view." },
      { q: "Do private accounts work?", a: "No. Only Stories from public accounts can be downloaded." },
      { q: "Can I download Highlights?", a: "Yes. Saved Highlights are supported alongside 24-hour Stories." },
      { q: "Is signup required?", a: "No login, no signup, no email — ever." },
    ],
  },
  {
    slug: "photo",
    path: "/photo-downloader",
    brand: "Photos",
    name: "Photo Downloader",
    shortName: "Photos",
    tagline: "Download photos from Instagram, Pinterest, Facebook and X.",
    title: "Photo Downloader — Instagram, Pinterest & More | SnapTok",
    ogTitle: "Photo Downloader — IG, Pinterest, FB & X",
    description:
      "Universal photo downloader for Instagram, Pinterest, Facebook and X. Paste any public post URL and save images at full resolution.",
    urlExample: "https://www.instagram.com/p/AbCdEfGhIj/",
    features: [
      { title: "Multi-platform", body: "One tool for Instagram, Pinterest, Facebook and X / Twitter photos." },
      { title: "Full resolution", body: "Always saves the largest version of the image the platform exposes." },
      { title: "Carousel support", body: "Download every photo in a multi-image post in one click." },
      { title: "JPG & PNG", body: "Files keep the original format the post was uploaded with." },
    ],
    steps: [
      { title: "Copy the post URL", body: "Open the photo post on any supported platform and copy its link." },
      { title: "Paste the link", body: "Drop it into the input at the top of this page." },
      { title: "Save the image", body: "Right-click or tap and hold to save each photo." },
    ],
    faqs: [
      { q: "Which platforms are supported?", a: "Instagram, Pinterest, Facebook and X (Twitter) public photo posts." },
      { q: "Are carousel posts supported?", a: "Yes — every image in a multi-photo post is extracted." },
      { q: "Does it work with private accounts?", a: "No. Only photos from public posts can be downloaded." },
      { q: "Is there a daily limit?", a: "No. The photo downloader is free and unlimited." },
    ],
  },
];

export const PLATFORMS_BY_SLUG: Record<PlatformSlug, PlatformConfig> = Object.fromEntries(
  PLATFORMS.map((p) => [p.slug, p]),
) as Record<PlatformSlug, PlatformConfig>;