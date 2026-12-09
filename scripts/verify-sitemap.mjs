#!/usr/bin/env node
// Post-publish sitemap check for snaptok.org.
// Verifies:
//  1. Pruned URLs are absent from sitemap.xml
//  2. Canonical (merged) URLs are present
//  3. Every pruned URL returns HTTP 301 to its canonical target
// Usage: node scripts/verify-sitemap.mjs [https://www.snaptok.org]

const BASE = (process.argv[2] || "https://www.snaptok.org").replace(/\/$/, "");

// 11 downloader variants -> parent
const VARIANT_REDIRECTS = {
  "/tiktok-downloader-android": "/tiktok-downloader",
  "/tiktok-downloader-iphone": "/tiktok-downloader",
  "/tiktok-video-downloader-hd": "/tiktok-downloader",
  "/instagram-downloader-android": "/instagram-downloader",
  "/instagram-downloader-iphone": "/instagram-downloader",
  "/facebook-video-downloader-android": "/facebook-video-downloader",
  "/facebook-video-downloader-iphone": "/facebook-video-downloader",
  "/twitter-video-downloader-android": "/twitter-video-downloader",
  "/twitter-video-downloader-iphone": "/twitter-video-downloader",
  "/pinterest-video-downloader-android": "/pinterest-downloader",
  "/pinterest-video-downloader-iphone": "/pinterest-downloader",
};

// 21 blog duplicates -> canonical
const BLOG_REDIRECTS = {
  "/blog/how-to-download-tiktok-without-watermark": "/blog/how-to-download-tiktok-videos-without-watermark-2026",
  "/blog/remove-tiktok-watermark": "/blog/how-to-download-tiktok-videos-without-watermark-2026",
  "/blog/what-is-tiktok-watermark": "/blog/how-to-download-tiktok-videos-without-watermark-2026",
  "/blog/how-to-download-tiktok-videos": "/blog/how-to-save-tiktok-videos",
  "/blog/how-to-save-tiktok-to-camera-roll": "/blog/how-to-save-tiktok-videos",
  "/blog/why-cant-save-tiktoks": "/blog/how-to-save-tiktok-videos",
  "/blog/download-tiktok-sound-as-mp3": "/blog/tiktok-to-mp3-converter-free-2026",
  "/blog/download-tiktok-sound-mp3": "/blog/tiktok-to-mp3-converter-free-2026",
  "/blog/how-to-download-tiktok-audio": "/blog/tiktok-to-mp3-converter-free-2026",
  "/blog/tiktok-mp3-download-guide": "/blog/tiktok-to-mp3-converter-free-2026",
  "/blog/tiktok-audio-downloader-guide": "/blog/tiktok-to-mp3-converter-free-2026",
  "/blog/download-tiktok-story-anonymously": "/blog/tiktok-story-downloader-guide",
  "/blog/tiktok-story-download-anonymous": "/blog/tiktok-story-downloader-guide",
  "/blog/ssstik-alternative": "/blog/ssstik-alternative-free-tiktok-downloader",
  "/blog/is-ssstik-safe": "/blog/ssstik-alternative-free-tiktok-downloader",
  "/blog/snaptok-vs-ssstik": "/blog/ssstik-alternative-free-tiktok-downloader",
  "/blog/copy-tiktok-video-link": "/blog/tiktok-caption-copy-guide",
  "/blog/download-video-android": "/blog/download-videos-from-websites",
  "/blog/download-video-iphone": "/blog/download-videos-from-websites",
  "/blog/download-youtube-videos-android": "/blog/download-youtube-videos-free",
  "/blog/download-youtube-videos-iphone": "/blog/download-youtube-videos-free",
};

const ALL_REDIRECTS = { ...VARIANT_REDIRECTS, ...BLOG_REDIRECTS };
const CANONICALS = [...new Set(Object.values(ALL_REDIRECTS))];
const NON_HTML_PATHS = ["/feed.xml", "/auth.md", "/.well-known/api-catalog"];
const HREFLANG_ALTERNATES = [
  ["en", "/"],
  ["es", "/es"],
  ["id", "/id"],
  ["pt", "/pt"],
  ["vi", "/vn"],
  ["th", "/th"],
  ["de", "/de"],
  ["x-default", "/"],
];
const LOCALIZED_HOMEPAGES = ["/", "/es", "/id", "/pt", "/vn", "/th", "/de"];

let failed = 0;
const fail = (msg) => { console.error("❌", msg); failed++; };
const pass = (msg) => console.log("✅", msg);

console.log(`Verifying sitemap + redirects on ${BASE}\n`);

// 1 + 2: sitemap
const sitemapRes = await fetch(`${BASE}/sitemap.xml`);
if (!sitemapRes.ok) {
  fail(`sitemap.xml returned HTTP ${sitemapRes.status}`);
  process.exit(1);
}
const sitemap = await sitemapRes.text();
// Normalize any host (apex or www) to a path so the comparison works
// regardless of which origin the sitemap emits.
const toPath = (u) => u.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "") || "/";
const urls = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toPath(m[1])),
);
console.log(`  sitemap.xml contains ${urls.size} URLs\n`);

for (const p of Object.keys(ALL_REDIRECTS)) {
  urls.has(p) ? fail(`sitemap still lists pruned URL: ${p}`) : null;
}
pass(`no pruned URLs found in sitemap (${Object.keys(ALL_REDIRECTS).length} checked)`);

for (const p of CANONICALS) {
  urls.has(p) ? null : fail(`sitemap missing canonical URL: ${p}`);
}
if (failed === 0) pass(`all ${CANONICALS.length} canonical URLs present in sitemap`);

for (const p of NON_HTML_PATHS) {
  if (urls.has(p)) fail(`sitemap lists non-HTML endpoint: ${p}`);
}
if (!NON_HTML_PATHS.some((p) => urls.has(p))) {
  pass(`non-HTML endpoints excluded from sitemap (${NON_HTML_PATHS.length} checked)`);
}

const hreflangFailuresBefore = failed;
if (!sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
  fail("sitemap urlset is missing the xhtml namespace");
}
const urlBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
for (const path of LOCALIZED_HOMEPAGES) {
  const block = urlBlocks.find((candidate) => {
    const loc = candidate.match(/<loc>([^<]+)<\/loc>/)?.[1];
    return loc && toPath(loc) === path;
  });
  if (!block) {
    fail(`sitemap missing localized homepage: ${path}`);
    continue;
  }
  const expectedLinks = HREFLANG_ALTERNATES.map(
    ([hreflang, hrefPath]) =>
      `<xhtml:link rel="alternate" hreflang="${hreflang}" href="https://www.snaptok.org${hrefPath}" />`,
  );
  const actualCount = (block.match(/<xhtml:link\s/g) ?? []).length;
  if (actualCount !== expectedLinks.length || expectedLinks.some((link) => !block.includes(link))) {
    fail(`${path} does not contain the exact ${expectedLinks.length}-language hreflang set`);
  }
}
if (failed === hreflangFailuresBefore) {
  pass(`all ${LOCALIZED_HOMEPAGES.length} localized homepages include the complete hreflang set`);
}

// 3: redirects
console.log(`\nChecking ${Object.keys(ALL_REDIRECTS).length} 301 redirects...`);
const results = await Promise.all(
  Object.entries(ALL_REDIRECTS).map(async ([from, to]) => {
    const r = await fetch(`${BASE}${from}`, { redirect: "manual" });
    const loc = r.headers.get("location") || "";
    const ok = r.status === 301 && loc.replace(BASE, "").replace(/\/$/, "") === to.replace(/\/$/, "");
    return { from, to, status: r.status, loc, ok };
  })
);
for (const r of results) {
  r.ok
    ? null
    : fail(`${r.from} → expected 301 to ${r.to}, got ${r.status} ${r.loc || "(no Location)"}`);
}
const okCount = results.filter(r => r.ok).length;
pass(`${okCount}/${results.length} redirects correct`);

console.log(failed === 0 ? "\n🎉 All checks passed.\n" : `\n💥 ${failed} check(s) failed.\n`);
process.exit(failed === 0 ? 0 : 1);
