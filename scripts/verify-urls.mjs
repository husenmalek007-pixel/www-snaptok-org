#!/usr/bin/env node
// Post-deploy URL health check.
// Verifies that every URL advertised in sitemap.xml AND every URL in the
// IndexNow payload (ALL_KNOWN_URLS) returns HTTP 200 with no redirect hop,
// and that the two lists agree with each other.
// Usage: node scripts/verify-urls.mjs [https://www.snaptok.org]

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { createReporter, fetchSitemapPaths, mapLimit, normalizeBase, toPath } from "./lib-verify.mjs";

const BASE = normalizeBase(process.argv[2]);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const r = createReporter(`Verifying URL health on ${BASE}`);

// --- IndexNow payload (parsed from source so it can't drift) ---
function readIndexNowPaths() {
  const src = readFileSync(resolve(ROOT, "src/lib/indexnow.server.ts"), "utf8");
  const block = src.split("ALL_KNOWN_URLS")[1] ?? "";
  return [...block.matchAll(/siteUrl\("([^"]*)"\)/g)].map((m) => m[1] || "/");
}

let sitemapUrls = [];
try {
  sitemapUrls = await fetchSitemapPaths(BASE);
} catch (e) {
  r.fail(e.message);
  r.finish();
}
const sitemapPaths = [...new Set(sitemapUrls.map(toPath))];
r.info(`sitemap.xml lists ${sitemapPaths.length} URLs`);

const indexNowPaths = [...new Set(readIndexNowPaths().map(toPath))];
r.info(`IndexNow payload lists ${indexNowPaths.length} URLs`);

// --- 1. Sitemap must advertise exactly one host ---
// (When auditing a preview/local origin the sitemap still emits the canonical
// production host, so we check internal consistency rather than equality.)
const hosts = [...new Set(sitemapUrls.map((u) => u.match(/^https?:\/\/([^/]+)/)?.[1] ?? "(relative)"))];
if (hosts.length > 1) r.fail(`sitemap mixes ${hosts.length} hosts: ${hosts.join(", ")}`);
else r.pass(`all sitemap URLs use a single host (${hosts[0]})`);

// --- 2. IndexNow payload must be a subset of the sitemap ---
const sitemapSet = new Set(sitemapPaths);
const orphans = indexNowPaths.filter((p) => !sitemapSet.has(p));
if (orphans.length) orphans.forEach((p) => r.fail(`IndexNow URL not in sitemap: ${p}`));
else r.pass(`all ${indexNowPaths.length} IndexNow URLs are present in the sitemap`);

// --- 3. Every URL must answer 200 with no redirect ---
const allPaths = [...new Set([...sitemapPaths, ...indexNowPaths])];
console.log(`\nFetching ${allPaths.length} URLs (no-follow)...`);

const results = await mapLimit(allPaths, 8, async (p) => {
  const url = `${BASE}${p === "/" ? "/" : p}`;
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "snaptok-deploy-verifier" } });
    return { p, status: res.status, location: res.headers.get("location") || "" };
  } catch (e) {
    return { p, status: 0, location: "", error: String(e?.message || e) };
  }
});

const redirects = results.filter((x) => x.status >= 300 && x.status < 400);
const broken = results.filter((x) => x.status !== 200 && !(x.status >= 300 && x.status < 400));

redirects.forEach((x) => r.fail(`${x.p} → unexpected ${x.status} redirect to ${x.location || "(no Location)"}`));
broken.forEach((x) => r.fail(`${x.p} → HTTP ${x.status}${x.error ? ` (${x.error})` : ""}`));

const okCount = results.filter((x) => x.status === 200).length;
if (redirects.length === 0 && broken.length === 0) r.pass(`${okCount}/${results.length} URLs return 200 with no redirect`);
else r.info(`${okCount}/${results.length} URLs returned a clean 200`);

r.finish();
