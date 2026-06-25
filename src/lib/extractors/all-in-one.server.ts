import type { Extractor, MediaInfo, DownloadLink } from "./types";
import { ExtractorError } from "./types";
import type { PlatformSlug } from "@/lib/platforms";

const ENDPOINT = "https://api.zm.io.vn/v1/social/autolink";

function platformFromUrl(url: string): PlatformSlug {
  if (/tiktok/i.test(url)) return "tiktok";
  if (/instagram/i.test(url)) return "instagram";
  if (/(facebook|fb\.watch|fb\.com)/i.test(url)) return "facebook";
  if (/(twitter|x\.com)/i.test(url)) return "twitter";
  if (/(pinterest|pin\.it)/i.test(url)) return "pinterest";
  if (/(youtube\.com|youtu\.be)/i.test(url)) return "youtube";
  if (/(reddit\.com|redd\.it)/i.test(url)) return "reddit";
  if (/soundcloud\.com/i.test(url)) return "soundcloud";
  if (/spotify\.com/i.test(url)) return "spotify";
  if (/twitch\.tv/i.test(url)) return "twitch";
  if (/linkedin\.com/i.test(url)) return "linkedin";
  if (/snapchat\.com/i.test(url)) return "snapchat";
  if (/vimeo\.com/i.test(url)) return "vimeo";
  if (/threads\.net/i.test(url)) return "threads";
  if (/(dailymotion\.com|dai\.ly)/i.test(url)) return "dailymotion";
  return "other";
}

export const allInOneExtractor: Extractor = {
  platform: "tiktok",
  matches: (url) => /^https?:\/\//i.test(url),
  extract: async (url) => {
    const key = process.env.RAPIDAPI_KEY;
    const platform = platformFromUrl(url);
    if (!key) {
      return {
        platform,
        sourceUrl: url,
        title: "Demo mode — RAPIDAPI_KEY missing",
        mock: true,
        downloads: [
          { label: "Sample video", type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", ext: "mp4" },
        ],
      };
    }

    let res: Response;
    try {
      res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          apikey: key,
          "content-type": "application/json",
        },
        body: JSON.stringify({ url }),
      });
    } catch {
      throw new ExtractorError("Could not reach extractor service.", 502);
    }
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new ExtractorError(`Extractor returned ${res.status}. ${text.slice(0, 200)}`, 502);
    }
    const json: any = await res.json();
    if (json?.error) throw new ExtractorError(String(json.message ?? "Could not process this URL."), 422);

    const medias: any[] = Array.isArray(json?.medias) ? json.medias : [];
    const downloads: DownloadLink[] = medias
      .filter((m) => m?.url)
      .map((m, i) => {
        const type: DownloadLink["type"] =
          m.type === "audio" ? "audio" : m.type === "image" ? "image" : "video";
        const quality = m.quality || m.resolution || (m.type === "audio" ? "MP3" : undefined);
        const ext = m.extension || (type === "audio" ? "mp3" : type === "image" ? "jpg" : "mp4");
        const label =
          type === "audio"
            ? "Audio (MP3)"
            : type === "image"
              ? `Image${medias.length > 1 ? ` ${i + 1}` : ""}`
              : `Video${quality ? ` · ${quality}` : ""}`;
        return { label, type, quality, url: m.url, ext };
      });

    if (downloads.length === 0) {
      throw new ExtractorError("No downloadable media found for this URL.", 422);
    }

    return {
      platform,
      sourceUrl: url,
      title: json?.title ?? undefined,
      author: json?.author ?? undefined,
      thumbnail: json?.thumbnail ?? undefined,
      duration: typeof json?.duration === "number" ? json.duration : undefined,
      downloads,
    };
  },
};