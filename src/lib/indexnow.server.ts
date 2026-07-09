// IndexNow ping helper. Notifies Bing, Yandex, Naver, Seznam and other
// participating engines when URLs change. Google does NOT use IndexNow.
//
// Key file: public/947aab197a3907100c26098e5f293a1b.txt — must equal the key.

export const INDEXNOW_KEY = "947aab197a3907100c26098e5f293a1b";
export const INDEXNOW_HOST = "www.snaptok.org";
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
  "https://www.snaptok.org/",
  "https://www.snaptok.org/tiktok-downloader",
  "https://www.snaptok.org/instagram-downloader",
  "https://www.snaptok.org/facebook-video-downloader",
  "https://www.snaptok.org/twitter-video-downloader",
  "https://www.snaptok.org/pinterest-downloader",
  "https://www.snaptok.org/youtube-downloader",
  "https://www.snaptok.org/youtube-shorts-downloader",
  "https://www.snaptok.org/reddit-video-downloader",
  "https://www.snaptok.org/reels-downloader",
  "https://www.snaptok.org/story-downloader",
  "https://www.snaptok.org/photo-downloader",
  "https://www.snaptok.org/tiktok-to-mp3",
  "https://www.snaptok.org/tiktok-story-downloader",
  "https://www.snaptok.org/tiktok-slideshow-downloader",
  "https://www.snaptok.org/tiktok-thumbnail-downloader",
  "https://www.snaptok.org/tiktok-profile-downloader",
  "https://www.snaptok.org/tiktok-profile-picture-downloader",
  "https://www.snaptok.org/tiktok-pfp-downloader",
  "https://www.snaptok.org/bulk-video-downloader",
  "https://www.snaptok.org/snapchat-downloader",
  "https://www.snaptok.org/vimeo-downloader",
  "https://www.snaptok.org/twitch-downloader",
  "https://www.snaptok.org/linkedin-video-downloader",
  "https://www.snaptok.org/soundcloud-downloader",
  "https://www.snaptok.org/spotify-downloader",
  "https://www.snaptok.org/threads-downloader",
  "https://www.snaptok.org/dailymotion-downloader",
  "https://www.snaptok.org/blog",
];