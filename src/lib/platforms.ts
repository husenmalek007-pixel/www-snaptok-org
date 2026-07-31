export type PlatformSlug =
  | "tiktok"
  | "instagram"
  | "facebook"
  | "twitter"
  | "pinterest"
  | "reels"
  | "story"
  | "photo"
  | "tiktok-mp3"
  | "tiktok-mp4"
  | "tiktok-hd"
  | "tiktok-caption"
  | "tiktok-story"
  | "bulk"
  | "youtube"
  | "reddit"
  | "soundcloud"
  | "spotify"
  | "twitch"
  | "linkedin"
  | "snapchat"
  | "vimeo"
  | "threads"
  | "dailymotion"
  | "other";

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
  /** 134-167 word self-contained answer block optimized for AI citation. */
  answerBlock?: string;
  /** Extra keyword phrases appended to the meta keywords tag. */
  extraKeywords?: string[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const PLATFORMS: PlatformConfig[] = [
  {
    slug: "tiktok",
    path: "/tiktok-downloader",
    brand: "TikTok",
    name: "TikTok Video Downloader",
    shortName: "TikTok",
    tagline: "Download TikTok videos in HD. No watermark, no app, free.",
    title: "TikTok Video Downloader — HD MP4, No Watermark | SnapTok",
    ogTitle: "TikTok Downloader Without Watermark — HD MP4 Free",
    description:
      "Free TikTok video downloader without watermark. Save HD MP4 in under 2 seconds — no app, no signup. Works on iPhone, Android and desktop.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    extraKeywords: [
      "ssstiktok",
      "sssTikTok",
      "ssstik",
      "ssstik.io",
      "sss tiktok",
      "sstik",
      "sstiktok",
      "tt downloader",
      "tik tok downloader",
      "tiktok saver",
      "tiktok converter",
      "tiktok link downloader",
      "online tiktok downloader",
      "tiktok video downloader hd",
      "tiktok downloader no watermark",
      "tiktok to mp4",
      "tiktok reel downloader",
      "tiktokdownloader",
      "tik sss",
      "snaptik alternative",
    ],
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
    tagline: "Instagram downloader. Download Instagram videos, Reels & photos in HD.",
    title: "Instagram Downloader — HD Videos & Reels | SnapTok",
    ogTitle: "Instagram Downloader — Download Instagram Videos Free",
    description:
      "Free Instagram downloader — save Instagram videos, Reels, IGTV, photos & Stories in HD. No login, no app — works on iPhone, Android & PC.",
    urlExample: "https://www.instagram.com/p/AbCdEfGhIj/",
    extraKeywords: [
      "instagram downloader",
      "download instagram videos",
      "instagram video downloader",
      "instagram video download",
      "download instagram video",
      "insta downloader",
      "ig downloader",
      "instagram reels downloader",
      "download instagram reels",
      "instagram photo downloader",
      "download instagram photos",
      "instagram story downloader",
      "instagram igtv downloader",
      "instagram video downloader hd",
      "online instagram downloader",
      "free instagram downloader",
      "instagram saver",
      "save instagram video",
      "fastdl",
      "fastdl.app",
      "fastdl alternative",
      "instagram to mp4",
      "instagram story viewer",
      "anonymous instagram story viewer",
      "ig story viewer",
      "instagram reels",
      "reels downloader",
      "download reels",
      "instagram photos and igtv in hd",
    ],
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
    title: "Facebook Video Downloader HD | SnapTok",
    description:
      "Free Facebook video downloader — save Facebook videos, Reels and Watch clips as HD or SD MP4. No login, no app, works on any device.",
    urlExample: "https://www.facebook.com/watch/?v=1234567890",
    extraKeywords: [
      "facebook video downloader",
      "download facebook videos",
      "facebook downloader",
      "facebook video download",
      "fb video downloader",
      "facebook reels downloader",
      "facebook watch downloader",
      "save facebook videos",
      "facebook to mp4",
    ],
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
    title: "X (Twitter) Video Downloader — Tweet MP4 & GIF | SnapTok",
    description:
      "Free Twitter / X video downloader — save X (Twitter) videos and tweet GIFs as HD MP4. No signup, works on iPhone, Android, Mac and Windows.",
    urlExample: "https://x.com/username/status/1234567890",
    extraKeywords: [
      "twitter video downloader",
      "x video downloader",
      "download twitter videos",
      "twitter video download",
      "tweet video downloader",
      "twitter gif downloader",
      "save twitter videos",
      "x.com video downloader",
      "twitter to mp4",
    ],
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
    title: "Pinterest Video Downloader HD | SnapTok",
    ogTitle: "Pinterest Downloader — Videos, Pins & Images",
    description:
      "Free Pinterest downloader — save Pinterest videos, Idea Pins and full-resolution photos in HD. No login, no app, works in any browser.",
    urlExample: "https://www.pinterest.com/pin/1234567890/",
    extraKeywords: [
      "pinterest video downloader",
      "download pinterest videos",
      "pinterest downloader",
      "pinterest video download",
      "pinterest image downloader",
      "pinterest idea pin downloader",
      "pin.it downloader",
      "save pinterest videos",
    ],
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
    title: "Reels Downloader for Instagram & Facebook | SnapTok",
    ogTitle: "Reels Downloader — Instagram & Facebook Reels HD",
    description:
      "Free Instagram Reels downloader — save Instagram and Facebook Reels in HD MP4 or extract MP3 audio. No signup, no watermark, no app.",
    urlExample: "https://www.instagram.com/reel/AbCdEfGhIj/",
    extraKeywords: [
      "instagram reels downloader",
      "reels downloader",
      "download instagram reels",
      "instagram reel downloader",
      "facebook reels downloader",
      "reel video downloader",
      "save instagram reels",
      "reels to mp4",
    ],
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
    title: "Story Downloader for Instagram & Facebook | SnapTok",
    description:
      "Anonymous Instagram Story downloader & viewer — save Instagram Stories, Highlights and Facebook Stories as MP4 or JPG. No login required.",
    urlExample: "https://www.instagram.com/stories/username/",
    extraKeywords: [
      "instagram story downloader",
      "instagram story viewer",
      "anonymous instagram story viewer",
      "ig story viewer",
      "instagram stories download",
      "view instagram stories anonymously",
      "download instagram stories",
      "facebook story downloader",
      "instagram highlights downloader",
    ],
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
    title: "Photo Downloader for Social Media | SnapTok",
    ogTitle: "Photo Downloader — Instagram, Pinterest, FB & X",
    description:
      "Free social media photo downloader — save Instagram, Pinterest, Facebook and X photos in full resolution. Carousels supported. No login.",
    urlExample: "https://www.instagram.com/p/AbCdEfGhIj/",
    extraKeywords: [
      "instagram photo downloader",
      "download instagram photos",
      "instagram carousel downloader",
      "photo downloader",
      "social media photo downloader",
      "pinterest image downloader",
      "facebook photo downloader",
      "twitter photo downloader",
    ],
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
  {
    slug: "tiktok-mp3",
    path: "/tiktok-to-mp3",
    brand: "TikTok MP3",
    name: "TikTok to MP3 Converter",
    shortName: "TikTok MP3",
    tagline: "Convert TikTok videos to MP3 audio — free, fast, no signup.",
    title: "TikTok to MP3 — Download TikTok Audio MP3 Free | SnapTok",
    ogTitle: "TikTok to MP3 Converter — Download TikTok Audio",
    description:
      "Convert public TikTok videos to clean MP3 audio online. Save TikTok sounds, songs and voiceovers — no app, no signup, works on iPhone and Android.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    extraKeywords: [
      "tiktok mp3",
      "tiktok to mp3",
      "tik tok to mp3",
      "tiktok mp3 download",
      "tiktok mp3 downloader",
      "tiktok audio downloader",
      "tiktok sound downloader",
      "download tiktok audio",
      "tiktok sound to mp3",
      "save tiktok sound",
      "convert tiktok video to mp3",
      "ssstiktok mp3",
      "ssstiktok download mp3",
    ],
    features: [
      { title: "High-quality MP3", body: "Audio is extracted at the highest bitrate the original TikTok exposes." },
      { title: "Just the sound", body: "Perfect for saving TikTok songs, voiceovers and viral audio clips." },
      { title: "No watermark", body: "Pure audio file — nothing added, nothing missing." },
      { title: "Any device", body: "Works in any browser on iPhone, Android, Mac or Windows." },
    ],
    steps: [
      { title: "Copy the TikTok link", body: "Open TikTok, tap Share on any video and choose Copy Link." },
      { title: "Paste the URL", body: "Drop the link into the input at the top of this page." },
      { title: "Download MP3", body: "Choose the MP3 option and save the audio file to your device." },
    ],
    faqs: [
      { q: "Is TikTok to MP3 free?", a: "Yes — unlimited free conversions with no signup or watermark." },
      { q: "What quality is the MP3?", a: "We extract audio at the highest bitrate TikTok serves for that video." },
      { q: "Can I use it on iPhone?", a: "Yes. Use Safari, paste the link and save the MP3 to Files." },
      { q: "Is it legal to convert TikTok to MP3?", a: "Only convert audio you have the right to use. Respect the creator's copyright." },
    ],
  },
  {
    slug: "tiktok-story",
    path: "/tiktok-story-downloader",
    brand: "TikTok Story",
    name: "TikTok Story Downloader",
    shortName: "TikTok Stories",
    tagline: "Download TikTok Stories anonymously — no login, no trace.",
    title: "TikTok Story Downloader | SnapTok",
    ogTitle: "TikTok Story Downloader — Anonymous & Free",
    description:
      "Free TikTok Story downloader. Save TikTok Stories as MP4 or JPG anonymously — the creator never knows you viewed. No login, no app required.",
    urlExample: "https://www.tiktok.com/@username",
    features: [
      { title: "Anonymous viewing", body: "Save TikTok Stories without appearing in the creator's viewer list." },
      { title: "Video & image", body: "Picks the correct format automatically — MP4 for video, JPG for photos." },
      { title: "HD quality", body: "Files are saved at the highest resolution TikTok serves." },
      { title: "No login", body: "We never ask for your TikTok account or password." },
    ],
    steps: [
      { title: "Copy the TikTok profile link", body: "Open the public profile whose Story you want to save." },
      { title: "Paste it above", body: "Drop the profile URL into the input on this page." },
      { title: "Download the Story", body: "Pick the Story you want and save it to your device." },
    ],
    faqs: [
      { q: "Will the creator know I viewed?", a: "No. Downloads are anonymous — your view is not registered." },
      { q: "Do private TikTok accounts work?", a: "No. Only Stories from public accounts can be downloaded." },
      { q: "Are old Stories supported?", a: "TikTok Stories expire after 24 hours — only currently active Stories can be saved." },
      { q: "Is signup required?", a: "No login, no signup, no email — ever." },
    ],
  },
  {
    slug: "bulk",
    path: "/bulk-video-downloader",
    brand: "Bulk",
    name: "Bulk Video Downloader",
    shortName: "Bulk Download",
    tagline: "Download multiple TikTok, Instagram and Facebook videos at once.",
    title: "Bulk Video Downloader | SnapTok",
    ogTitle: "Bulk Video Downloader — Multi-Link, HD MP4",
    description:
      "Free bulk video downloader for TikTok, Instagram, Facebook, X and Pinterest. Paste multiple links, save them all in HD MP4. No signup.",
    urlExample: "https://www.tiktok.com/@user/video/123",
    features: [
      { title: "Multiple links at once", body: "Paste one URL per line and process them in a single batch." },
      { title: "Cross-platform", body: "TikTok, Instagram, Facebook, X and Pinterest in the same queue." },
      { title: "HD MP4", body: "Every video is saved at the highest quality the platform exposes." },
      { title: "No watermark", body: "Clean files with no overlay added by SnapTok." },
    ],
    steps: [
      { title: "Collect your links", body: "Copy each video URL from TikTok, Instagram, Facebook, X or Pinterest." },
      { title: "Paste them in", body: "Drop one URL per line into the bulk input area." },
      { title: "Download all", body: "Click Download and save each MP4 to your device." },
    ],
    faqs: [
      { q: "How many videos can I download at once?", a: "Up to 20 URLs per batch for stable performance — repeat as needed." },
      { q: "Which platforms work in bulk?", a: "TikTok, Instagram, Facebook, X (Twitter) and Pinterest public videos." },
      { q: "Is there a fee for bulk?", a: "No. Bulk downloads are completely free with no daily limit." },
      { q: "Will the files be HD?", a: "Yes — every video is saved at the highest available quality." },
    ],
  },
  {
    slug: "youtube",
    path: "/youtube-downloader",
    brand: "YouTube",
    name: "YouTube Video Downloader",
    shortName: "YouTube",
    tagline: "Download YouTube videos and Shorts in HD MP4 or MP3. Free, no app.",
    title: "YouTube Video Downloader — HD MP4 & MP3 Free | SnapTok",
    ogTitle: "YouTube Downloader — HD MP4 + MP3, No App",
    description:
      "Free YouTube video downloader — save YouTube videos and Shorts in HD MP4 or extract MP3 audio. No app, no signup, works on any device.",
    urlExample: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    extraKeywords: [
      "youtube downloader",
      "youtube video downloader",
      "youtube to mp4",
      "youtube to mp3",
      "youtube shorts downloader",
      "download youtube videos",
      "youtu.be downloader",
      "youtube hd download",
    ],
    features: [
      { title: "HD MP4 & Shorts", body: "Save regular YouTube videos and vertical Shorts at the highest quality available." },
      { title: "MP3 audio", body: "Extract just the soundtrack as a clean MP3 — perfect for music and podcasts." },
      { title: "All URL formats", body: "youtube.com, youtu.be, m.youtube.com and /shorts/ links are all detected automatically." },
      { title: "No app or extension", body: "Pure browser tool — nothing to install on iPhone, Android or desktop." },
    ],
    steps: [
      { title: "Copy the YouTube link", body: "Tap Share on the video or Short and choose Copy link." },
      { title: "Paste it here", body: "Drop the URL into the input at the top of the page." },
      { title: "Pick MP4 or MP3", body: "Choose your format and quality, then save the file to your device." },
    ],
    faqs: [
      { q: "Can I download YouTube Shorts?", a: "Yes. Paste any /shorts/ link and the vertical MP4 is saved at original resolution." },
      { q: "Does it work on iPhone?", a: "Yes — use Safari, paste the link and save the MP4 or MP3 to Files." },
      { q: "Can I extract just the audio?", a: "Yes. After the video loads, choose the MP3 option to save the audio track only." },
      { q: "Is there a download limit?", a: "No. The YouTube downloader is free and unlimited with no signup." },
    ],
  },
  {
    slug: "reddit",
    path: "/reddit-video-downloader",
    brand: "Reddit",
    name: "Reddit Video Downloader",
    shortName: "Reddit",
    tagline: "Download Reddit videos with sound. v.redd.it links supported.",
    title: "Reddit Video Downloader with Sound | SnapTok",
    description:
      "Free Reddit video downloader with sound — save Reddit videos in HD MP4 with audio merged. No app, no signup, works on iPhone and Android.",
    urlExample: "https://www.reddit.com/r/funny/comments/abc123/",
    extraKeywords: [
      "reddit video downloader",
      "download reddit videos",
      "reddit video downloader with sound",
      "v.redd.it downloader",
      "redd.it downloader",
      "save reddit videos",
      "reddit to mp4",
      "reddit gif downloader",
    ],
    features: [
      { title: "Audio merged", body: "Reddit splits video and audio; we merge them so your MP4 has sound." },
      { title: "All link formats", body: "Works with reddit.com, v.redd.it and redd.it short links." },
      { title: "Original quality", body: "Saved at the highest resolution the post was uploaded at." },
      { title: "Mobile-friendly", body: "Works on iPhone Safari and Android Chrome without any app." },
    ],
    steps: [
      { title: "Open the Reddit post", body: "Find the video post on Reddit (web or app)." },
      { title: "Copy the post link", body: "Tap Share and choose Copy link." },
      { title: "Paste & download", body: "Paste the URL above and save the MP4." },
    ],
    faqs: [
      { q: "Will the video have sound?", a: "Yes. We merge Reddit's separate audio and video streams into one MP4." },
      { q: "Are NSFW subreddits supported?", a: "Public posts work regardless of subreddit, but you must have the right to download." },
      { q: "Can I download Reddit GIFs?", a: "Yes — GIFs hosted on i.redd.it and v.redd.it are saved as MP4." },
      { q: "Is signup required?", a: "No. The Reddit downloader is free and works without a Reddit account." },
    ],
  },
  {
    slug: "soundcloud",
    path: "/soundcloud-downloader",
    brand: "SoundCloud",
    name: "SoundCloud Downloader",
    shortName: "SoundCloud",
    tagline: "Download SoundCloud tracks as MP3 — free, no signup.",
    title: "SoundCloud Downloader MP3 | SnapTok",
    description:
      "Free SoundCloud to MP3 downloader. Save SoundCloud tracks, mixes and podcasts as high-quality MP3 files. Paste any soundcloud.com link — no app, no signup.",
    urlExample: "https://soundcloud.com/artist/track-name",
    features: [
      { title: "High-quality MP3", body: "Audio is downloaded at the bitrate the uploader provided." },
      { title: "Tracks, mixes & podcasts", body: "Single tracks, long DJ mixes and podcast episodes all supported." },
      { title: "No SoundCloud Go needed", body: "No paid subscription required to save publicly streamable tracks." },
      { title: "Cross-device", body: "Works in any browser on iPhone, Android, Mac and Windows." },
    ],
    steps: [
      { title: "Open the SoundCloud track", body: "Find the track or mix on soundcloud.com or in the app." },
      { title: "Copy the link", body: "Tap Share → Copy link to track." },
      { title: "Paste & download", body: "Paste it above to save the MP3 to your device." },
    ],
    faqs: [
      { q: "What quality is the MP3?", a: "We pull the highest-quality stream SoundCloud exposes for that track." },
      { q: "Can I download private tracks?", a: "Only tracks that are publicly streamable can be downloaded." },
      { q: "Are SoundCloud Go+ tracks supported?", a: "No. Tracks that require a Go+ subscription to play are not downloadable." },
      { q: "Is it free?", a: "Yes — completely free with no daily limit." },
    ],
  },
  {
    slug: "spotify",
    path: "/spotify-downloader",
    brand: "Spotify",
    name: "Spotify Track Downloader",
    shortName: "Spotify",
    tagline: "Save Spotify track and podcast previews — free, no Premium needed.",
    title: "Spotify Downloader — Tracks & Podcasts | SnapTok",
    description:
      "Free Spotify downloader for publicly available track previews and podcast episodes. Paste any Spotify share link — no Premium, no app, no signup.",
    urlExample: "https://open.spotify.com/track/abc123",
    features: [
      { title: "Tracks & podcasts", body: "Works with Spotify track share links and podcast episode URLs." },
      { title: "No Premium needed", body: "Saves what Spotify publicly exposes — no paid account required." },
      { title: "MP3 output", body: "Files are converted to MP3 for compatibility with any player." },
      { title: "Mobile-friendly", body: "Use the Spotify app's Share → Copy Link, then paste here." },
    ],
    steps: [
      { title: "Copy the Spotify share link", body: "In the Spotify app tap the ⋯ menu and choose Share → Copy Link." },
      { title: "Paste it here", body: "Drop the open.spotify.com URL into the input." },
      { title: "Download", body: "Save the MP3 file to your device." },
    ],
    faqs: [
      { q: "Do I need Spotify Premium?", a: "No. This tool only works with publicly accessible Spotify content." },
      { q: "What quality is the audio?", a: "Standard MP3 — quality depends on what Spotify exposes for that track." },
      { q: "Are full albums supported?", a: "Paste one track link at a time for best results." },
      { q: "Is downloading Spotify music legal?", a: "Only download content you have the right to use; respect the artist's copyright." },
    ],
  },
  {
    slug: "twitch",
    path: "/twitch-downloader",
    brand: "Twitch",
    name: "Twitch Clip & VOD Downloader",
    shortName: "Twitch",
    tagline: "Download Twitch clips and VODs in HD — free, no app.",
    title: "Twitch Clip Downloader — VODs & Highlights | SnapTok",
    description:
      "Free Twitch downloader for clips, highlights and VODs. Save Twitch videos as HD MP4 — paste any clips.twitch.tv or twitch.tv/videos link, no signup.",
    urlExample: "https://clips.twitch.tv/AwesomeClipName",
    features: [
      { title: "Clips & VODs", body: "Save both short Twitch clips and longer VOD/highlight videos." },
      { title: "HD MP4", body: "Downloads come through at the highest resolution Twitch offers." },
      { title: "No Twitch login", body: "We never ask for your Twitch account credentials." },
      { title: "Works on mobile", body: "Save clips directly to iPhone or Android storage." },
    ],
    steps: [
      { title: "Open the clip or VOD", body: "Find it on twitch.tv or clips.twitch.tv." },
      { title: "Copy the link", body: "Use the Share button and copy the URL." },
      { title: "Paste & download", body: "Drop it above and save the MP4 file." },
    ],
    faqs: [
      { q: "Can I download whole streams?", a: "Yes — VOD links from twitch.tv/videos/ are supported." },
      { q: "Are subscriber-only VODs supported?", a: "No. Only publicly accessible Twitch content can be downloaded." },
      { q: "Is it free?", a: "Yes — fully free, no signup or download limit." },
      { q: "Does it work for past broadcasts?", a: "Yes, as long as Twitch still hosts the VOD." },
    ],
  },
  {
    slug: "linkedin",
    path: "/linkedin-video-downloader",
    brand: "LinkedIn",
    name: "LinkedIn Video Downloader",
    shortName: "LinkedIn",
    tagline: "Download LinkedIn videos in HD — free, no LinkedIn account needed.",
    title: "LinkedIn Video Downloader HD | SnapTok",
    description:
      "Free LinkedIn video downloader. Save LinkedIn post videos and LinkedIn Learning previews in HD MP4. Paste the post URL — no signup, no app.",
    urlExample: "https://www.linkedin.com/posts/username_activity-1234567890",
    features: [
      { title: "Post videos", body: "Save videos from LinkedIn feed posts in HD MP4." },
      { title: "Original quality", body: "Files are downloaded at the bitrate the uploader provided." },
      { title: "No login", body: "We never ask for your LinkedIn account credentials." },
      { title: "Works on mobile", body: "iPhone Safari and Android Chrome — no app required." },
    ],
    steps: [
      { title: "Open the LinkedIn post", body: "Find the post containing the video on LinkedIn." },
      { title: "Copy the post link", body: "Tap the ⋯ menu on the post and choose Copy link to post." },
      { title: "Paste & download", body: "Paste the URL above and save the MP4." },
    ],
    faqs: [
      { q: "Do I need a LinkedIn account?", a: "No — only the post URL is needed, no login is required." },
      { q: "Are private posts supported?", a: "No. Only publicly visible LinkedIn posts can be downloaded." },
      { q: "What format are downloads in?", a: "All downloads are standard MP4 files." },
      { q: "Is it free?", a: "Yes — completely free with no signup or daily limit." },
    ],
  },
  {
    slug: "snapchat",
    path: "/snapchat-downloader",
    brand: "Snapchat",
    name: "Snapchat Spotlight Downloader",
    shortName: "Snapchat",
    tagline: "Download Snapchat Spotlight videos in HD MP4 — free, no app.",
    title: "Snapchat Spotlight Downloader HD | SnapTok",
    description:
      "Free Snapchat Spotlight downloader. Save Snapchat Spotlight videos as HD MP4 with no watermark. Paste any snapchat.com/spotlight link — no signup, no app.",
    urlExample: "https://www.snapchat.com/spotlight/W7_abc123",
    features: [
      { title: "Spotlight in HD", body: "Save Snapchat Spotlight videos at the original quality." },
      { title: "No Snapchat account", body: "Public Spotlight URLs work without logging in." },
      { title: "MP4 output", body: "Standard MP4 files that play on any device." },
      { title: "Mobile-friendly", body: "Works on iPhone Safari and Android Chrome." },
    ],
    steps: [
      { title: "Open the Snapchat Spotlight", body: "Find the Spotlight video on snapchat.com or in the app." },
      { title: "Copy the link", body: "Tap Share and choose Copy Link." },
      { title: "Paste & download", body: "Paste it above to save the MP4." },
    ],
    faqs: [
      { q: "Can I download Snapchat Stories?", a: "Only publicly available Spotlight videos are supported — not private Stories." },
      { q: "Will the sender know?", a: "Spotlight is public content — there is no view notification for download." },
      { q: "Are Snap messages supported?", a: "No. Direct snaps and chats are private and cannot be downloaded." },
      { q: "Is it free?", a: "Yes — fully free, no signup required." },
    ],
  },
  {
    slug: "vimeo",
    path: "/vimeo-downloader",
    brand: "Vimeo",
    name: "Vimeo Video Downloader",
    shortName: "Vimeo",
    tagline: "Download Vimeo videos in HD — 4K, 1080p, 720p MP4.",
    title: "Vimeo Video Downloader HD | SnapTok",
    description:
      "Free Vimeo video downloader. Save Vimeo videos in 4K, 1080p HD or 720p MP4. Paste any vimeo.com link — no signup, no app, works on every device.",
    urlExample: "https://vimeo.com/123456789",
    features: [
      { title: "4K & 1080p HD", body: "Downloads in the highest resolution the uploader made available." },
      { title: "Public Vimeo links", body: "Any publicly viewable vimeo.com video works." },
      { title: "MP4 output", body: "Universally compatible MP4 — no special codec needed." },
      { title: "No watermark", body: "Files are clean copies — no overlay added." },
    ],
    steps: [
      { title: "Open the Vimeo video", body: "Find the video on vimeo.com." },
      { title: "Copy the URL", body: "Copy the link straight from the address bar." },
      { title: "Paste & download", body: "Drop it above and choose your resolution." },
    ],
    faqs: [
      { q: "Can I download password-protected Vimeo videos?", a: "No. Only publicly viewable Vimeo videos are supported." },
      { q: "What resolutions are available?", a: "We surface every resolution Vimeo offers — typically 360p up to 4K." },
      { q: "Is signup required?", a: "No — the Vimeo downloader is free with no account needed." },
      { q: "Does it work on iPhone?", a: "Yes. Paste in Safari and the MP4 saves to your Files app." },
    ],
  },
  {
    slug: "threads",
    path: "/threads-downloader",
    brand: "Threads",
    name: "Threads Video Downloader",
    shortName: "Threads",
    tagline: "Download Threads videos, photos and posts in HD — free, no login.",
    title: "Threads Downloader — Videos & Photos HD | SnapTok",
    description:
      "Free Threads video and photo downloader. Save Threads.net posts in HD MP4 or full-resolution JPG. Paste any threads.net link — no signup, no app.",
    urlExample: "https://www.threads.net/@username/post/abc123",
    features: [
      { title: "Videos & photos", body: "Download both video posts and image attachments from Threads." },
      { title: "Full resolution", body: "Files are saved at the highest size Threads exposes." },
      { title: "No Threads login", body: "Public posts work without an Instagram or Threads account." },
      { title: "Mobile-friendly", body: "Works on iPhone Safari and Android Chrome." },
    ],
    steps: [
      { title: "Open the Threads post", body: "Find the post on threads.net or in the Threads app." },
      { title: "Copy the post link", body: "Tap Share and choose Copy link." },
      { title: "Paste & download", body: "Paste the URL above to save the video or photo." },
    ],
    faqs: [
      { q: "Are private Threads posts supported?", a: "No — only public Threads posts can be downloaded." },
      { q: "Can I download all photos in a carousel?", a: "Yes, every image in a multi-photo Threads post is extracted." },
      { q: "Do I need an Instagram account?", a: "No login needed for public posts." },
      { q: "Is it free?", a: "Yes — fully free, no signup or daily limit." },
    ],
  },
  {
    slug: "dailymotion",
    path: "/dailymotion-downloader",
    brand: "Dailymotion",
    name: "Dailymotion Video Downloader",
    shortName: "Dailymotion",
    tagline: "Download Dailymotion videos in HD MP4 — free, no signup.",
    title: "Dailymotion Video Downloader HD | SnapTok",
    description:
      "Free Dailymotion video downloader. Save Dailymotion videos in HD MP4 — paste any dailymotion.com or dai.ly link. No app, no signup, works on every device.",
    urlExample: "https://www.dailymotion.com/video/xabcdef",
    features: [
      { title: "HD MP4", body: "Downloads at the highest resolution Dailymotion offers, up to 1080p." },
      { title: "Long videos", body: "Works with full-length Dailymotion uploads, not just short clips." },
      { title: "All URL formats", body: "dailymotion.com and dai.ly short links are detected automatically." },
      { title: "No Dailymotion account", body: "Public videos work without signing in." },
    ],
    steps: [
      { title: "Open the Dailymotion video", body: "Find the video on dailymotion.com." },
      { title: "Copy the URL", body: "Copy the link from the share menu or address bar." },
      { title: "Paste & download", body: "Paste it above and save the MP4." },
    ],
    faqs: [
      { q: "What resolutions are supported?", a: "We surface every resolution Dailymotion offers — typically up to 1080p HD." },
      { q: "Are private videos supported?", a: "No — only publicly viewable Dailymotion videos can be downloaded." },
      { q: "Does it work on mobile?", a: "Yes — iPhone Safari and Android Chrome both supported, no app needed." },
      { q: "Is signup required?", a: "No. Completely free with no account or daily limit." },
    ],
  },
  {
    slug: "tiktok-mp4",
    path: "/tiktok-to-mp4",
    brand: "TikTok MP4",
    name: "TikTok to MP4 Converter",
    shortName: "TikTok MP4",
    tagline: "Convert TikTok videos to MP4 in HD. No watermark, no app, free.",
    title: "TikTok to MP4 — Convert TikTok Videos HD MP4 Free | SnapTok",
    ogTitle: "TikTok to MP4 Converter — HD MP4, No Watermark",
    description:
      "Free TikTok to MP4 converter — save any TikTok video as HD MP4 without watermark. No app, no signup, works on iPhone, Android and desktop.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    extraKeywords: [
      "tiktok to mp4",
      "tiktok mp4",
      "tiktok mp4 downloader",
      "tiktok mp4 converter",
      "convert tiktok to mp4",
      "tiktok video to mp4",
      "tiktok to mp4 converter",
      "download tiktok mp4",
      "tiktok mp4 download",
      "tiktok video mp4 converter",
    ],
    features: [
      { title: "HD MP4 output", body: "Convert TikTok to MP4 at the highest resolution TikTok serves — typically 1080p." },
      { title: "No watermark", body: "Clean MP4 file with the TikTok logo overlay removed." },
      { title: "Universal format", body: "MP4 plays on every device, editor and media player — perfect for reposts." },
      { title: "Free & unlimited", body: "No daily cap, no signup, no email required." },
    ],
    steps: [
      { title: "Copy the TikTok link", body: "Open TikTok, tap Share on the video and choose Copy Link." },
      { title: "Paste the URL", body: "Drop the tiktok.com or vm.tiktok.com link into the input above." },
      { title: "Convert & download MP4", body: "Pick HD MP4 and save the converted file to your device." },
    ],
    faqs: [
      { q: "Is the TikTok to MP4 converter free?", a: "Yes — unlimited free TikTok to MP4 conversions with no signup or watermark." },
      { q: "What resolution is the MP4?", a: "We export at the highest resolution TikTok provides for that video, usually 1080p HD." },
      { q: "Does the MP4 have the TikTok watermark?", a: "No. Converted MP4 files are saved without the TikTok logo overlay." },
      { q: "Can I convert TikTok to MP4 on iPhone?", a: "Yes. Use Safari, paste the link and save the MP4 to your Files app." },
    ],
  },
  {
    slug: "tiktok-hd",
    path: "/tiktok-video-downloader-hd",
    brand: "TikTok HD",
    name: "TikTok Video Downloader HD",
    shortName: "TikTok HD",
    tagline: "Download TikTok videos in true HD — 1080p MP4 without watermark.",
    title: "TikTok Video Downloader HD — 1080p MP4 No Watermark | SnapTok",
    ogTitle: "TikTok HD Downloader — 1080p MP4 Without Watermark",
    description:
      "Free TikTok HD downloader — save TikTok videos in 1080p HD MP4 without watermark. Original quality, no app, no signup, works on any device.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    extraKeywords: [
      "tiktok downloader hd",
      "tiktok video downloader hd",
      "tiktok hd downloader",
      "tiktok video downloader without watermark",
      "tiktok 1080p downloader",
      "tiktok hd video download",
      "download tiktok hd",
      "tiktok no watermark hd",
      "hd tiktok downloader",
    ],
    features: [
      { title: "True 1080p HD", body: "Saves at the highest resolution TikTok exposes — full 1080p when available." },
      { title: "No watermark", body: "Clean HD file with the TikTok logo overlay removed." },
      { title: "Original bitrate", body: "Keeps the original audio and video bitrate — no re-compression." },
      { title: "Any device", body: "iPhone, Android, Mac, Windows — works in any modern browser." },
    ],
    steps: [
      { title: "Copy the TikTok link", body: "On TikTok, tap Share and choose Copy Link." },
      { title: "Paste it here", body: "Drop the URL into the input above." },
      { title: "Download HD", body: "Pick the HD MP4 option and save to your device." },
    ],
    faqs: [
      { q: "What does HD mean here?", a: "HD means the highest resolution TikTok serves for that video — usually 1080p, sometimes 720p if the upload was lower." },
      { q: "Will the HD video have a watermark?", a: "No. The HD MP4 is saved without the TikTok logo overlay." },
      { q: "Why is some TikTok video not 1080p?", a: "TikTok only stores the resolution the creator uploaded. If they posted in 720p, that's the highest available." },
      { q: "Is the HD downloader free?", a: "Yes — 100% free, no signup, no daily limit, no watermark." },
    ],
  },
  {
    slug: "tiktok-caption",
    path: "/tiktok-caption-downloader",
    brand: "TikTok Caption",
    name: "TikTok Caption Downloader",
    shortName: "TikTok Captions",
    tagline: "Copy TikTok captions, hashtags and subtitles in one click.",
    title: "TikTok Caption Downloader — Copy Captions & Subtitles | SnapTok",
    ogTitle: "TikTok Caption Downloader — Copy Captions & Hashtags",
    description:
      "Free TikTok caption downloader — copy the caption, hashtags and on-screen text from any TikTok. No app, no signup, works in the browser.",
    urlExample: "https://www.tiktok.com/@username/video/1234567890",
    extraKeywords: [
      "tiktok caption downloader",
      "copy tiktok caption",
      "tiktok subtitle downloader",
      "tiktok caption copy",
      "tiktok hashtag extractor",
      "tiktok captions download",
      "extract tiktok caption",
      "tiktok subtitle extractor",
    ],
    features: [
      { title: "Caption & hashtags", body: "Pulls the full caption text plus every hashtag from the post." },
      { title: "On-screen subtitles", body: "Extracts auto-captions and creator-added subtitles when available." },
      { title: "One-click copy", body: "Tap to copy the caption to your clipboard — paste anywhere." },
      { title: "No login", body: "Public TikTok videos only — no account or app needed." },
    ],
    steps: [
      { title: "Copy the TikTok link", body: "On TikTok, tap Share on the video and choose Copy Link." },
      { title: "Paste the URL", body: "Drop the link into the input above." },
      { title: "Copy the caption", body: "We extract the caption, hashtags and subtitles — tap to copy." },
    ],
    faqs: [
      { q: "What does the caption downloader copy?", a: "The full caption text, every hashtag, the @ mentions and any auto-caption / subtitle track the video exposes." },
      { q: "Do subtitles always work?", a: "Only TikToks with auto-captions enabled or creator-added subtitles will expose subtitle text. Otherwise just the caption and hashtags are returned." },
      { q: "Is it free?", a: "Yes — 100% free with no signup or daily limit." },
      { q: "Does it work on iPhone?", a: "Yes. Use Safari, paste the link and tap Copy to send the caption to your clipboard." },
    ],
  },
];

export const PLATFORMS_BY_SLUG: Record<PlatformSlug, PlatformConfig> = Object.fromEntries(
  PLATFORMS.map((p) => [p.slug, p]),
) as Record<PlatformSlug, PlatformConfig>;

// Paths whose routes now 301-redirect to a canonical page. Their configs stay
// for metadata reuse, but internal links must point at the canonical URL so
// crawl budget is not spent on redirect hops.
const REDIRECTING_PLATFORM_PATHS = new Set<string>(["/tiktok-video-downloader-hd"]);

/** Platforms safe to link to directly (no redirect hop). */
export const LINKABLE_PLATFORMS = PLATFORMS.filter(
  (p) => !REDIRECTING_PLATFORM_PATHS.has(p.path),
);