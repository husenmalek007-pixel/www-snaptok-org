#!/usr/bin/env node
// Automated on-page SEO check.
// For every URL in the sitemap (or a filtered subset), verifies that the
// server-rendered HTML contains a title, meta description, a self-referencing
// canonical, complete OG + Twitter cards, and valid JSON-LD — and that those
// values are consistent with each other.
//
// Usage:
//   node scripts/verify-seo-tags.mjs [base] [--only=/blog] [--limit=40]

import { createReporter, fetchSitemapPaths, mapLimit, normalizeBase, toPath } from "./lib-verify.mjs";

const args = process.argv.slice(2);
const BASE = normalizeBase(args.find((a) => !a.startsWith("--")));
const only = (args.find((a) => a.startsWith("--only=")) || "").split("=")[1] || "";
const limit = Number((args.find((a) => a.startsWith("--limit=")) || "").split("=")[1] || 0);

// Pages that must always be audited even if the --only filter excludes them.
const KEY_PAGES = ["/", "/blog", "/tiktok-downloader", "/instagram-downloader", "/youtube-downloader", "/about"];

const r = createReporter(`Verifying on-page SEO tags on ${BASE}`);

let paths = [];
let CANONICAL_ORIGIN = BASE;
try {
  const locs = await fetchSitemapPaths(BASE);
  // The sitemap always advertises the production origin, even when this script
  // audits a preview/local build — canonical/og:url are compared against it.
  CANONICAL_ORIGIN = locs[0]?.match(/^https?:\/\/[^/]+/)?.[0] ?? BASE;
  paths = [...new Set(locs.map(toPath))];
} catch (e) {
  r.fail(e.message);
  r.finish();
}
if (only) paths = paths.filter((p) => p === only || p.startsWith(`${only}/`));
if (limit > 0) paths = paths.slice(0, limit);
paths = [...new Set([...KEY_PAGES.filter((p) => !only || p.startsWith(only)), ...paths])];

r.info(`auditing ${paths.length} pages\n`);

const meta = (html, attr, value) => {
  const re = new RegExp(`<meta[^>]+${attr}=["']${value}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag?.match(/content=["']([^"']*)["']/i)?.[1] ?? null;
};

function audit(path, html) {
  const issues = [];
  const warns = [];
  const url = `${CANONICAL_ORIGIN}${path === "/" ? "/" : path}`;

  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
  if (!title) issues.push("missing <title>");
  else if (/lovable (app|generated project)/i.test(title)) issues.push(`placeholder title: "${title}"`);
  else if (title.length > 65) warns.push(`title is ${title.length} chars (>65)`);

  const desc = meta(html, "name", "description");
  if (!desc) issues.push("missing meta description");
  else if (desc.length > 165) warns.push(`meta description is ${desc.length} chars (>165)`);

  const canonicalTag = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/gi) ?? [];
  if (canonicalTag.length === 0) issues.push("missing rel=canonical");
  if (canonicalTag.length > 1) issues.push(`${canonicalTag.length} canonical tags (must be exactly 1)`);
  const canonical = canonicalTag[0]?.match(/href=["']([^"']+)["']/i)?.[1] ?? "";
  if (canonical && toPath(canonical) !== path) issues.push(`canonical points to ${canonical}, expected ${url}`);
  if (canonical && !canonical.startsWith(CANONICAL_ORIGIN)) issues.push(`canonical uses a non-canonical host: ${canonical}`);

  const ogTitle = meta(html, "property", "og:title");
  const ogDesc = meta(html, "property", "og:description");
  const ogUrl = meta(html, "property", "og:url");
  const ogType = meta(html, "property", "og:type");
  if (!ogTitle) issues.push("missing og:title");
  if (!ogDesc) issues.push("missing og:description");
  if (!ogType) issues.push("missing og:type");
  if (!ogUrl) issues.push("missing og:url");
  else if (toPath(ogUrl) !== path) issues.push(`og:url points to ${ogUrl}, expected ${url}`);
  if (canonical && ogUrl && toPath(ogUrl) !== toPath(canonical)) issues.push("og:url and canonical disagree");

  const twCard = meta(html, "name", "twitter:card");
  if (!twCard) issues.push("missing twitter:card");
  const twTitle = meta(html, "name", "twitter:title") ?? ogTitle;
  if (!twTitle) issues.push("missing twitter:title (and no og:title fallback)");
  const ogImage = meta(html, "property", "og:image");
  const twImage = meta(html, "name", "twitter:image");
  if (ogImage && !twImage) issues.push("og:image set but twitter:image missing");
  if (ogImage && !/^https:\/\//.test(ogImage)) issues.push(`og:image is not an absolute https URL: ${ogImage}`);

  const ldBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  if (ldBlocks.length === 0) issues.push("no JSON-LD structured data");
  const types = [];
  for (const block of ldBlocks) {
    let parsed;
    try {
      parsed = JSON.parse(block);
    } catch {
      issues.push("JSON-LD block is not valid JSON");
      continue;
    }
    for (const node of [].concat(parsed["@graph"] ?? parsed)) {
      if (!node || typeof node !== "object") continue;
      if (!node["@type"]) issues.push("JSON-LD node missing @type");
      else types.push(...[].concat(node["@type"]));
    }
  }
  const isBlogPost = path.startsWith("/blog/") && !path.startsWith("/blog/category");
  if (isBlogPost) {
    if (!types.some((t) => /Article|BlogPosting|NewsArticle/.test(t))) issues.push("blog post has no Article/BlogPosting JSON-LD");
    if (!types.includes("BreadcrumbList")) issues.push("blog post has no BreadcrumbList JSON-LD");
  }
  if (path === "/blog" && !types.some((t) => /CollectionPage|Blog/.test(t))) {
    issues.push("/blog has no CollectionPage JSON-LD");
  }

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count === 0) issues.push("no <h1>");
  if (h1Count > 1) issues.push(`${h1Count} <h1> tags (expected 1)`);

  return { issues, warns };
}

const results = await mapLimit(paths, 6, async (p) => {
  const url = `${BASE}${p === "/" ? "/" : p}`;
  try {
    const res = await fetch(url, { headers: { "user-agent": "snaptok-seo-verifier" } });
    if (!res.ok) return { p, issues: [`HTTP ${res.status}`], warns: [] };
    // Non-HTML sitemap entries (feeds, .md, JSON catalogs) carry no head tags.
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("text/html")) return { p, issues: [], warns: [], skipped: true };
    return { p, ...audit(p, await res.text()) };
  } catch (e) {
    return { p, issues: [`fetch failed: ${String(e?.message || e)}`], warns: [] };
  }
});

let clean = 0;
let skipped = 0;
for (const { p, issues, warns, skipped: sk } of results) {
  if (sk) { skipped++; continue; }
  (warns ?? []).forEach((w) => r.warn(`${p} — ${w}`));
  if (issues.length === 0) { clean++; continue; }
  r.fail(`${p}`);
  issues.forEach((i) => console.error(`     - ${i}`));
}
r.pass(`${clean}/${results.length - skipped} HTML pages have complete, consistent SEO tags${skipped ? ` (${skipped} non-HTML entries skipped)` : ""}`);
r.finish();
