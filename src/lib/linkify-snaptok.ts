// Auto-link a small set of brand-relevant keywords to https://www.snaptok.org
// in markdown content. Each keyword is linked at most ONCE per document,
// case-insensitive, word-bounded, and never inside existing links, code
// spans, code fences, headings, or HTML attributes.

export const SNAPTOK_URL = "https://www.snaptok.org";

export const SNAPTOK_KEYWORDS: { phrase: string; anchor?: string }[] = [
  { phrase: "tiktok video downloader", anchor: "TikTok video downloader" },
  { phrase: "tiktok downloader", anchor: "TikTok downloader" },
  { phrase: "short video platform", anchor: "short video platform" },
  { phrase: "social network", anchor: "social network" },
  { phrase: "video downloader tools", anchor: "video downloader tools" },
  { phrase: "snaptok", anchor: "Snaptok" },
];

const PROTECTED_PATTERNS: RegExp[] = [
  /```[\s\S]*?```/g, // fenced code
  /`[^`\n]+`/g, // inline code
  /\[[^\]]*\]\([^)]+\)/g, // existing markdown links
  /!\[[^\]]*\]\([^)]+\)/g, // images
  /<[^>]+>/g, // HTML tags
  /^#{1,6}\s.*$/gm, // headings
];

interface Region {
  start: number;
  end: number;
}

function collectProtected(src: string): Region[] {
  const regions: Region[] = [];
  for (const re of PROTECTED_PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(src)) !== null) {
      regions.push({ start: m.index, end: m.index + m[0].length });
    }
  }
  regions.sort((a, b) => a.start - b.start);
  return regions;
}

function isProtected(idx: number, regions: Region[]): boolean {
  for (const r of regions) {
    if (idx >= r.start && idx < r.end) return true;
    if (r.start > idx) break;
  }
  return false;
}

export function linkifySnaptok(markdown: string): string {
  if (!markdown) return markdown;
  let out = markdown;

  for (const { phrase, anchor } of SNAPTOK_KEYWORDS) {
    const protectedRegions = collectProtected(out);
    const re = new RegExp(`\\b(${escapeRegex(phrase)})\\b`, "i");
    const match = re.exec(out);
    if (!match) continue;
    if (isProtected(match.index, protectedRegions)) continue;

    const matched = match[0];
    const display = anchor ?? matched;
    // Standard markdown link -> renders as <a href="..."> (dofollow by default)
    const replacement = `[${display}](${SNAPTOK_URL})`;
    out = out.slice(0, match.index) + replacement + out.slice(match.index + matched.length);
  }

  return out;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
