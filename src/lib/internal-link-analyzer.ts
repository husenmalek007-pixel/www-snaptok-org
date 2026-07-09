import { PLATFORMS, type PlatformConfig } from "@/lib/platforms";

export type LinkSuggestion = {
  fromPath: string;
  fromName: string;
  mentions: number;
  matchedTerms: string[];
  reason: string;
};

export type PageAnalysis = {
  target: PlatformConfig;
  suggestions: LinkSuggestion[];
  totalOpportunities: number;
};

function collectText(p: PlatformConfig): string {
  const parts = [
    p.tagline,
    p.description,
    p.answerBlock ?? "",
    ...p.features.flatMap((f) => [f.title, f.body]),
    ...p.steps.flatMap((s) => [s.title, s.body]),
    ...p.faqs.flatMap((f) => [f.q, f.a]),
  ];
  return parts.join(" \n ").toLowerCase();
}

function terms(p: PlatformConfig): string[] {
  const t = new Set<string>();
  t.add(p.brand.toLowerCase());
  t.add(p.shortName.toLowerCase());
  t.add(p.name.toLowerCase());
  return [...t].filter((x) => x.length > 2);
}

function countMatches(text: string, term: string): number {
  const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\b${safe}\\b`, "g");
  return (text.match(re) ?? []).length;
}

/**
 * For each downloader page, suggest OTHER downloader pages that should link to it.
 * A page is a candidate linker if its copy already mentions the target's brand/name
 * — meaning the intent is present but the internal link is missing.
 */
export function analyzeInternalLinks(): PageAnalysis[] {
  const cache = PLATFORMS.map((p) => ({ p, text: collectText(p), terms: terms(p) }));

  return PLATFORMS.map((target) => {
    const targetTerms = terms(target);
    const suggestions: LinkSuggestion[] = [];

    for (const { p: candidate, text } of cache) {
      if (candidate.path === target.path) continue;
      const hits: { term: string; count: number }[] = [];
      for (const term of targetTerms) {
        const c = countMatches(text, term);
        if (c > 0) hits.push({ term, count: c });
      }
      if (!hits.length) continue;
      const total = hits.reduce((s, h) => s + h.count, 0);
      suggestions.push({
        fromPath: candidate.path,
        fromName: candidate.name,
        mentions: total,
        matchedTerms: hits.map((h) => h.term),
        reason: `Mentions "${hits.map((h) => h.term).join('", "')}" ${total}× without linking to ${target.path}`,
      });
    }

    suggestions.sort((a, b) => b.mentions - a.mentions);
    return {
      target,
      suggestions,
      totalOpportunities: suggestions.length,
    };
  }).sort((a, b) => b.totalOpportunities - a.totalOpportunities);
}