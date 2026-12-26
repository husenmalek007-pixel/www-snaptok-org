import type { PlatformSlug } from "./platforms";

export interface PlatformExtra {
  howToTitle: string;
  howToSteps: { title: string; body: string }[];
  whyTitle: string;
  whyBullets: { title: string; body: string }[];
  extraFaqs: { q: string; a: string }[];
}

export const PLATFORM_EXTRAS: Partial<Record<PlatformSlug, PlatformExtra>> = {
  tiktok: {
    howToTitle: "How to Download TikTok Videos Without Watermark",
    howToSteps: [
      {
        title: "Copy the TikTok video link",
        body: "Open the TikTok app or tiktok.com in a browser, tap the Share arrow on any public video and choose Copy link. Both full tiktok.com/@user/video/… URLs and vm.tiktok.com short links are supported, as well as TikTok Photo Mode slideshows and TikTok Stories from public creators.",
      },
      {
        title: "Paste it into snaptok.org",
        body: "Return to this page and paste the URL in the download box above. SnapTok reaches TikTok's public CDN, strips the visible TikTok logo watermark, and returns the original HD MP4 — usually 720p or 1080p depending on how the creator uploaded the clip. Nothing is re-encoded, so the round-trip is limited mainly by your own connection speed.",
      },
      {
        title: "Save HD MP4 or MP3 audio",
        body: "Pick HD MP4 for the full video, SD MP4 for a smaller file on slow data, or MP3 to extract just the trending sound. The file saves directly to your iPhone Camera Roll, Android Gallery or desktop Downloads folder — no TikTok account, no installer, and no watermark added by SnapTok.",
      },
    ],
    whyTitle: "Why Use SnapTok for TikTok?",
    whyBullets: [
      { title: "True no-watermark output", body: "We remove the moving TikTok logo and username overlay, not just crop them — so nothing pops back in at the edges." },
      { title: "HD 1080p when available", body: "SnapTok always requests the highest resolution TikTok has published for that clip, up to 1080p." },
      { title: "Works on iPhone Safari", body: "Direct .mp4 download via Save to Files → Photos, tested on iOS 17 and iOS 18." },
      { title: "Photo Mode + Stories", body: "Not just videos — SnapTok also handles TikTok Photo Mode carousels and public TikTok Stories." },
    ],
    extraFaqs: [
      { q: "Will the TikTok creator know I downloaded their video?", a: "No. TikTok does not notify creators when their public videos are downloaded via snaptok.org, and we do not interact with their account or analytics." },
      { q: "Can SnapTok remove the watermark from someone else's TikTok?", a: "Technically yes for any public video — but you should only republish content you have rights to. Use watermark-free downloads for personal archives, allowed remix workflows, journalistic citation, or your own uploads." },
      { q: "Does it work with TikTok Live replays?", a: "Only once the Live has ended and the replay is saved to the creator's public profile as a normal video. Ongoing Live streams cannot be downloaded." },
      { q: "What TikTok URL formats are supported?", a: "Full desktop URLs (tiktok.com/@handle/video/id), mobile share links (vm.tiktok.com/…), TikTok Shorts, Photo Mode posts and TikTok Stories from public creators." },
      { q: "Is there a daily download limit?", a: "SnapTok is free with no hard daily cap for normal personal use. Automated scraping is rate-limited to keep the service fast for everyone." },
      { q: "Which countries is SnapTok available in?", a: "SnapTok works globally wherever TikTok itself is reachable, including the US, UK, EU, India (via web), Southeast Asia and LATAM. Requests are served from a global edge network, so latency stays low wherever you are." },
    ],
  },
  "tiktok-mp3": {
    howToTitle: "How to Convert TikTok Videos to MP3 Audio",
    howToSteps: [
      {
        title: "Copy the TikTok video or sound link",
        body: "Open TikTok, tap Share on the public video that contains the sound you want, and choose Copy link. SnapTok accepts normal tiktok.com/@handle/video/... URLs plus mobile vm.tiktok.com short links and resolves them before extracting the audio track.",
      },
      {
        title: "Paste the link into the TikTok MP3 converter",
        body: "Paste the TikTok URL into the converter box at the top of this page. SnapTok reads the source media, separates the audio stream from the video, and prepares a clean MP3 without adding a watermark, voice tag, signup wall, or software installer.",
      },
      {
        title: "Download the MP3 to your device",
        body: "Choose the MP3 option and save the audio file to iPhone Files, Android Downloads, Mac, Windows, Chromebook, or any browser-based device. Use the audio only for personal listening, allowed editing workflows, or content you own or have permission to reuse.",
      },
    ],
    whyTitle: "Why Use SnapTok for TikTok Audio?",
    whyBullets: [
      {
        title: "Audio-first extraction",
        body: "This page is tuned for TikTok sounds, voiceovers, remixes, podcast clips, classroom examples, and creator reference audio — not just a video download button with a renamed file.",
      },
      {
        title: "Clean MP3 files",
        body: "SnapTok returns a standard MP3 that opens in music players, CapCut, Premiere Pro, GarageBand, Audacity, Google Drive, and messaging apps without a TikTok watermark overlay or extra intro audio.",
      },
      {
        title: "Mobile-friendly saving",
        body: "On iPhone and Android, the converter works in Safari or Chrome with no app install. Save the MP3 to Files or Downloads, then import it into your editor or offline playlist.",
      },
      {
        title: "Privacy-conscious conversion",
        body: "SnapTok does not require a TikTok login and does not publish, store, or display the links you paste. Only public TikTok videos can be converted.",
      },
    ],
    extraFaqs: [
      {
        q: "Can I download only the sound from a TikTok video?",
        a: "Yes. Paste a public TikTok video link and choose MP3. SnapTok extracts the audio track so you do not need to download the full MP4 first.",
      },
      {
        q: "Does TikTok to MP3 work on iPhone?",
        a: "Yes. Open snaptok.org/tiktok-to-mp3 in Safari, paste the link, convert, then save the MP3 to the Files app or share it into an audio editor.",
      },
      {
        q: "What TikTok audio quality does SnapTok save?",
        a: "SnapTok requests the best audio stream TikTok exposes for that public video and packages it as a standard MP3 suitable for offline listening and editing.",
      },
      {
        q: "Can I convert private TikTok videos to MP3?",
        a: "No. Private videos, friends-only videos, deleted posts, and content behind login permissions cannot be converted. SnapTok supports public TikTok URLs only.",
      },
      {
        q: "Is TikTok MP3 download legal?",
        a: "Only download or reuse TikTok audio when you own the content, have permission, or are using it in a lawful personal, educational, editorial, or fair-use context.",
      },
      {
        q: "Do I need an app or browser extension?",
        a: "No. The TikTok to MP3 converter runs in your browser on iPhone, Android, Windows, macOS, Linux, and Chromebook with no extension or account signup.",
      },
    ],
  },
  instagram: {
    howToTitle: "How to Download Instagram Videos & Reels",
    howToSteps: [
      {
        title: "Copy the Instagram link",
        body: "Open instagram.com or the Instagram app, tap the paper-plane / share icon on any public Reel, feed video or IGTV post, then choose Copy link. SnapTok supports instagram.com/reel/…, /p/… and /tv/… URLs from public accounts.",
      },
      {
        title: "Paste it into snaptok.org",
        body: "Return to this page and paste the link in the box above. SnapTok fetches the underlying MP4 directly from Instagram's CDN (scontent.cdninstagram.com), keeping the original bitrate and aspect ratio — no re-encoding, no logo overlay added.",
      },
      {
        title: "Save HD MP4 or MP3 audio",
        body: "Choose HD MP4 to keep the full 1080×1920 Reel, standard MP4 to save on data, or MP3 to grab just the trending audio. The file downloads straight to iOS Photos, Android Gallery or your desktop Downloads folder — no Instagram login and no watermark added by SnapTok.",
      },
    ],
    whyTitle: "Why Use SnapTok for Instagram?",
    whyBullets: [
      { title: "Reels + feed + IGTV", body: "One tool handles public Reels, feed videos and IGTV, including 90-second Reels and longer IGTV uploads." },
      { title: "Original 1080p quality", body: "Instagram compresses on auto-play; SnapTok pulls the source MP4 before that compression so saved files look sharper than screen recordings." },
      { title: "Carousel-aware", body: "Paste a carousel post and each image or video slide can be saved individually at full resolution." },
      { title: "No Instagram login needed", body: "Save public Reels and posts without ever handing over your account credentials — safer than any Chrome extension." },
    ],
    extraFaqs: [
      { q: "Can SnapTok download private Instagram accounts?", a: "No. Only publicly visible Instagram Reels and posts can be downloaded. Private accounts require a follow approval and stay private." },
      { q: "Will the Instagram user know I saved their Reel?", a: "No. Instagram only notifies for screenshots of disappearing DMs — not for downloads of public Reels or feed posts saved through snaptok.org." },
      { q: "Can I download Instagram Stories?", a: "No. Instagram Stories are not supported yet." },
      { q: "Does it work with Instagram Photo carousels?", a: "Yes. Paste the carousel post URL and you can save each slide — photo or video — one at a time at full 1080p resolution." },
      { q: "Is downloading Reels legal?", a: "Instagram's Terms restrict republishing others' content without permission. Downloading for personal offline viewing, fair-use citation, or content you own is generally accepted; commercial reuse requires the creator's permission." },
      { q: "Which devices does the Instagram downloader support?", a: "Any device with a modern browser: iPhone (Safari), Android (Chrome), iPad, Windows, macOS, Linux and Chromebook. No app install required." },
    ],
  },
  twitter: {
    howToTitle: "How to Download X (Twitter) Videos & GIFs Free",
    howToSteps: [
      {
        title: "Copy the tweet link",
        body: "On x.com, twitter.com or the X mobile app, tap the Share icon under the tweet that contains the video or GIF and choose Copy link. Both x.com/user/status/… and legacy twitter.com/… URLs are supported, plus t.co short links.",
      },
      {
        title: "Paste it into snaptok.org",
        body: "Drop the URL into the box above. SnapTok pulls the underlying MP4 straight from X's video CDN (video.twimg.com), automatically converting tweet GIFs to true MP4 (X stores GIFs as silent MP4 internally). The file is passed through without re-encoding.",
      },
      {
        title: "Save HD MP4 or MP3 audio",
        body: "Choose the highest resolution the tweet exposes — usually 720p or 1080p depending on the uploader — or extract MP3 audio for podcast clips and quotes. The file saves directly to your iPhone Camera Roll, Android Gallery or desktop Downloads folder, with no watermark added by SnapTok.",
      },
    ],
    whyTitle: "Why Use SnapTok for X (Twitter)?",
    whyBullets: [
      { title: "Videos and GIFs in one tool", body: "Native tweet videos and animated GIFs both save as playable MP4 — no conversion step needed." },
      { title: "Original tweet quality", body: "SnapTok requests the highest bitrate variant X publishes so saved clips are sharper than screen recordings." },
      { title: "x.com and twitter.com aware", body: "URL migration is handled transparently; both old and new domains resolve to the same source video." },
      { title: "No X Premium required", body: "Works without an X (Twitter) Premium / Blue subscription and without logging in to any account." },
    ],
    extraFaqs: [
      { q: "Will the tweet author know I downloaded their video?", a: "No. X does not notify users when their public tweet videos are downloaded via snaptok.org, and we do not touch their account or analytics." },
      { q: "Can SnapTok download videos from protected (private) tweets?", a: "No. Only public tweets can be downloaded — protected accounts require an approved follow and stay private." },
      { q: "How do I download a tweet GIF as an actual .gif file?", a: "X stores 'GIFs' as silent MP4s, so SnapTok returns MP4. To get a true .gif, save the MP4 first and convert it with any free MP4-to-GIF converter." },
      { q: "What video quality does SnapTok deliver?", a: "Whatever the tweet uploader published — usually 720p, often 1080p on newer posts. SnapTok never re-encodes downwards." },
      { q: "Does it work on iPhone Safari?", a: "Yes. On iOS, the download is delivered as a direct .mp4 that Safari opens and saves via Save to Files → Photos. Tested on iOS 17 and iOS 18." },
      { q: "Can I download Twitter Spaces or live broadcasts?", a: "No. SnapTok covers public tweet videos and GIFs only. Live Twitter Spaces audio and X Live broadcasts are not supported." },
    ],
  },
  linkedin: {
    howToTitle: "How to Download LinkedIn Videos Free",
    howToSteps: [
      { title: "Open the LinkedIn post", body: "Find the LinkedIn post or article that contains the video. Tap the three-dot menu on the post and choose Copy link to post." },
      { title: "Paste into snaptok.org", body: "Return to this page and paste the linkedin.com/posts/… or linkedin.com/feed/update/… URL in the box above." },
      { title: "Download the MP4", body: "SnapTok extracts the native LinkedIn MP4 stream so you can save it for reference, repurpose it into a case study, or archive your own posts." },
    ],
    whyTitle: "Why Use SnapTok for LinkedIn?",
    whyBullets: [
      { title: "Saves the original upload", body: "LinkedIn re-compresses video on auto-play; SnapTok pulls the file before that compression so the saved copy is sharper." },
      { title: "No LinkedIn login required", body: "You can download public LinkedIn videos without ever signing in — useful when researching competitors or industry voices." },
      { title: "Built for B2B workflows", body: "Save talks, conference highlights and product demos to share internally in Slack, Notion or your company wiki." },
    ],
    extraFaqs: [
      { q: "Can I download videos from LinkedIn Learning?", a: "No. LinkedIn Learning is a paid course platform with DRM. SnapTok only handles ordinary public feed videos." },
      { q: "Does SnapTok work with LinkedIn Live replays?", a: "Yes — once a LinkedIn Live event has ended and the replay is posted publicly to the feed, the replay URL works the same as any video post." },
      { q: "Will downloading notify the original poster?", a: "No. LinkedIn does not surface downloads to the poster, and SnapTok does not interact with their account." },
    ],
  },
  reddit: {
    howToTitle: "How to Download Reddit Videos Free",
    howToSteps: [
      { title: "Copy the Reddit post link", body: "Tap Share on the Reddit post (web, iOS or Android app) and choose Copy Link — works with v.redd.it short links and full reddit.com/r/.../comments/ URLs." },
      { title: "Paste it into snaptok.org", body: "Drop the link into the box above. SnapTok automatically merges Reddit's separate video and audio streams — most other tools save silent MP4s because Reddit hosts the two tracks apart." },
      { title: "Save the MP4 with sound", body: "Download the merged HD MP4 with synced audio. Works for r/funny clips, r/sports highlights, NSFW-tagged subs (where allowed) and crossposts." },
    ],
    whyTitle: "Why Use SnapTok for Reddit?",
    whyBullets: [
      { title: "Audio + video merged", body: "Reddit stores audio separately; SnapTok stitches it back so you get sound, not a silent MP4." },
      { title: "Crosspost-aware", body: "Paste a crosspost and we follow it back to the original v.redd.it source for the cleanest quality." },
      { title: "No app, no Reddit account", body: "Works in mobile Safari, Chrome and any desktop browser. No need to install the Reddit app or log in." },
    ],
    extraFaqs: [
      { q: "Why are most Reddit downloaders silent?", a: "Reddit serves video (DASH) and audio as two separate files. SnapTok downloads both and muxes them into one MP4 so your saved file has sound." },
      { q: "Can I download GIFs from Reddit?", a: "Yes — paste the post URL and SnapTok will return the MP4 version, which is smaller and plays on every device." },
      { q: "Does SnapTok download NSFW Reddit videos?", a: "SnapTok can fetch any publicly accessible Reddit post, including NSFW-tagged ones. You are responsible for following the subreddit's and Reddit's rules." },
    ],
  },
  snapchat: {
    howToTitle: "How to Download Snapchat Videos Free",
    howToSteps: [
      { title: "Open a Snapchat Spotlight or public profile", body: "Find a public Spotlight clip or a public profile story on snapchat.com or in the app, then tap Share → Copy link." },
      { title: "Paste the snapchat.com link", body: "Drop the link into snaptok.org. We only support publicly shared Spotlight URLs — private Snaps and direct messages cannot be downloaded." },
      { title: "Save the MP4", body: "Get the original-quality MP4 without the Snapchat logo overlay. Works on iPhone, Android, iPad and desktop." },
    ],
    whyTitle: "Why Use SnapTok for Snapchat?",
    whyBullets: [
      { title: "Public Spotlight only", body: "We respect Snapchat's privacy model — only public, shareable content is supported." },
      { title: "Original resolution", body: "Spotlight videos are often shot at 1080p; we save the highest version Snapchat publishes." },
      { title: "No screen recording needed", body: "Stop using QuickTime or third-party recorders that drop frames — SnapTok grabs the source file directly." },
    ],
    extraFaqs: [
      { q: "Can SnapTok download private Snaps or DMs?", a: "No. SnapTok cannot and will not access private Snaps, group chats or direct messages. Only publicly shared Spotlight content works." },
      { q: "Will the Snapchat creator know I saved their Spotlight?", a: "No. Spotlight is a public posting surface and SnapTok does not interact with the creator's account." },
      { q: "Does it work on iPhone?", a: "Yes. Paste the Snapchat share link in Safari on iOS, tap Download, then Save to Photos." },
    ],
  },
  spotify: {
    howToTitle: "How to Save Spotify Track Info Free",
    howToSteps: [
      { title: "Copy a Spotify track or playlist link", body: "Open the song in Spotify, tap the three-dot menu and choose Share → Copy Song Link. The URL looks like open.spotify.com/track/…." },
      { title: "Paste into snaptok.org", body: "We look up the track's public metadata (title, artist, album, cover art) and find a matching MP3 from a legal public source where one exists." },
      { title: "Save the cover art or share the link", body: "Download the high-resolution cover art for moodboards, or copy the formatted track info for podcast show notes and content credits." },
    ],
    whyTitle: "Why Use SnapTok for Spotify?",
    whyBullets: [
      { title: "Respects Spotify's DRM", body: "Spotify audio is DRM-protected and we do not bypass it. SnapTok focuses on the public metadata and artwork instead." },
      { title: "High-res cover art", body: "Grab the 640×640 cover art that Spotify displays on its website — perfect for blog posts and creator credits." },
      { title: "Podcast & content credits", body: "Copy a clean, formatted citation for any Spotify track in one click." },
    ],
    extraFaqs: [
      { q: "Can SnapTok download the actual Spotify audio?", a: "Spotify audio is DRM-protected. SnapTok does not bypass DRM. We surface public metadata and link to legal sources where available." },
      { q: "Does this work for podcasts?", a: "Yes — paste a Spotify podcast episode link and we will show metadata and the RSS-hosted MP3 when the publisher exposes one publicly." },
      { q: "Is downloading cover art legal?", a: "Cover art is copyrighted by the rights holder. Use it for personal reference, editorial review or with permission for commercial work." },
    ],
  },
  threads: {
    howToTitle: "How to Download Threads Videos Free",
    howToSteps: [
      { title: "Copy the Threads post link", body: "On threads.net (or the Threads app), tap the paper-plane icon under the post and choose Copy link." },
      { title: "Paste it into snaptok.org", body: "Drop the threads.net/@user/post/… link in the box above. SnapTok pulls the underlying MP4 hosted on Meta's CDN." },
      { title: "Save the MP4 in HD", body: "Download the original HD MP4 without re-encoding. Works whether the post is video, carousel or a single image." },
    ],
    whyTitle: "Why Use SnapTok for Threads?",
    whyBullets: [
      { title: "HD MP4 from Meta's CDN", body: "We fetch the same file Threads serves on web, so quality matches what you see in the feed." },
      { title: "No Instagram login needed", body: "Threads videos can be saved without the linked Instagram account credentials." },
      { title: "Carousel-aware", body: "If a Threads post has multiple media items, you can save each one individually." },
    ],
    extraFaqs: [
      { q: "Does SnapTok work with private Threads accounts?", a: "No. Only publicly visible Threads posts can be downloaded — private profiles require a follow approval." },
      { q: "Can I download Threads replies?", a: "Yes, as long as the reply contains media and is publicly accessible at a threads.net URL." },
      { q: "Will the original poster see my download?", a: "No. Meta does not notify Threads users when their posts are downloaded via snaptok.org." },
    ],
  },
};