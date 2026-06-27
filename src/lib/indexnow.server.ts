// IndexNow ping helper. Notifies Bing, Yandex, Naver, Seznam and other
// participating engines when URLs change. Google does NOT use IndexNow.
//
// Key file: public/947aab197a3907100c26098e5f293a1b.txt — must equal the key.

export const INDEXNOW_KEY = "947aab197a3907100c26098e5f293a1b";
export const INDEXNOW_HOST = "snaptok.org";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;

export async function submitToIndexNow(urls: string[]): Promise<{
  ok: boolean;
  status: number;
  count: number;
  body?: string;
}> {
  const clean = Array.from(
    new Set(
      urls
        .map((u) => u.trim())
        .filter((u) => u.startsWith(`https://${INDEXNOW_HOST}/`)),
    ),
  ).slice(0, 10000);
  if (clean.length === 0) return { ok: false, status: 0, count: 0 };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: clean,
    }),
  });
  const body = await res.text().catch(() => "");
  return { ok: res.ok, status: res.status, count: clean.length, body };
}

// All canonical, indexable URLs on snaptok.org. Keep in sync with the
// sitemap when adding new public routes.
export const ALL_KNOWN_URLS: readonly string[] = [
  "https://snaptok.org/",
  "https://snaptok.org/tiktok-downloader",
  "https://snaptok.org/instagram-downloader",
  "https://snaptok.org/facebook-video-downloader",
  "https://snaptok.org/twitter-video-downloader",
  "https://snaptok.org/pinterest-downloader",
  "https://snaptok.org/youtube-downloader",
  "https://snaptok.org/youtube-shorts-downloader",
  "https://snaptok.org/reddit-video-downloader",
  "https://snaptok.org/reels-downloader",
  "https://snaptok.org/story-downloader",
  "https://snaptok.org/photo-downloader",
  "https://snaptok.org/tiktok-to-mp3",
  "https://snaptok.org/tiktok-story-downloader",
  "https://snaptok.org/tiktok-slideshow-downloader",
  "https://snaptok.org/tiktok-thumbnail-downloader",
  "https://snaptok.org/tiktok-profile-downloader",
  "https://snaptok.org/tiktok-profile-picture-downloader",
  "https://snaptok.org/tiktok-pfp-downloader",
  "https://snaptok.org/bulk-video-downloader",
  "https://snaptok.org/snapchat-downloader",
  "https://snaptok.org/vimeo-downloader",
  "https://snaptok.org/twitch-downloader",
  "https://snaptok.org/linkedin-video-downloader",
  "https://snaptok.org/soundcloud-downloader",
  "https://snaptok.org/spotify-downloader",
  "https://snaptok.org/threads-downloader",
  "https://snaptok.org/dailymotion-downloader",
  "https://snaptok.org/blog",
];