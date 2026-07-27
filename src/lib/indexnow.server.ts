import { SITE_HOST, siteUrl } from "@/lib/site-url";
// IndexNow ping helper. Notifies Bing, Yandex, Naver, Seznam and other
// participating engines when URLs change. Google does NOT use IndexNow.
//
// Key file: public/947aab197a3907100c26098e5f293a1b.txt — must equal the key.

export const INDEXNOW_KEY = "947aab197a3907100c26098e5f293a1b";
export const INDEXNOW_HOST = SITE_HOST;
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
  siteUrl("/"),
  siteUrl("/tiktok-downloader"),
  siteUrl("/instagram-downloader"),
  siteUrl("/facebook-video-downloader"),
  siteUrl("/twitter-video-downloader"),
  siteUrl("/pinterest-downloader"),
  siteUrl("/youtube-downloader"),
  siteUrl("/youtube-shorts-downloader"),
  siteUrl("/reddit-video-downloader"),
  siteUrl("/reels-downloader"),
  siteUrl("/story-downloader"),
  siteUrl("/photo-downloader"),
  siteUrl("/tiktok-to-mp3"),
  siteUrl("/tiktok-story-downloader"),
  siteUrl("/tiktok-slideshow-downloader"),
  siteUrl("/tiktok-thumbnail-downloader"),
  siteUrl("/tiktok-profile-downloader"),
  siteUrl("/tiktok-profile-picture-downloader"),
  siteUrl("/tiktok-pfp-downloader"),
  siteUrl("/bulk-video-downloader"),
  siteUrl("/snapchat-downloader"),
  siteUrl("/vimeo-downloader"),
  siteUrl("/twitch-downloader"),
  siteUrl("/linkedin-video-downloader"),
  siteUrl("/soundcloud-downloader"),
  siteUrl("/spotify-downloader"),
  siteUrl("/threads-downloader"),
  siteUrl("/dailymotion-downloader"),
  siteUrl("/blog"),
];
