import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error) throw new Error("Authorization check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

function headers() {
  const lovable = process.env.LOVABLE_API_KEY;
  const gsc =
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY_3 ||
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY_2 ||
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY;
  if (!lovable) throw new Error("LOVABLE_API_KEY not configured");
  if (!gsc) throw new Error("Google Search Console connection is not linked");
  return {
    Authorization: `Bearer ${lovable}`,
    "X-Connection-Api-Key": gsc,
    "Content-Type": "application/json",
  };
}

async function gscFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${GATEWAY}${path}`, {
    ...init,
    headers: { ...headers(), ...(init?.headers ?? {}) },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`GSC ${res.status}: ${text.slice(0, 300)}`);
  }
  return text ? JSON.parse(text) : {};
}

/** List all verified sites for the connected Google account. */
export const listSites = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const json = await gscFetch("/webmasters/v3/sites");
    const entries: Array<{ siteUrl: string; permissionLevel: string }> =
      json.siteEntry ?? [];
    return { sites: entries };
  });

const PerfInput = z.object({
  siteUrl: z.string().url(),
  days: z.number().int().min(1).max(90).default(28),
  dimensions: z
    .array(z.enum(["query", "page", "date", "country", "device"]))
    .default(["query"]),
  rowLimit: z.number().int().min(1).max(1000).default(50),
});

function ymd(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Search Analytics: clicks, impressions, CTR, position. */
export const getPerformance = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => PerfInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const end = new Date();
    end.setDate(end.getDate() - 2); // GSC has ~2 day lag
    const start = new Date(end);
    start.setDate(start.getDate() - data.days);

    const encoded = encodeURIComponent(data.siteUrl);
    const json = await gscFetch(
      `/webmasters/v3/sites/${encoded}/searchAnalytics/query`,
      {
        method: "POST",
        body: JSON.stringify({
          startDate: ymd(start),
          endDate: ymd(end),
          dimensions: data.dimensions,
          rowLimit: data.rowLimit,
          type: "web",
        }),
      },
    );
    const rows: Array<{
      keys: string[];
      clicks: number;
      impressions: number;
      ctr: number;
      position: number;
    }> = json.rows ?? [];
    const totals = rows.reduce(
      (acc, r) => {
        acc.clicks += r.clicks;
        acc.impressions += r.impressions;
        return acc;
      },
      { clicks: 0, impressions: 0 },
    );
    return {
      rows,
      totals: {
        ...totals,
        ctr: totals.impressions ? totals.clicks / totals.impressions : 0,
      },
      range: { startDate: ymd(start), endDate: ymd(end) },
    };
  });

const InspectInput = z.object({
  siteUrl: z.string().url(),
  inspectionUrl: z.string().url(),
});

/** URL Inspection: real indexation status straight from Google. */
export const inspectUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => InspectInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const json = await gscFetch("/v1/urlInspection/index:inspect", {
      method: "POST",
      body: JSON.stringify({
        inspectionUrl: data.inspectionUrl,
        siteUrl: data.siteUrl,
      }),
    });
    return json.inspectionResult ?? {};
  });

/** Submitted sitemaps + their status. */
export const listSitemaps = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z.object({ siteUrl: z.string().url() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const encoded = encodeURIComponent(data.siteUrl);
    const json = await gscFetch(`/webmasters/v3/sites/${encoded}/sitemaps`);
    return { sitemaps: json.sitemap ?? [] };
  });

/** Submit a single URL to the Google Indexing API (URL_UPDATED). */
async function publishIndexing(url: string) {
  return gscFetch(`/v3/urlNotifications:publish`, {
    method: "POST",
    body: JSON.stringify({ url, type: "URL_UPDATED" }),
  });
}

const BulkInput = z.object({
  siteUrl: z.string().url(),
  sitemapUrl: z.string().url().default("https://snaptok.org/sitemap.xml"),
  max: z.number().int().min(1).max(200).default(50),
  offset: z.number().int().min(0).default(0),
  skipIndexed: z.boolean().default(true),
});

export type BulkRow = {
  url: string;
  httpStatus: number | null;
  indexStatus: string;
  submitted: "Yes" | "No";
  notes: string;
};

/**
 * Bulk indexing workflow: fetch sitemap → dedupe → inspect → submit non-indexed
 * URLs to the Indexing API. Google's daily quota is 200 publish requests.
 */
export const bulkSubmitFromSitemap = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => BulkInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);

    // 1. Fetch + parse sitemap
    const smRes = await fetch(data.sitemapUrl);
    if (!smRes.ok) throw new Error(`Sitemap fetch failed: HTTP ${smRes.status}`);
    const xml = await smRes.text();
    const all = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    const urls = [...new Set(all)].slice(data.offset, data.offset + data.max);

    const rows: BulkRow[] = [];
    let submittedCount = 0;
    let quotaHit = false;

    for (const url of urls) {
      const row: BulkRow = { url, httpStatus: null, indexStatus: "unknown", submitted: "No", notes: "" };
      try {
        // HTTP 200 check
        const head = await fetch(url, { method: "HEAD", redirect: "follow" });
        row.httpStatus = head.status;
        if (head.status !== 200) {
          row.notes = `Skipped (HTTP ${head.status})`;
          rows.push(row);
          continue;
        }

        // Inspect
        const encoded = encodeURIComponent(data.siteUrl);
        const insp = await gscFetch(
          `/v1/urlInspection/index:inspect`,
          {
            method: "POST",
            body: JSON.stringify({ inspectionUrl: url, siteUrl: data.siteUrl }),
          },
        ).catch((e) => ({ __err: String(e) }));

        if ((insp as any).__err) {
          row.notes = `Inspect error: ${(insp as any).__err.slice(0, 120)}`;
          rows.push(row);
          continue;
        }

        const idx = (insp as any).inspectionResult?.indexStatusResult ?? {};
        row.indexStatus = idx.coverageState ?? idx.verdict ?? "unknown";

        const robots = idx.robotsTxtState;
        if (robots && robots !== "ALLOWED") {
          row.notes = `Blocked by robots (${robots})`;
          rows.push(row);
          continue;
        }

        const alreadyIndexed = /Submitted and indexed|Indexed/i.test(row.indexStatus);
        if (data.skipIndexed && alreadyIndexed) {
          row.notes = "Already indexed";
          rows.push(row);
          continue;
        }

        // Submit to Indexing API
        try {
          await publishIndexing(url);
          row.submitted = "Yes";
          row.notes = "Submitted to Indexing API";
          submittedCount++;
        } catch (e: any) {
          const msg = String(e.message ?? e);
          if (/429|quota|rateLimit/i.test(msg)) {
            row.notes = "Quota / rate limit hit — stopping";
            rows.push(row);
            quotaHit = true;
            break;
          }
          row.notes = `Publish error: ${msg.slice(0, 140)}`;
        }

        // Encoded var used only above to avoid unused warning
        void encoded;
      } catch (e: any) {
        row.notes = `Error: ${String(e.message ?? e).slice(0, 140)}`;
      }
      rows.push(row);
    }

    return {
      total: urls.length,
      submitted: submittedCount,
      quotaHit,
      rows,
    };
  });