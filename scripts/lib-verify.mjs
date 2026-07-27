// Shared helpers for post-deploy verification scripts.
export const DEFAULT_BASE = "https://www.snaptok.org";

export function normalizeBase(argv) {
  return (argv || DEFAULT_BASE).replace(/\/$/, "");
}

export function toPath(u) {
  return u.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "") || "/";
}

/** Run tasks with bounded concurrency. */
export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  });
  await Promise.all(workers);
  return out;
}

export function createReporter(title) {
  let failed = 0;
  const warnings = [];
  console.log(`${title}\n`);
  return {
    fail(msg) { console.error("❌", msg); failed++; },
    warn(msg) { console.warn("⚠️ ", msg); warnings.push(msg); },
    pass(msg) { console.log("✅", msg); },
    info(msg) { console.log("  ", msg); },
    get failed() { return failed; },
    finish() {
      if (warnings.length) console.log(`\n${warnings.length} warning(s).`);
      console.log(failed === 0 ? "\n🎉 All checks passed.\n" : `\n💥 ${failed} check(s) failed.\n`);
      process.exit(failed === 0 ? 0 : 1);
    },
  };
}

export async function fetchSitemapPaths(base) {
  const res = await fetch(`${base}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
