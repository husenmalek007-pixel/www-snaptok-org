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
    description: "Save Instagram Reels, Stories, posts and carousels to your iPhone in HD — no app, no signup. Works in Safari on iOS 16, 17 and 18.",
    intro:
      "Instagram for iPhone deliberately removes a Save button on most public content. The paper-plane share menu only exposes Copy Link, and even that is missing on some Stories and on accounts that opted out of public sharing. SnapTok takes the link you can copy and downloads the underlying HD MP4 or full-resolution JPEG straight into Safari — no app install, no Instagram login, no Camera Roll permission prompt.",
    quirks:
      "Reels, posts and Stories each behave differently on iOS. A Reel exposes Copy Link inside its three-dot menu; a regular post hides Copy Link inside the same menu but only when the account is public; a Story exposes Copy Link only when the poster has enabled link sharing. Multi-image carousels are a special case — Instagram serves them as separate CDN URLs, so SnapTok unpacks them and offers each slide as its own download instead of a zip you'd have to extract in Files. For video posts, iOS 17 and 18 will try to AirPlay the file when you tap it from the Downloads list; long-press the file and choose Save Video to push it into the Camera Roll instead. If you're saving a 4:5 portrait post intended for re-upload, keep the original aspect ratio: Photos auto-rotates 9:16 Reels but leaves 4:5 untouched.",
    troubleshooting: [
      { issue: "Copy Link is missing on the Reel", fix: "The account is private or the creator disabled sharing. SnapTok cannot bypass this — only public content is supported." },
      { issue: "Carousel only saves the first image", fix: "SnapTok lists every slide as a separate download. Scroll the SnapTok result list and tap Download on each." },
      { issue: "Reel saves as .mov instead of .mp4 on iPhone", fix: "Instagram occasionally returns QuickTime-flagged streams. Use Save to Files instead of Save to Photos — iOS will keep the original extension and play it natively." },
      { issue: "Story link 404s a few hours later", fix: "Instagram Stories expire in 24h and the underlying CDN URL dies with them. Download as soon as you copy the link." },
    ],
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
      { q: "Does it preserve the original Reel quality?", a: "Yes. SnapTok returns the same HD MP4 Instagram serves to its app — typically 1080p H.264 with original audio." },
      { q: "Can I download an Instagram carousel as a ZIP?", a: "Not directly on iPhone — iOS does not extract zips inline. SnapTok lists each slide as its own download so you can tap-save each into Photos." },
    ],
  },
  "instagram-android": {
    slug: "instagram-downloader-android",
    platform: "Instagram",
    device: "Android",
    toolPath: "/instagram-downloader",
    title: "Instagram Reels Downloader for Android — HD No Watermark | SnapTok",
    description: "Download Instagram Reels, Stories, posts and carousels on Android in HD using Chrome — no app, no signup, no watermark.",
    intro:
      "On Android, Instagram links open the Instagram app by default thanks to Intent filters — even when you paste them into another app. SnapTok works around that with a browser-resident downloader: paste the URL into Chrome and the underlying HD MP4 or JPEG comes down through the Android Download Manager, then your Gallery picks it up automatically via the MediaStore index.",
    quirks:
      "Android's Scoped Storage (Android 11+) means SnapTok never touches your filesystem directly — Chrome writes to its sandboxed Downloads folder and the system MediaStore exposes the new file to the Gallery and Photos apps. For multi-image carousels, SnapTok returns each slide separately because there's no native multi-MP4 packaging on Android browsers. If you're on Samsung's One UI, the Gallery sometimes groups Reels into a 'Browser' album rather than 'Camera' — that's by design; you can move them in long-press > Move to Album. WhatsApp links to Instagram Reels almost always trigger the Instagram app via Intent; the workaround is to long-press the link in WhatsApp, choose Copy, then paste into SnapTok in Chrome. On Android 13+, granting Chrome notification permission once lets you see download progress without leaving Instagram in the background.",
    troubleshooting: [
      { issue: "Instagram app keeps opening when you tap a Reel link", fix: "Long-press the link, Copy, paste into SnapTok in Chrome. To stop this permanently: Settings > Apps > Instagram > Open by default > clear." },
      { issue: "Reel saves but Gallery doesn't show it", fix: "Open Files / My Files and play from Downloads. MediaStore reindex usually catches up within a minute; force it by tapping the file." },
      { issue: "Only the first carousel image saves", fix: "SnapTok lists each slide separately — scroll the result list and tap Download on each." },
      { issue: "File downloads as .htm or .bin", fix: "Long-press in Files, Rename, change extension to .mp4 (video) or .jpg (image). Common on older Android builds with weak MIME detection." },
    ],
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
      { q: "Why does the link always reopen Instagram?", a: "Android Intent filters route instagram.com URLs to the app. Long-press > Copy, then paste into SnapTok in Chrome." },
      { q: "Does it need any Android permission?", a: "No. Chrome's Downloads folder is sandboxed and the MediaStore indexer surfaces new files to the Gallery automatically." },
    ],
  },
  "facebook-iphone": {
    slug: "facebook-video-downloader-iphone",
    platform: "Facebook",
    device: "iPhone",
    toolPath: "/facebook-video-downloader",
    title: "Facebook Video Downloader for iPhone — HD MP4 | SnapTok",
    description: "Save Facebook videos, Reels and Watch clips to your iPhone in HD MP4 using Safari — no app, no signup. Works on iOS 16, 17 and 18.",
    intro:
      "Facebook's iPhone app deliberately strips the right-click / long-press save options that work on desktop. The official Share menu only offers Copy Link, and even that hides behind a non-obvious icon on Reels. SnapTok runs entirely in Safari, takes the fb.watch or facebook.com URL you copied and resolves it to the underlying HD MP4 stream — no Facebook login, no app install.",
    quirks:
      "Facebook serves three distinct video products with different URL shapes: regular feed videos (facebook.com/.../videos/...), Reels (facebook.com/reel/...), and Watch clips (fb.watch/...). All three resolve cleanly inside SnapTok, but the share sheet on iPhone surfaces a different Copy Link target for each. Reels copy the canonical /reel/ URL; Watch clips copy a short fb.watch link that SnapTok unwraps server-side. Once the MP4 is in Safari, iOS 17 and 18 sometimes preview it inline rather than triggering a download — when that happens, tap the share icon and choose Save to Files or Save Video. Long-form Facebook videos (>10 minutes) are chunked into MPEG-DASH segments; SnapTok stitches the chunks back into one MP4 on the server before serving the file, so the iPhone receives a single playable file rather than a manifest.",
    troubleshooting: [
      { issue: "Copy Link is missing on a Facebook Reel", fix: "Tap the three-dot icon on the Reel — Copy Link is the second option. The paper-plane icon does not include Copy Link on Reels." },
      { issue: "Video previews in Safari but won't download", fix: "Tap the share icon in Safari, then Save to Files or Save Video. iOS treats some MP4s as streamable and skips the download prompt." },
      { issue: "Downloaded file is silent", fix: "Some Facebook live recordings have separate audio tracks. SnapTok offers a Video + Audio combined download option — pick that variant." },
      { issue: "Long video downloads stop at 1-2 minutes", fix: "Facebook chunks long videos via DASH. SnapTok handles stitching server-side; retry the link and pick HD MP4 (single file) rather than HD stream." },
    ],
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
      { q: "Does it support fb.watch short links?", a: "Yes. SnapTok unwraps fb.watch URLs server-side and returns the canonical HD MP4." },
      { q: "Will the Facebook video keep its original quality?", a: "Yes. SnapTok returns the highest stream Facebook publishes — typically 1080p H.264 with stereo AAC audio." },
    ],
  },
  "facebook-android": {
    slug: "facebook-video-downloader-android",
    platform: "Facebook",
    device: "Android",
    toolPath: "/facebook-video-downloader",
    title: "Facebook Video Downloader for Android — HD MP4 | SnapTok",
    description: "Download Facebook videos, Reels and Watch clips on Android in HD MP4 using Chrome — no app install, no signup, free.",
    intro:
      "On Android, tapping a Facebook video link in Messenger or WhatsApp usually hands it straight to the Facebook app via Intent. The Facebook app then hides any save action. SnapTok stays in the browser: paste the URL into Chrome and the underlying HD MP4 streams through the Android Download Manager into /Download, with MediaStore surfacing it to your Gallery automatically.",
    quirks:
      "Facebook serves three URL shapes on Android — facebook.com video posts, fb.watch short links and facebook.com/reel/ Reels — all of which resolve in SnapTok. The Android Facebook app uses Intent filters for both facebook.com and fb.watch, so a bare tap on a copied link will reopen the app instead of Chrome. Long-press in WhatsApp / Messages and choose Copy first. Once Chrome downloads the MP4, MediaStore surfaces it to the Gallery, but Samsung One UI sometimes groups it into a 'Browser' or 'Downloads' album rather than 'Camera'; that's expected. For long Facebook Live recordings, SnapTok stitches DASH chunks server-side so Chrome receives a single playable MP4 instead of a manifest your Android Gallery cannot parse. Chrome on Android 13+ asks for notification permission once so you can see download progress in the system tray — granting it is harmless.",
    troubleshooting: [
      { issue: "Facebook app opens instead of Chrome", fix: "Long-press the link in WhatsApp/Messages, Copy, paste into SnapTok in Chrome. To stop permanently: Settings > Apps > Facebook > Open by default > clear." },
      { issue: "Downloaded file appears in 'Downloads' album not 'Camera'", fix: "Samsung One UI separates browser downloads. Long-press in Gallery > Move to Album to relocate it." },
      { issue: "Long Facebook video downloads as a tiny .mpd file", fix: "That's a DASH manifest, not the video. Re-paste the link in SnapTok and pick HD MP4 (single file) — SnapTok stitches the chunks server-side." },
      { issue: "Download stalls on slow 4G", fix: "Facebook's CDN throttles parallel requests on mobile. Pause other downloads in Chrome and retry — SnapTok resumes from the last chunk." },
    ],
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
      { q: "Does it support fb.watch links on Android?", a: "Yes. SnapTok unwraps fb.watch short URLs and returns the underlying HD MP4." },
      { q: "Why does the Facebook app keep opening when I tap the link?", a: "Android Intent filters route facebook.com URLs to the app. Long-press > Copy first, then paste into SnapTok." },
    ],
  },
  "twitter-iphone": {
    slug: "twitter-video-downloader-iphone",
    platform: "X",
    device: "iPhone",
    toolPath: "/twitter-video-downloader",
    title: "X (Twitter) Video Downloader for iPhone — HD MP4 | SnapTok",
    description: "Save X (Twitter) videos and GIFs to your iPhone in HD MP4 using Safari — no app, no signup. Both x.com and twitter.com URLs supported. Works on iOS 16, 17 and 18.",
    intro:
      "X (formerly Twitter) does not offer any official Save Video option in its iPhone app. The Share menu exposes Copy Link, but tapping a video itself only opens the full-screen player. SnapTok runs in Safari, accepts both x.com and twitter.com URLs (they resolve to the same tweet), and downloads the underlying HD MP4 — including GIFs, which X actually serves as silent MP4 streams.",
    quirks:
      "X's video pipeline on iPhone has two quirks worth knowing. First, every 'GIF' on X is actually a silent H.264 MP4 — SnapTok respects that and returns an MP4 you can re-share as a real GIF on iOS using the Shortcuts app. Second, X serves videos at three resolutions (small, medium, HD) and the official iOS app picks based on your bandwidth; SnapTok always offers the HD variant explicitly so you can keep the highest quality even on 4G. Both x.com and twitter.com URLs work — X redirected the domain in 2024 but kept legacy URLs resolvable. On iOS 17 and 18, Safari sometimes plays the MP4 inline instead of prompting a download; tap the share icon and choose Save Video to push it to the Camera Roll, or Save to Files for a cleaner re-export path. Quote-tweet videos resolve to the original tweet's CDN URL, so paste the original quoted tweet's link for the cleanest result.",
    troubleshooting: [
      { issue: "x.com link redirects but SnapTok says 'not found'", fix: "Some quote-tweet wrappers strip the video reference. Open the original quoted tweet and copy its link instead." },
      { issue: "Video plays in Safari but Save to Photos is missing", fix: "Tap the share icon in the Safari player, then Save Video. iOS hides the download prompt for inline-playable MP4s." },
      { issue: "GIF saves as MP4 instead of an animated image", fix: "X serves all 'GIFs' as silent MP4. Use the iOS Shortcuts 'Convert to GIF' action if you need a true .gif file." },
      { issue: "Downloaded video has no audio", fix: "Check if the original tweet's video is muted (a small mute icon in the player). X strips audio at the source for some uploads." },
    ],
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
      { q: "Does it accept both x.com and twitter.com links?", a: "Yes. Both domains resolve to the same tweet, and SnapTok handles either URL shape." },
      { q: "Can I download a quote-tweet's video?", a: "Open the original quoted tweet and copy its link. SnapTok needs the source tweet, not the quote-wrapper." },
    ],
  },
  "twitter-android": {
    slug: "twitter-video-downloader-android",
    platform: "X",
    device: "Android",
    toolPath: "/twitter-video-downloader",
    title: "X (Twitter) Video Downloader for Android — HD MP4 | SnapTok",
    description: "Download X (Twitter) videos and GIFs on Android in HD MP4 using Chrome — no app, no signup. Both x.com and twitter.com supported. Free and fast.",
    intro:
      "Tapping an x.com link on Android usually routes to the X app via Intent — and the X app has no Save Video option. SnapTok stays in the browser: paste the tweet URL into Chrome, pick HD MP4 and the file comes down through the Android Download Manager into /Download, where the MediaStore surfaces it to your Gallery automatically.",
    quirks:
      "X's 'GIFs' on Android are actually silent H.264 MP4s — SnapTok returns them as MP4 by default, which is what every Android Gallery and messaging app expects. If you specifically need a .gif file, use a Files app convert action or a dedicated MP4-to-GIF app from Play Store. X serves three quality tiers (small / medium / HD) and the X app picks based on your bandwidth; SnapTok always exposes the HD tier so you keep maximum quality even on 4G. Both x.com and twitter.com URLs resolve identically — the 2024 rename kept legacy links working. On Android Intent routing: a tap on any x.com URL inside WhatsApp / Telegram / Messages opens the X app instead of Chrome. The fix is long-press > Copy, then paste into SnapTok. You can disable this permanently in Settings > Apps > X > Open by default > clear supported links.",
    troubleshooting: [
      { issue: "Tapping the tweet link opens the X app", fix: "Long-press the link, Copy, paste into SnapTok in Chrome. To stop this permanently: Settings > Apps > X > Open by default > clear." },
      { issue: "Quote-tweet wrapper says no video found", fix: "Open the original quoted tweet on x.com and copy its link — SnapTok needs the source tweet, not the quote." },
      { issue: "Downloaded GIF has no animation in Gallery", fix: "X serves GIFs as MP4. They animate when played, but Android Gallery shows a static thumbnail. Open with a video player to confirm motion." },
      { issue: "File saves with no audio", fix: "The original tweet's video may be muted at source. Check the tweet's player for a mute icon — X strips audio for some uploads." },
    ],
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
      { q: "Why does the X app keep opening when I tap the link?", a: "Android Intent filters route x.com to the X app. Long-press > Copy first, then paste into SnapTok in Chrome." },
      { q: "Does it support twitter.com legacy URLs?", a: "Yes. Both x.com and twitter.com resolve to the same tweet and SnapTok handles either." },
    ],
  },
  "pinterest-iphone": {
    slug: "pinterest-video-downloader-iphone",
    platform: "Pinterest",
    device: "iPhone",
    toolPath: "/pinterest-downloader",
    title: "Pinterest Video Downloader for iPhone — HD & Images | SnapTok",
    description: "Save Pinterest videos (Idea Pins) and full-resolution images to your iPhone in HD using Safari — no app, no signup, free. Handles pin.it short URLs.",
    intro:
      "Pinterest's iPhone app does not offer a Save to Photos action for video Pins or Idea Pins, and the Save button inside the app only saves the Pin to your boards — not to your device. SnapTok runs in Safari, accepts both pinterest.com and pin.it short URLs, and returns the underlying HD MP4 for video Pins or the original full-resolution JPEG for image Pins.",
    quirks:
      "Pinterest serves three Pin types that behave very differently. Static image Pins resolve to a single full-resolution JPEG (often 1000x1500 portrait) — SnapTok serves the original, not Pinterest's thumbnail. Video Pins return an HD MP4 in the original aspect ratio (commonly 9:16 or 1:1). Idea Pins are multi-slide stories that can mix images and short video clips; SnapTok unpacks each slide as its own download. The share sheet on iPhone produces pin.it short URLs by default — those resolve cleanly inside SnapTok. On iOS 17 and 18, Safari sometimes inlines video Pins as previews instead of triggering a download; tap the share icon in the preview and choose Save Video to push the MP4 into your Camera Roll, or Save to Files to keep a clean re-share copy. Portrait image Pins keep their original aspect ratio when imported into Photos — iOS does not auto-crop them.",
    troubleshooting: [
      { issue: "pin.it short link won't open in SnapTok", fix: "SnapTok unwraps pin.it server-side. If you see 'not found', the Pin was deleted or made private — paste a different Pin URL." },
      { issue: "Image Pin saves as a small thumbnail", fix: "SnapTok always offers the Original size — make sure you tap the Original variant, not Web (used for re-pinning)." },
      { issue: "Idea Pin only saves one slide", fix: "SnapTok lists each slide separately. Scroll the result list and tap Download on each slide." },
      { issue: "Video Pin plays inline instead of downloading", fix: "Tap the share icon inside the Safari player, then Save Video or Save to Files." },
    ],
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
      { q: "Does it accept pin.it short URLs?", a: "Yes. SnapTok unwraps pin.it links server-side and returns the underlying HD MP4 or full-resolution image." },
      { q: "Can I download a multi-slide Idea Pin in one go?", a: "Each slide is offered as a separate download — iOS doesn't unpack zips inline, so SnapTok lists slides individually for one-tap saving." },
    ],
  },
  "pinterest-android": {
    slug: "pinterest-video-downloader-android",
    platform: "Pinterest",
    device: "Android",
    toolPath: "/pinterest-downloader",
    title: "Pinterest Video Downloader for Android — HD & Images | SnapTok",
    description: "Download Pinterest videos, Idea Pins and full-resolution images on Android in HD using Chrome — no app, no signup, free. Handles pin.it short URLs.",
    intro:
      "Pinterest on Android does not offer a 'save to device' option — the in-app Save button only saves Pins to your boards. Tapping a pinterest.com or pin.it link from Messages or WhatsApp usually reopens the Pinterest app via Intent. SnapTok stays in Chrome: paste the URL, pick the variant and Android's Download Manager streams the HD MP4 or full-resolution image into /Download, where the MediaStore surfaces it to your Gallery.",
    quirks:
      "Pinterest serves three Pin types and SnapTok handles each differently on Android. Static image Pins return the original JPEG (typically 1000x1500 portrait) — the Android Gallery indexes it under /Download. Video Pins return an HD MP4 in the source aspect ratio (often 9:16) — Samsung's One UI Gallery groups these under 'Browser' or 'Downloads' rather than 'Camera', which is by design. Idea Pins are multi-slide stories combining images and short video; SnapTok unpacks each slide and offers it separately because Android browsers cannot package multi-MP4 downloads. pin.it short URLs are resolved server-side — paste them as-is. The Pinterest app uses Intent filters on both pinterest.com and pin.it: a bare link tap reopens the Pinterest app. Long-press > Copy in WhatsApp / Telegram, then paste into SnapTok in Chrome. To stop the Intent routing permanently: Settings > Apps > Pinterest > Open by default > clear.",
    troubleshooting: [
      { issue: "Pinterest app opens instead of Chrome", fix: "Long-press the link, Copy, paste into SnapTok. To stop permanently: Settings > Apps > Pinterest > Open by default > clear." },
      { issue: "Video Pin saves but Gallery doesn't show it", fix: "Open Files / My Files and play from Downloads. MediaStore reindex usually catches up within a minute." },
      { issue: "Idea Pin only saves one slide", fix: "SnapTok lists every slide separately — scroll the result list and tap Download on each." },
      { issue: "Image saves as low-res", fix: "Tap the Original variant in SnapTok's result list (not Web). Pinterest's Web variant is for re-pinning, not for archiving." },
    ],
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
      { q: "Does it accept pin.it short links on Android?", a: "Yes. SnapTok unwraps pin.it server-side and returns the underlying HD MP4 or full-resolution JPEG." },
      { q: "Why does the Pinterest app keep opening?", a: "Android Intent filters route pinterest.com and pin.it to the app. Long-press > Copy, then paste into SnapTok in Chrome." },
    ],
  },
};