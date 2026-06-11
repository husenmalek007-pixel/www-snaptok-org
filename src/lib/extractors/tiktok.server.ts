import type { Extractor, MediaInfo } from "./types";
import { ExtractorError } from "./types";

const TIKTOK_RE = /(?:tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)/i;

export const tiktokExtractor: Extractor = {
  platform: "tiktok",
  matches: (url) => TIKTOK_RE.test(url),
  extract: async (url) => {
    const key = process.env.RAPIDAPI_KEY;
    if (!key) return mock(url);

    // RapidAPI: tiktok-download-without-watermark
    const endpoint = `https://tiktok-download-without-watermark.p.rapidapi.com/analysis?url=${encodeURIComponent(url)}&hd=1`;
    let res: Response;
    try {
      res = await fetch(endpoint, {
        headers: {
          "x-rapidapi-key": key,
          "x-rapidapi-host": "tiktok-download-without-watermark.p.rapidapi.com",
        },
      });
    } catch (e) {
      throw new ExtractorError("Could not reach TikTok extractor service.", 502);
    }
    if (!res.ok) throw new ExtractorError(`Extractor returned ${res.status}`, 502);
    const json: any = await res.json();
    const d = json?.data;
    if (!d) throw new ExtractorError("This TikTok URL could not be processed.", 422);

    const downloads: MediaInfo["downloads"] = [];
    if (d.hdplay) downloads.push({ label: "HD Video (no watermark)", quality: "HD", type: "video", url: d.hdplay, ext: "mp4" });
    if (d.play) downloads.push({ label: "Video (no watermark)", quality: "SD", type: "video", url: d.play, ext: "mp4" });
    if (d.wmplay) downloads.push({ label: "Video (with watermark)", quality: "SD", type: "video", url: d.wmplay, ext: "mp4" });
    if (d.music) downloads.push({ label: "Audio (MP3)", type: "audio", url: d.music, ext: "mp3" });
    if (d.cover) downloads.push({ label: "Cover image", type: "image", url: d.cover, ext: "jpg" });

    return {
      platform: "tiktok",
      sourceUrl: url,
      title: d.title,
      author: d.author?.nickname || d.author?.unique_id,
      thumbnail: d.cover || d.origin_cover,
      duration: d.duration,
      downloads,
    };
  },
};

function mock(url: string): MediaInfo {
  return {
    platform: "tiktok",
    sourceUrl: url,
    title: "Demo TikTok — connect RapidAPI key to enable real downloads",
    author: "@snaptok_demo",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
    duration: 15,
    mock: true,
    downloads: [
      { label: "HD Video (demo)", quality: "HD", type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", ext: "mp4" },
      { label: "Audio (demo)", type: "audio", url: "https://www.w3schools.com/html/horse.mp3", ext: "mp3" },
    ],
  };
}