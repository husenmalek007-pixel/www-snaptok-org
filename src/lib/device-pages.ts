export interface DevicePageData {
  slug: string;
  platform: "TikTok" | "Instagram" | "Facebook" | "X" | "Pinterest";
  device: "iPhone" | "Android" | "PC" | "Mac";
  toolPath: string;
  title: string;
  description: string;
  intro: string;
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export const DEVICE_PAGES: Record<string, DevicePageData> = {
  "tiktok-iphone": {
    slug: "tiktok-downloader-iphone",
    platform: "TikTok",
    device: "iPhone",
    toolPath: "/tiktok-downloader",
    title: "TikTok Downloader for iPhone — Save TikTok Without Watermark | SnapTok",
    description: "Download TikTok videos on iPhone without watermark using Safari — no app, no signup. HD MP4, works on iOS 16, 17 and 18.",
    intro: "SnapTok is a free TikTok downloader that works in Safari on iPhone — no app required. Save any TikTok in HD MP4 without the watermark and send it straight to your Files app or Photos.",
    steps: [
      { title: "Copy the TikTok link in the TikTok app", body: "Open TikTok on iPhone, tap the Share arrow on the video and choose Copy Link." },
      { title: "Open snaptok.org/tiktok-downloader in Safari", body: "Switch to Safari and load the SnapTok TikTok downloader page." },
      { title: "Paste, pick HD MP4, save", body: "Long-press the input box and tap Paste, choose HD MP4 (no watermark), then tap Save to Files or Save to Photos." },
    ],
    faqs: [
      { q: "Can I download TikTok videos on iPhone without an app?", a: "Yes. SnapTok runs in Safari and saves the video directly to your Files app or Photos. No App Store install required." },
      { q: "Why is there no Save Video option in TikTok on iPhone?", a: "TikTok hides the official save button on many videos. SnapTok works around this by downloading the public stream directly into your browser." },
      { q: "Will the iPhone download have the TikTok watermark?", a: "No. SnapTok returns the clean HD MP4 stream without the TikTok logo." },
      { q: "Does it work on iOS 16, 17 and 18?", a: "Yes. SnapTok works on every supported iOS version and on iPadOS." },
    ],
  },
  "tiktok-android": {
    slug: "tiktok-downloader-android",
    platform: "TikTok",
    device: "Android",
    toolPath: "/tiktok-downloader",
    title: "TikTok Downloader for Android — HD No Watermark | SnapTok",
    description: "Download TikTok videos on Android without watermark using Chrome — no app install needed. HD MP4 saves to your Gallery.",
    intro: "SnapTok is a free, no-watermark TikTok downloader that works in Chrome on Android. Paste a TikTok link, tap Download, and the HD MP4 lands in your Gallery.",
    steps: [
      { title: "Copy the TikTok link", body: "In the TikTok app on Android, tap Share on the video and choose Copy Link." },
      { title: "Open snaptok.org/tiktok-downloader in Chrome", body: "Open Chrome (or any Android browser) and visit the SnapTok TikTok downloader." },
      { title: "Paste and download HD", body: "Paste the URL, tap HD MP4 (no watermark). The file saves to your Downloads folder and your Gallery picks it up automatically." },
    ],
    faqs: [
      { q: "Best TikTok downloader for Android without app?", a: "SnapTok — it works in any Android browser, returns HD MP4 without watermark, and saves the file straight to your Gallery." },
      { q: "Where do downloaded TikToks save on Android?", a: "By default to the Downloads folder; the Gallery app indexes them within seconds." },
      { q: "Does this drain my data plan?", a: "Only the size of the video itself — typically 5-20 MB per TikTok." },
      { q: "Does it work on Samsung, Xiaomi, OnePlus phones?", a: "Yes. SnapTok works on every Android phone with a modern browser (Android 9 and newer)." },
    ],
  },
  "instagram-iphone": {
    slug: "instagram-downloader-iphone",
    platform: "Instagram",
    device: "iPhone",
    toolPath: "/instagram-downloader",
    title: "Instagram Reels Downloader for iPhone — HD No Watermark | SnapTok",
    description: "Save Instagram Reels, Stories and photos to your iPhone in HD — no app, no signup. Works in Safari on iOS 16, 17 and 18.",
    intro: "SnapTok is a free Instagram downloader for iPhone that works in Safari — no app needed. Save Reels, Stories and photos in HD straight to your Files app or Camera Roll.",
    steps: [
      { title: "Copy the Instagram link", body: "In the Instagram app, tap the three-dot menu or paper-plane icon on a Reel, post or Story and choose Copy Link." },
      { title: "Open snaptok.org/instagram-downloader in Safari", body: "Switch to Safari and open the SnapTok Instagram downloader." },
      { title: "Paste and save to Photos", body: "Paste the link, tap Download, then tap Save to Photos to push the HD MP4 or image into your Camera Roll." },
    ],
    faqs: [
      { q: "How do I save an Instagram Reel to my iPhone camera roll?", a: "Copy the Reel link, paste it into snaptok.org/instagram-downloader in Safari, tap Download, then tap Save to Photos." },
      { q: "Does it work for Instagram Stories on iPhone?", a: "Yes — public Stories only. Open snaptok.org/story-downloader for the Stories-specific flow." },
      { q: "Can I download Instagram photos and carousels?", a: "Yes. Single photos and multi-image carousels both download at full resolution." },
      { q: "Do I need to be logged into Instagram on iPhone?", a: "No. SnapTok only works on public Instagram content and does not need your Instagram login." },
    ],
  },
  "instagram-android": {
    slug: "instagram-downloader-android",
    platform: "Instagram",
    device: "Android",
    toolPath: "/instagram-downloader",
    title: "Instagram Reels Downloader for Android — HD No Watermark | SnapTok",
    description: "Download Instagram Reels, Stories and photos on Android in HD using Chrome — no app, no signup, no watermark.",
    intro: "SnapTok is a free Instagram downloader for Android — works in Chrome and any modern Android browser. Save Reels, Stories and photos in HD straight to your Gallery.",
    steps: [
      { title: "Copy the Instagram link", body: "On Instagram for Android, tap the three-dot menu on a Reel or post and choose Copy Link." },
      { title: "Open snaptok.org/instagram-downloader in Chrome", body: "Switch to Chrome (or any Android browser) and open the SnapTok Instagram downloader." },
      { title: "Paste and download HD", body: "Paste the URL, tap Download. The HD MP4 or photo saves to Downloads and your Gallery." },
    ],
    faqs: [
      { q: "Best Instagram downloader for Android in 2026?", a: "SnapTok — free, no app, no signup, HD MP4 without watermark, and supports Reels, Stories, photos and IGTV." },
      { q: "Where do downloaded Reels save on Android?", a: "To the Downloads folder, then your Gallery indexes them automatically." },
      { q: "Does it work on Samsung Galaxy and Xiaomi?", a: "Yes. SnapTok works in any Android browser on Android 9 and newer." },
      { q: "Can I download Instagram Stories anonymously on Android?", a: "Yes. SnapTok fetches public Stories without notifying the account owner. Use snaptok.org/story-downloader." },
    ],
  },
};