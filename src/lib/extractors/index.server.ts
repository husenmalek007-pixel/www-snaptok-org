import type { Extractor, MediaInfo } from "./types";
import { ExtractorError } from "./types";
import { allInOneExtractor } from "./all-in-one.server";
import type { PlatformSlug } from "@/lib/platforms";

const EXTRACTORS: Extractor[] = [allInOneExtractor];

const PATTERNS: { slug: PlatformSlug; re: RegExp }[] = [
  { slug: "tiktok", re: /(?:tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)/i },
  { slug: "instagram", re: /instagram\.com/i },
  { slug: "facebook", re: /(?:facebook\.com|fb\.watch|fb\.com)/i },
  { slug: "twitter", re: /(?:twitter\.com|x\.com)/i },
  { slug: "pinterest", re: /(?:pinterest\.[a-z.]+|pin\.it)/i },
];

export function detectPlatform(url: string): PlatformSlug | null {
  for (const p of PATTERNS) if (p.re.test(url)) return p.slug;
  return null;
}

export async function runExtractor(url: string): Promise<MediaInfo> {
  const slug = detectPlatform(url);
  if (!slug) throw new ExtractorError("Unsupported or unrecognized URL. Paste a link from TikTok, Instagram, Facebook, X or Pinterest.");
  const ex = EXTRACTORS.find((e) => e.matches(url));
  if (!ex) {
    return {
      platform: slug,
      sourceUrl: url,
      comingSoon: true,
      downloads: [],
      title: `${slug} downloader is coming soon`,
    };
  }
  return ex.extract(url);
}