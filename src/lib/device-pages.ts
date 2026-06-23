export interface DevicePageData {
  slug: string;
  platform: "TikTok" | "Instagram" | "Facebook" | "X" | "Pinterest";
  device: "iPhone" | "Android" | "PC" | "Mac";
  toolPath: string;
  title: string;
  description: string;
  intro: string;
  /** Deep, device+platform specific explainer (120-180 words). Required. */
  quirks: string;
  /** Common issues unique to this device+platform pairing (4 items). */
  troubleshooting: { issue: string; fix: string }[];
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
    description: "Download TikTok videos on iPhone without watermark using Safari — no app, no signup. HD MP4 saved to Files or Photos. Works on iOS 16, 17 and 18.",
    intro:
      "Saving a TikTok on iPhone is awkward by design. The official Save Video button is hidden on most uploads, Safari does not natively expose a Save to Photos for video, and tapping a TikTok link almost always re-opens the TikTok app. SnapTok solves all three: it runs entirely in Safari, downloads the clean HD MP4 stream, and hands you both Save to Files and Save to Photos so the clip lands exactly where you want it.",
    quirks:
      "iOS handles TikTok links differently from Android. When you tap Share inside the TikTok app, the iOS share sheet generates a vm.tiktok.com short URL — those resolve to the full video page once SnapTok unwraps them, so paste them as-is. If you open a TikTok link in Safari without copying it first, iOS will silently route you back to the TikTok app via Universal Links; the fix is to long-press the link and choose Copy Link in the context menu rather than tapping. Once you tap Download in SnapTok, Safari shows its own download button in the URL bar. Files saved through Save to Files land in iCloud Drive > Downloads by default; Save to Photos pushes the MP4 into your Camera Roll and triggers iOS 17/18's HDR preview if the source video was HDR. The Camera Roll path is what you want for re-sharing to other apps; the Files path keeps a clean MP4 you can AirDrop.",
    troubleshooting: [
      { issue: "Tapping the TikTok link opens the TikTok app instead of Safari", fix: "Long-press the link and choose Copy Link, then paste it manually into SnapTok in Safari. Universal Links hijack a direct tap." },
      { issue: "Save to Photos is greyed out", fix: "iOS only enables Save to Photos for files Safari recognises as media. Tap the download button in Safari's URL bar first, then open the MP4 from the Downloads list and use the share sheet." },
      { issue: "Downloaded file plays without sound on iPhone", fix: "Some TikToks use platform-restricted audio. SnapTok flags these and offers an HD No-Audio fallback. Re-paste the link to pick the audio variant." },
      { issue: "iCloud Drive shows 'Waiting to upload'", fix: "Either your iCloud is full or you're on cellular with iCloud over Wi-Fi only. The file is local — move it to On My iPhone > Downloads in the Files app." },
    ],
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
      { q: "Where do downloaded TikToks save on iPhone?", a: "Save to Photos puts them in your Camera Roll. Save to Files puts them in iCloud Drive > Downloads (or On My iPhone > Downloads if iCloud is off)." },
      { q: "How do I move a saved TikTok from Files to Camera Roll?", a: "Open the file in Files, tap the share icon, choose Save Video. iOS imports the MP4 into Photos in one tap." },
    ],
  },
  "tiktok-android": {
    slug: "tiktok-downloader-android",
    platform: "TikTok",
    device: "Android",
    toolPath: "/tiktok-downloader",
    title: "TikTok Downloader for Android — HD No Watermark | SnapTok",
    description: "Download TikTok videos on Android without watermark using Chrome — no app install needed. HD MP4 saves to your Downloads folder and the Gallery indexes it automatically.",
    intro:
      "On Android, TikTok downloads behave very differently from iPhone. Chrome uses the Android Download Manager, which streams the file directly to /Download on internal storage and notifies the MediaStore so your Gallery picks it up within seconds. The TikTok app aggressively intercepts vm.tiktok.com short links via Android Intents — you'll often see TikTok re-open when you tap a copied link. SnapTok stays inside the browser and avoids that hand-off entirely.",
    quirks:
      "Android 11 introduced Scoped Storage, which is why every modern TikTok downloader app has to go through the Storage Access Framework — and why a browser-based tool like SnapTok is actually simpler. Chrome writes to its own sandboxed Downloads folder and the MediaStore indexer runs automatically; you don't grant any storage permission. If you're on Samsung Internet or Mi Browser the flow is identical, but Samsung Internet labels the action 'Download' in a bottom sheet and lets you rename the file before saving — useful if you're batching TikToks for a project. Note: tapping a vm.tiktok.com link sent to you via WhatsApp will open the TikTok app via an Intent filter. The reliable fix on Android is to long-press the link in WhatsApp, choose Copy, then paste into SnapTok. On Android 13+, the system will ask once for notification permission so Chrome can show download progress — granting it is harmless and only affects download notifications.",
    troubleshooting: [
      { issue: "Tapping a TikTok link always opens the TikTok app", fix: "Long-press the link, choose Copy. Paste into SnapTok inside Chrome. Android Intent filters route bare taps to the TikTok app." },
      { issue: "Downloaded MP4 doesn't appear in Gallery", fix: "The Gallery sometimes lags behind the MediaStore index. Open the Files / My Files app and play it from Downloads; the Gallery refresh follows within a minute." },
      { issue: "Chrome says 'Failed - Network error' on a 4G connection", fix: "TikTok's CDN occasionally blocks ranges on mobile networks. Pause Wi-Fi-only sync, or switch to Wi-Fi and retry — SnapTok resumes from the new URL." },
      { issue: "File is in .mp4.bin or .htm extension", fix: "Long-press the file in the Files app, Rename, change the extension to .mp4. This happens when MIME detection fails on older Android builds." },
    ],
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
      { q: "Why does tapping the TikTok link reopen the TikTok app?", a: "Android Intent filters route vm.tiktok.com URLs to the TikTok app. Long-press the link in WhatsApp / Messages and choose Copy, then paste into SnapTok." },
      { q: "Do I need any storage permission?", a: "No. Chrome saves into its own scoped Downloads folder. Since Android 11, browsers don't need a manual storage grant." },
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
  "facebook-iphone": {
    slug: "facebook-video-downloader-iphone",
    platform: "Facebook",
    device: "iPhone",
    toolPath: "/facebook-video-downloader",
    title: "Facebook Video Downloader for iPhone — HD MP4 | SnapTok",
    description: "Save Facebook videos and Reels to your iPhone in HD MP4 using Safari — no app, no signup. Works on iOS 16, 17 and 18.",
    intro: "SnapTok is a free Facebook video downloader for iPhone that runs in Safari. Save any public Facebook video, Reel or watch clip in HD MP4 directly to your Files app or Photos.",
    steps: [
      { title: "Copy the Facebook video link", body: "In the Facebook app on iPhone, tap Share on the video and choose Copy Link. From a browser, right-tap the video and copy its URL." },
      { title: "Open snaptok.org/facebook-video-downloader in Safari", body: "Switch to Safari and open the SnapTok Facebook downloader page." },
      { title: "Paste and tap Download HD", body: "Paste the link, choose HD MP4, then tap Save to Files or Save to Photos to push the video into your iPhone." },
    ],
    faqs: [
      { q: "How do I download a Facebook video to my iPhone?", a: "Copy the Facebook video URL, paste it into snaptok.org/facebook-video-downloader in Safari, tap Download HD, then Save to Photos." },
      { q: "Does it work for Facebook Reels and Watch videos?", a: "Yes — public Facebook Reels, regular videos and Watch clips all download in HD." },
      { q: "Can I download private Facebook videos?", a: "No. SnapTok only works on public Facebook content. Private and friends-only videos are not supported." },
      { q: "Do I need a Facebook account or login?", a: "No. SnapTok never asks you to log in to Facebook." },
    ],
  },
  "facebook-android": {
    slug: "facebook-video-downloader-android",
    platform: "Facebook",
    device: "Android",
    toolPath: "/facebook-video-downloader",
    title: "Facebook Video Downloader for Android — HD MP4 | SnapTok",
    description: "Download Facebook videos and Reels on Android in HD MP4 using Chrome — no app install, no signup, free.",
    intro: "SnapTok is a free Facebook video downloader for Android. Open Chrome, paste a Facebook URL and save the HD MP4 straight to your Gallery.",
    steps: [
      { title: "Copy the Facebook video URL", body: "In the Facebook app on Android, tap Share on the video and choose Copy Link." },
      { title: "Open snaptok.org/facebook-video-downloader in Chrome", body: "Switch to Chrome (or any Android browser) and open the SnapTok Facebook downloader." },
      { title: "Paste and download HD", body: "Paste the URL, tap Download HD MP4. The video saves to Downloads and your Gallery indexes it automatically." },
    ],
    faqs: [
      { q: "Best Facebook video downloader for Android?", a: "SnapTok — free, no app, no signup, HD MP4 output and works on any Android browser." },
      { q: "Does it support Facebook Reels on Android?", a: "Yes. Reels, regular videos and Watch clips all download." },
      { q: "Where does the file save on Android?", a: "Downloads folder by default; the Gallery app picks it up within seconds." },
      { q: "Does it work on Samsung, Xiaomi and OnePlus?", a: "Yes. SnapTok works in any modern Android browser on Android 9 or newer." },
    ],
  },
  "twitter-iphone": {
    slug: "twitter-video-downloader-iphone",
    platform: "X",
    device: "iPhone",
    toolPath: "/twitter-video-downloader",
    title: "X (Twitter) Video Downloader for iPhone — HD MP4 | SnapTok",
    description: "Save X (Twitter) videos and GIFs to your iPhone in HD MP4 using Safari — no app, no signup. Works on iOS 16, 17 and 18.",
    intro: "SnapTok is a free X (Twitter) video downloader for iPhone — runs in Safari, no install. Save any public tweet video or GIF as HD MP4 to your Files app or Photos.",
    steps: [
      { title: "Copy the tweet link", body: "In the X app on iPhone, tap Share on the tweet and choose Copy Link." },
      { title: "Open snaptok.org/twitter-video-downloader in Safari", body: "Open Safari and load the SnapTok X video downloader." },
      { title: "Paste and save to Photos", body: "Paste the tweet URL, tap Download HD, then Save to Photos to send the MP4 to your camera roll." },
    ],
    faqs: [
      { q: "How do I save a Twitter / X video on iPhone?", a: "Copy the tweet URL, paste it into snaptok.org/twitter-video-downloader in Safari, tap Download HD, then Save to Photos." },
      { q: "Does it work for X GIFs?", a: "Yes — X serves GIFs as MP4, and SnapTok downloads them in HD." },
      { q: "Do I need an X account?", a: "No. SnapTok works on public tweets without any login." },
      { q: "Will the video have an X watermark?", a: "No. SnapTok returns the original HD MP4 without overlays." },
    ],
  },
  "twitter-android": {
    slug: "twitter-video-downloader-android",
    platform: "X",
    device: "Android",
    toolPath: "/twitter-video-downloader",
    title: "X (Twitter) Video Downloader for Android — HD MP4 | SnapTok",
    description: "Download X (Twitter) videos and GIFs on Android in HD MP4 using Chrome — no app, no signup. Free and fast.",
    intro: "SnapTok is a free X (Twitter) video downloader for Android. Open Chrome, paste any tweet URL and save the HD MP4 to your Gallery in seconds.",
    steps: [
      { title: "Copy the tweet link", body: "In the X app on Android, tap Share on the tweet and choose Copy Link." },
      { title: "Open snaptok.org/twitter-video-downloader in Chrome", body: "Switch to Chrome and open the SnapTok X video downloader." },
      { title: "Paste and download HD", body: "Paste the tweet URL, tap Download HD. The file saves to Downloads and the Gallery picks it up." },
    ],
    faqs: [
      { q: "Best Twitter video downloader for Android?", a: "SnapTok — works in any Android browser, no app, returns HD MP4 and supports GIFs." },
      { q: "Does it work on Samsung and Xiaomi phones?", a: "Yes. Any Android phone on Android 9 or newer with a modern browser is supported." },
      { q: "Can I save X GIFs as MP4 on Android?", a: "Yes. X delivers GIFs as MP4 streams; SnapTok grabs them in HD." },
      { q: "Is it free?", a: "Yes. Unlimited downloads, no signup, no ads paywall." },
    ],
  },
  "pinterest-iphone": {
    slug: "pinterest-video-downloader-iphone",
    platform: "Pinterest",
    device: "iPhone",
    toolPath: "/pinterest-downloader",
    title: "Pinterest Video Downloader for iPhone — HD & Images | SnapTok",
    description: "Save Pinterest videos (Idea Pins) and images to your iPhone in HD using Safari — no app, no signup, free.",
    intro: "SnapTok is a free Pinterest downloader for iPhone — works in Safari. Save Pinterest videos, Idea Pins and full-resolution images to your Files app or Photos.",
    steps: [
      { title: "Copy the Pin link", body: "In the Pinterest app, tap the share arrow on a Pin and choose Copy Link." },
      { title: "Open snaptok.org/pinterest-downloader in Safari", body: "Switch to Safari and open the SnapTok Pinterest downloader." },
      { title: "Paste and save", body: "Paste the Pin URL, tap Download, then Save to Photos for the video or image." },
    ],
    faqs: [
      { q: "How do I save a Pinterest video on iPhone?", a: "Copy the Pin link, paste it into snaptok.org/pinterest-downloader in Safari, tap Download, then Save to Photos." },
      { q: "Does it save Pinterest Idea Pins?", a: "Yes. Both video Idea Pins and image Idea Pins download in original quality." },
      { q: "Can I save Pinterest images full-resolution?", a: "Yes. SnapTok grabs the original image, not the thumbnail." },
      { q: "Do I need a Pinterest account?", a: "No. Public Pins do not require login." },
    ],
  },
  "pinterest-android": {
    slug: "pinterest-video-downloader-android",
    platform: "Pinterest",
    device: "Android",
    toolPath: "/pinterest-downloader",
    title: "Pinterest Video Downloader for Android — HD & Images | SnapTok",
    description: "Download Pinterest videos, Idea Pins and images on Android in HD using Chrome — no app, no signup, free.",
    intro: "SnapTok is a free Pinterest downloader for Android. Paste a Pin URL in Chrome and save the video or image straight to your Gallery.",
    steps: [
      { title: "Copy the Pin link", body: "In the Pinterest app on Android, tap Share on a Pin and choose Copy Link." },
      { title: "Open snaptok.org/pinterest-downloader in Chrome", body: "Switch to Chrome and open the SnapTok Pinterest downloader." },
      { title: "Paste and download", body: "Paste the URL, tap Download. The video MP4 or image saves to Downloads and your Gallery." },
    ],
    faqs: [
      { q: "Best Pinterest video downloader for Android?", a: "SnapTok — free, no app, works in any Android browser, supports Idea Pins and full-res images." },
      { q: "Where does the file save on Android?", a: "Downloads folder; the Gallery app picks it up automatically." },
      { q: "Does it support Pinterest Idea Pins?", a: "Yes — both video and image Idea Pins are supported." },
      { q: "Does it work on Samsung Galaxy and Xiaomi?", a: "Yes, on any Android 9+ device with a modern browser." },
    ],
  },
};